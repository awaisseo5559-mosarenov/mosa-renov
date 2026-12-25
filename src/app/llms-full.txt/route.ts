import { coupe, faq, meta, metiers, prix } from "@/content/accueil";
import { accords, bref, chemin as appartement, faq as faqAppartement } from "@/content/appartement";
import { bref as bain, budget as budgetBain, chemin as cheminBain, faq as faqBain } from "@/content/salle-de-bain";
import { bref as cuisine, budget as budgetCuisine, chemin as cheminCuisine, faq as faqCuisine } from "@/content/cuisine";
import { bref as tarifs, chemin as cheminPrix, faq as faqPrix, tableau } from "@/content/prix";
import * as haussmannien from "@/content/haussmannien";
import * as studio from "@/content/studio";
import * as maison from "@/content/maison";
import * as douche from "@/content/douche-italienne";
import * as interieur from "@/content/interieur";
import * as loft from "@/content/loft";
import * as luxe from "@/content/luxe";
import * as bonne from "@/content/chambre-de-bonne";
import * as ancien from "@/content/ancien";
import * as baignoire from "@/content/baignoire-douche";
import * as wc from "@/content/wc-suspendu";
import * as cle from "@/content/cle-en-main";
import * as eau from "@/content/salle-d-eau";
import * as pose from "@/content/pose-cuisine";
import * as credence from "@/content/credence";
import * as plan from "@/content/plan-de-travail";
import * as ouverte from "@/content/cuisine-ouverte";
import * as locaux from "@/content/locaux";
import * as bureaux from "@/content/bureaux";
import * as boutique from "@/content/boutique";
import * as restaurant from "@/content/restaurant";
import * as hotel from "@/content/hotel";
import * as metiersHub from "@/content/metiers";
import * as peinture from "@/content/peinture";
import * as electricite from "@/content/electricite";
import * as plomberie from "@/content/plomberie";
import * as immeuble from "@/content/immeuble";
import * as escalier from "@/content/escalier";
import { budgetDe, enContenu } from "@/lib/fiche";
import { articles } from "@/content/conseils";
import { page } from "@/content/arborescence";
import { fiches } from "@/content/fiches";
import { regions } from "@/content/region";
import { absolu, site } from "@/content/site";

const suites = [interieur, haussmannien, studio, loft, luxe, bonne, ancien, maison, douche, baignoire, wc, cle, eau, pose, credence, plan, ouverte, locaux, bureaux, boutique, restaurant, hotel, immeuble, escalier, metiersHub, peinture, electricite, plomberie, ...fiches.map((f) => ({ ...enContenu(f), budget: budgetDe(f) }))];

export const dynamic = "force-static";

const nu = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

/** Le texte utile de toutes les pages, pour les assistants qui veulent tout lire. Le sommaire est dans /llms.txt. */
export function GET() {
  const ligne = (chemin: string, texte: string) => {
    const p = page(chemin);
    return `- ${p.pret ? `[${p.nom}](${absolu(chemin)})` : p.nom} : ${texte}`;
  };
  const corps = [
    `# ${site.nom}`, "", `> ${meta.description}`, "",
    `- [Accueil](${absolu("/")}) : présentation, prix, planning type, questions fréquentes`, `- [Demander un devis](${absolu("/#devis")}) : formulaire de contact`, "", "Zone d’intervention : Paris et Île-de-France (75, 77, 78, 91, 92, 93, 94, 95)", "",
    "## Chantiers", ...coupe.lieux.map((l) => ligne(l.chemin, l.texte)), "",
    "## Métiers", ...metiers.liste.map((m) => ligne(m.chemin, m.texte)), "",
    "## Rénovation d’appartement à Paris", `Page complète : ${absolu(appartement)}`, bref.texte, ...accords.lignes.map((l) => `- ${l.travaux} : ${l.accord}. ${l.note}`), "",
    "## Rénovation de salle de bain à Paris", `Page complète : ${absolu(cheminBain)}`, bain.texte, ...budgetBain.postes.map((x) => `- ${x.nom} : ${x.note}`), "",
    "## Rénovation de cuisine à Paris", `Page complète : ${absolu(cheminCuisine)}`, cuisine.texte, ...budgetCuisine.postes.map((x) => `- ${x.nom} : ${x.note}`), "",
    ...suites.flatMap((s) => [`## ${s.entree.titre}`, `Page complète : ${absolu(s.chemin)}`, s.bref.texte, ...s.budget.postes.map((x) => `- ${x.nom} : ${x.note}`), ""]),
    ...articles.flatMap((a) => [`## ${a.h1}`, `Page complète : ${absolu(a.chemin)} (vérifié le ${a.date})`, a.bref, ...a.sections.flatMap((s) => [`### ${s.titre}`, ...s.p.map(nu), ...(s.liste ?? []).map(([n, x]) => `- ${n} : ${nu(x)}`), ...(s.fin ? [nu(s.fin)] : [])]), ...a.faq.flatMap((f) => [`### ${f.q}`, f.r]), ""]),
    "## Nos chantiers dans toute l’Île-de-France", ...Object.values(regions).map((r) => `- ${r.titre} : ${r.texte}`), "",
    "## Prix des travaux, métier par métier", `Page complète : ${absolu(cheminPrix)}`, tarifs.texte, ...tableau.groupes.flatMap((g) => [`### ${g.nom}`, ...g.lignes.map((l) => `- ${l.nom}. Alourdit : ${l.haut}. Allège : ${l.bas}`)]), "",
    "## Budget", prix.texte, "",
    "## Questions fréquentes", ...[...faq.liste, ...faqAppartement.liste, ...faqBain.liste, ...faqCuisine.liste, ...faqPrix.liste, ...suites.flatMap((s) => s.faq.liste)].flatMap((f) => [`### ${f.q}`, f.r, ""]),
  ].join("\n");
  return new Response(corps, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
