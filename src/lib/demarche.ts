/** Démarche d'urbanisme pour une surface créée, selon service-public.fr (F36777). */
export type Demarche = { type: "rien" | "dp" | "pc"; archi: boolean; nom: string; mois: number };

export function demarche(cree: number, existant: number, zoneU: boolean, protege = false): Demarche {
  const total = existant + cree;
  if (cree < 5 && !protege) return { type: "rien", archi: false, nom: "Aucune démarche", mois: 0 };
  const plafond = zoneU ? (total > 150 ? 20 : 40) : 20;
  if (cree <= plafond) return { type: "dp", archi: false, nom: "Déclaration préalable", mois: 1 + (protege ? 1 : 0) };
  return { type: "pc", archi: total > 150, nom: total > 150 ? "Permis de construire et architecte" : "Permis de construire", mois: 2 + (protege ? 1 : 0) };
}
