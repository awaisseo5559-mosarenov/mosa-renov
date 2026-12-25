/**
 * Coordonnées et identité de l'entreprise.
 * Tout ce qui vaut `null` est masqué du site et des données structurées :
 * rien n'est inventé, il suffit de remplir la ligne pour que l'information apparaisse partout.
 */
const url = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const site = {
  nom: "Mosa Renov",
  url: url ?? "http://localhost:3000",
  /** Sans domaine configuré, le site demande aux moteurs de ne pas l'indexer. */
  indexable: Boolean(url),
  telephone: null as string | null, // format "+33612345678"
  email: null as string | null,
  adresse: null as null | { rue: string; codePostal: string; ville: string },
  siret: null as string | null,
  /** Pour les mentions légales. */
  raisonSociale: null as string | null, // nom exact au registre, ex. "Mosa Renov SAS"
  formeJuridique: null as string | null, // SAS, SARL, entreprise individuelle...
  capital: null as string | null, // "10 000 €"
  rcs: null as string | null, // "RCS Paris 123 456 789"
  tva: null as string | null, // numéro de TVA intracommunautaire
  directeurPublication: null as string | null,
  hebergeur: null as null | { nom: string; adresse: string; telephone?: string },
  assuranceDecennale: null as null | { assureur: string; contrat: string; zone?: string },
  profils: [] as string[], // fiche Google, Instagram, LinkedIn...
};

export const absolu = (chemin: string) => `${site.url}${chemin}`;

export const telephoneLisible = (t: string) =>
  t.replace(/^\+33/, "0").replace(/(\d{2})(?=\d)/g, "$1 ");
