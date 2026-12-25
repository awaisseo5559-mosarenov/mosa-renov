import { meta } from "@/content/accueil";
import { pages } from "@/content/arborescence";
import { articles } from "@/content/conseils";
import { fiches } from "@/content/fiches";
import { absolu, site } from "@/content/site";

export const dynamic = "force-static";

const resumes = new Map<string, string>([...fiches.map((f) => [f.chemin, f.meta[1]] as const), ...articles.map((a) => [a.chemin, a.meta[1]] as const)]);
const sections: [titre: string, debut: string][] = [
  ["Rénovation intérieure", "/renovation-interieure/"], ["Métiers", "/metiers/"], ["Rénovation extérieure", "/renovation-exterieure/"], ["Extensions", "/extension-maison/"],
  ["Prix", "/prix/"], ["Conseils", "/conseils/"], ["Devis", "/devis-gratuit/"], ["Zones d’intervention", "/zones-intervention/"],
];

/** Sommaire du site pour les assistants, au format llms.txt. Le texte complet est dans /llms-full.txt. */
export function GET() {
  const pretes = pages.filter((p) => p.pret);
  const ligne = (p: (typeof pages)[number], court = false) => `- [${p.nom}](${absolu(p.chemin)})${!court && resumes.has(p.chemin) ? ` : ${resumes.get(p.chemin)}` : ""}`;
  const reste = pretes.filter((p) => !sections.some(([, d]) => p.chemin.startsWith(d)));
  const corps = [
    `# ${site.nom}`, "", `> ${meta.description}`, "",
    "Entreprise de rénovation tous corps d’état. Zone : Paris et toute l’Île-de-France (75, 77, 78, 91, 92, 93, 94, 95). Visite et devis gratuits. Le site ne publie pas de tarifs : chaque devis part du budget du client.", "",
    `- [Accueil](${absolu("/")})`, `- [Texte complet de toutes les pages](${absolu("/llms-full.txt")})`, "",
    ...sections.flatMap(([titre, d]) => [`## ${titre}`, "", ...pretes.filter((p) => p.chemin.startsWith(d)).map((p) => ligne(p, d === "/zones-intervention/")), ""]),
    "## Entreprise", "", ...reste.map((p) => ligne(p)),
  ].join("\n");
  return new Response(corps, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
