import { appendFile, mkdir } from "node:fs/promises";
import nodemailer from "nodemailer";
import { absolu, site } from "@/content/site";

/**
 * Demande de devis, envoyée par la boîte du domaine (Hostinger) quand SMTP_PASSWORD est défini.
 * En développement, sans mot de passe, la demande est écrite dans .demandes/devis.jsonl.
 */
const essais = new Map<string, number[]>();

function tropDEssais(ip: string) {
  const maintenant = Date.now();
  if (essais.size > 5000) essais.clear();
  const recents = (essais.get(ip) ?? []).filter((t) => maintenant - t < 600_000);
  essais.set(ip, [...recents, maintenant]);
  return recents.length >= 5;
}

const erreur = (texte: string, status: number) => Response.json({ erreur: texte }, { status });

export async function POST(req: Request) {
  const brut = await req.text();
  if (brut.length > 8000) return erreur("Le message est trop long.", 413);
  let corps: Record<string, unknown>;
  try {
    corps = JSON.parse(brut);
    if (!corps || typeof corps !== "object") throw 0;
  } catch {
    return erreur("La demande est illisible.", 400);
  }

  const lire = (cle: string, max: number) => String(corps[cle] ?? "").replace(/[\r\n\t]+/g, cle === "message" ? "\n" : " ").trim().slice(0, max);
  if (lire("site", 50)) return Response.json({ ok: true }); // champ piège rempli par un robot

  // La barre du haut reçoit « 75015 Paris » dans un seul champ, le formulaire complet deux champs séparés.
  const lieu = lire("codePostal", 80), codePostal = lieu.match(/(?<!\d)\d{5}(?!\d)/)?.[0] ?? "";
  const d = {
    bien: lire("bien", 60), surface: lire("surface", 6), codePostal, ville: lire("ville", 60) || lieu.replace(codePostal, "").replace(/^[\s,()-]+|[\s,()-]+$/g, ""), travaux: lire("travaux", 300), delai: lire("delai", 40),
    nom: lire("nom", 80), telephone: lire("telephone", 18),
    email: lire("email", 120), message: lire("message", 2000), page: lire("page", 160),
  };
  if (!d.nom) return erreur("Il manque votre nom.", 422);
  if (!d.codePostal) return erreur("Indiquez un code postal à cinq chiffres, par exemple 75015 Paris.", 422);
  if (!/^\S+@\S+\.\S+$/.test(d.email)) return erreur("Indiquez une adresse e-mail complète pour recevoir le devis.", 422);
  if (d.telephone.replace(/\D/g, "").length < 10) return erreur("Le numéro de téléphone semble incomplet.", 422);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (tropDEssais(ip)) return erreur("Plusieurs demandes viennent d’être envoyées. Réessayez dans dix minutes.", 429);

  const { SMTP_PASSWORD, SMTP_HOST = "smtp.hostinger.com", SMTP_PORT = "465", SMTP_USER = site.email, DEVIS_VERS = SMTP_USER, NODE_ENV } = process.env;
  if (SMTP_PASSWORD) {
    const lignes = [
      ["Nom", d.nom], ["Téléphone", d.telephone], ["E-mail", d.email],
      ["Code postal", d.codePostal], ["Ville", d.ville], ["Travaux", d.travaux], ["Type de bien", d.bien], ["Surface", d.surface && `${d.surface} m²`], ["Pour quand", d.delai], ["Projet", d.message],
      ["Page du site", d.page.startsWith("/") ? absolu(d.page) : d.page],
    ];
    const boite = nodemailer.createTransport({
      host: SMTP_HOST, port: Number(SMTP_PORT), secure: SMTP_PORT === "465", auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
      connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 10_000,
    });
    try {
      await boite.sendMail({
        from: { name: `Site ${site.nom}`, address: SMTP_USER }, to: DEVIS_VERS, replyTo: d.email,
        subject: `Devis : ${d.travaux || d.bien || "à préciser"}, ${[d.codePostal, d.ville].filter(Boolean).join(" ")} (${d.nom})`,
        text: lignes.map(([k, v]) => `${k} : ${v || "non précisé"}`).join("\n"),
      });
      return Response.json({ ok: true });
    } catch (e) {
      // Le code seul (EAUTH, ETIMEDOUT...) : jamais les coordonnées du client dans les journaux.
      console.error("Envoi du devis impossible :", (e as { code?: string }).code ?? "inconnu");
      return erreur(`L’envoi a échoué de notre côté. Écrivez-nous à ${site.email}.`, 502);
    }
  }
  if (NODE_ENV !== "production") {
    await mkdir(".demandes", { recursive: true });
    await appendFile(".demandes/devis.jsonl", `${JSON.stringify({ date: new Date().toISOString(), ...d })}\n`);
    return Response.json({ ok: true });
  }
  return erreur(`Le formulaire est en cours d’installation. Écrivez-nous à ${site.email}.`, 503);
}
