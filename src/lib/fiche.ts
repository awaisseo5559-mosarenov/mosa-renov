import type { Contenu } from "@/components/Service";
import type { travaux } from "@/content/demande";
import { typo } from "@/lib/typo";

type Source = { nom: string; url: string };
type Lien = [texte: string, chemin?: string, lien?: string];
/** Les blocs d'une page de métier, dans l'ordre choisi par la page. */
export type Bloc =
  | { b: "outil"; id: string; titre: string; texte: string; craie?: boolean; note?: string; sources?: Source[] }
  | { b: "tableau"; id: string; titre: string; texte: string; colonnes: [string, string, string]; liste: [nom: string, a: string, b: string, chemin?: string][]; note?: string; sources?: Source[] }
  | { b: "points"; id: string; titre: string; texte: string; liste: [nom: string, valeur: string, ...Lien][]; sources?: Source[] }
  | { b: "etapes"; titre: string; texte: string; liste: [nom: string, duree: string, ...Lien][] }
  | { b: "accords"; titre: string; texte: string; liste: [travaux: string, accord: string, note: string, chemin?: string][]; note?: string; sources?: Source[] }
  | { b: "conseils"; titre: string; texte: string; photo: string; alt: string; liste: [nom: string, ...Lien][]; droite?: boolean; cadrage?: string };

export type FicheMetier = {
  chemin: string;
  sujet: string;
  travail: (typeof travaux)[number];
  meta: [titre: string, description: string];
  court: string;
  h1: string;
  intro: string;
  ancre: [string, string];
  photo: [string, string];
  bref: string;
  reperes: [string, string][];
  blocs: Bloc[];
  budget: [titre: string, texte: string, postes: [nom: string, note: string, chemin?: string][]];
  faq: [titre: string, liste: [q: string, r: string, chemin?: string, lien?: string][]];
  suite: [titre: string, texte: string, chemins: string[]];
  region: [titre: string, texte: string];
};

export const fiche = (f: FicheMetier): FicheMetier => ({ ...typo({ ...f, meta: null, suite: null }), meta: f.meta, suite: f.suite });

export const budgetDe = (f: FicheMetier) => ({ titre: f.budget[0], texte: f.budget[1], postes: f.budget[2].map(([nom, note, chemin]) => ({ nom, note, chemin })) });

/** Même forme que les fichiers de contenu écrits à la main : sert aux données Google et au résumé pour les assistants. */
export const enContenu = (f: FicheMetier): Contenu => ({
  chemin: f.chemin,
  meta: { titre: f.meta[0], description: f.meta[1] },
  entree: { court: f.court, titre: f.h1, texte: f.intro, ancre: f.ancre[0], lien: f.ancre[1], photo: f.photo[0], alt: f.photo[1] },
  bref: { texte: f.bref, reperes: f.reperes },
  faq: { titre: f.faq[0], liste: f.faq[1].map(([q, r, chemin, lien]) => ({ q, r, chemin, lien })) },
  suite: { titre: f.suite[0], texte: f.suite[1] },
  cheminsVoisins: f.suite[2],
});
