/**
 * La maquette d'un trois-pièces type de 70 m², avant et après travaux.
 * Unités : mètres. x va de gauche à droite, y de la cour (0) vers la rue, z vers le haut.
 * Les murs sont coupés à hauteur d'appui, comme sur un plan.
 *
 * `de` et `a` : étapes entre lesquelles la boîte est debout.
 * 0 existant · 1 dépose · 2 mur porteur · 3 réseaux · 4 cloisons · 5 terminé
 */
export type Matiere = "mur" | "porteur" | "cloison" | "verre" | "parquet" | "parquetNeuf" | "carreau" | "carreauNeuf" | "dalle" | "uni";
export type Boite = { m: Matiere; b: [number, number, number, number, number, number]; c?: string; de?: number; a?: number };

const H = 1.25;
const boites: Boite[] = [];
const ajoute = (m: Matiere, x0: number, y0: number, x1: number, y1: number, z0 = 0, z1 = H, o: Partial<Boite> = {}) => boites.push({ m, b: [x0, y0, z0, x1, y1, z1], ...o });
const meuble = (c: string, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, o: Partial<Boite> = {}) => ajoute("uni", x0, y0, x1, y1, z0, z1, { c, de: 5, ...o });

/* Dalle */
ajoute("dalle", 0, 0, 10.7, 8.25, -0.28, 0);

/* Sols */
const avant = { a: 1 }, apres = { de: 5 };
ajoute("parquet", 0.35, 4.5, 10.35, 7.9, 0, 0.012, avant);
ajoute("parquet", 0.35, 3.2, 10.35, 4.5, 0, 0.012, avant);
ajoute("parquet", 6.45, 0.35, 10.35, 3.2, 0, 0.012, avant);
ajoute("carreau", 0.35, 0.35, 6.45, 3.2, 0, 0.012, avant);
ajoute("parquetNeuf", 0.35, 4.25, 10.35, 7.9, 0, 0.014, apres);
ajoute("parquetNeuf", 0.35, 2.65, 3.45, 4.25, 0, 0.014, apres);
ajoute("parquetNeuf", 3.45, 0.35, 7.95, 4.25, 0, 0.014, apres);
ajoute("parquetNeuf", 7.95, 0.35, 10.35, 3.15, 0, 0.014, apres);
ajoute("carreauNeuf", 0.35, 0.35, 3.45, 2.65, 0, 0.02, apres);
ajoute("carreauNeuf", 7.95, 3.15, 10.35, 4.25, 0, 0.02, apres);

/* Murs extérieurs : façade sur rue, façade sur cour, pignons */
const fenetre = (x0: number, x1: number, y0: number, y1: number, allege: number) => {
  ajoute("mur", x0, y0, x1, y1, 0, allege, { c: "#f4f6f7" });
  ajoute("verre", x0, (y0 + y1) / 2 - 0.03, x1, (y0 + y1) / 2 + 0.03, allege, H);
  ajoute("uni", (x0 + x1) / 2 - 0.035, (y0 + y1) / 2 - 0.05, (x0 + x1) / 2 + 0.035, (y0 + y1) / 2 + 0.05, allege, H, { c: "#ffffff" });
};
const facade = (y0: number, y1: number, baies: [number, number][], allege: number) => {
  let x = 0;
  for (const [a, b] of baies) { ajoute("mur", x, y0, a, y1); fenetre(a, b, y0, y1, allege); x = b; }
  ajoute("mur", x, y0, 10.7, y1);
};
facade(7.9, 8.25, [[1.1, 2.3], [3.2, 4.4], [5.2, 6.4], [8.05, 9.3]], 0.28);
facade(0, 0.35, [[0.6, 1.1], [1.9, 2.7], [4.3, 5.6], [7.7, 9.1]], 0.7);
ajoute("mur", 10.35, 0.35, 10.7, 7.9);
ajoute("mur", 0, 0.35, 0.35, 3.3);
ajoute("mur", 0, 4.2, 0.35, 7.9);

/* Mur porteur */
const R = [4.25, 4.5] as const;
ajoute("porteur", 0.35, R[0], 1.5, R[1]);
ajoute("porteur", 2.4, R[0], 3.8, R[1]);
ajoute("porteur", 3.8, R[0], 4.9, R[1], 0, H, { a: 2 });
ajoute("porteur", 5.7, R[0], 6.0, R[1], 0, H, { a: 2 });
ajoute("porteur", 6.0, R[0], 7.1, R[1]);
ajoute("porteur", 7.9, R[0], 9.2, R[1]);
ajoute("porteur", 9.2, R[0], 9.9, R[1], 0, H, { a: 2 });
ajoute("porteur", 9.9, R[0], 10.35, R[1]);

/* Cloisons déposées */
const vieux = { a: 1 };
ajoute("cloison", 0.35, 3.1, 0.6, 3.2, 0, H, vieux);
ajoute("cloison", 1.2, 3.1, 1.9, 3.2, 0, H, vieux);
ajoute("cloison", 2.6, 3.1, 4.6, 3.2, 0, H, vieux);
ajoute("cloison", 5.3, 3.1, 6.45, 3.2, 0, H, vieux);
ajoute("cloison", 1.35, 0.35, 1.45, 3.1, 0, H, vieux);
ajoute("cloison", 4.4, 4.5, 4.5, 5.9, 0, H, vieux);
ajoute("cloison", 4.4, 6.9, 4.5, 7.9, 0, H, vieux);
/* Cloisons conservées */
ajoute("cloison", 3.4, 0.35, 3.5, 3.2);
ajoute("cloison", 6.4, 0.35, 6.5, 3.2);
ajoute("cloison", 6.9, 4.5, 7.0, 7.9);
ajoute("cloison", 6.5, 3.1, 6.95, 3.2);
ajoute("cloison", 7.7, 3.1, 10.35, 3.2);
/* Cloisons neuves */
const neuf = { de: 4 };
ajoute("cloison", 0.35, 2.6, 2.3, 2.7, 0, H, neuf);
ajoute("cloison", 3.05, 2.6, 3.4, 2.7, 0, H, neuf);
ajoute("cloison", 3.4, 3.2, 3.5, 4.25, 0, H, neuf);
ajoute("cloison", 7.9, 3.2, 8.0, 4.25, 0, H, neuf);

/* Existant : cheminée, vieille cuisine, vieux sanitaires */
meuble("#3a3f4a", 0.35, 5.5, 0.72, 6.9, 0, 1.0, { de: 0 });
meuble("#c7cdd1", 3.5, 0.35, 5.9, 0.95, 0, 0.85, { de: 0, a: 1 });
meuble("#e6e9ea", 5.95, 0.4, 6.4, 1.0, 0, 1.2, { de: 0, a: 1 });
meuble("#f3f5f5", 0.65, 0.4, 1.05, 0.6, 0, 0.8, { de: 0, a: 1 });
meuble("#f3f5f5", 0.67, 0.6, 1.03, 1.05, 0, 0.42, { de: 0, a: 1 });
meuble("#f3f5f5", 1.5, 0.4, 3.1, 1.1, 0, 0.55, { de: 0, a: 1 });
meuble("#f3f5f5", 2.85, 1.9, 3.35, 2.4, 0, 0.8, { de: 0, a: 1 });

/* Réseaux : colonne d'eau, évacuations, électricité */
const reseau = { de: 3, a: 4.35 };
const eau = "#2f6fd0", elec = "#d99a2b", z = 0.1;
meuble("#1c3f94", 3.52, 0.37, 3.78, 0.63, 0, H, { de: 3 });
for (const [x0, y0, x1, y1] of [[3.6, 0.6, 3.68, 4.0], [1.0, 0.95, 3.6, 1.03], [1.0, 0.6, 1.08, 1.0], [2.6, 0.95, 2.68, 2.2], [3.68, 0.95, 5.8, 1.03], [3.6, 3.92, 9.9, 4.0], [8.5, 3.6, 8.58, 3.95], [9.82, 3.6, 9.9, 3.95]])
  meuble(eau, x0, y0, x1, y1, 0, z, reseau);
for (const [x0, y0, x1, y1] of [[0.5, 3.75, 10.1, 3.81], [0.5, 3.3, 0.56, 3.81], [2.1, 3.75, 2.16, 7.6], [2.1, 7.54, 6.7, 7.6], [4.7, 3.75, 4.76, 1.4], [7.4, 3.75, 7.46, 7.4], [7.4, 7.34, 10.1, 7.4], [8.4, 0.7, 8.46, 3.75], [5.4, 4.5, 5.46, 7.6]])
  meuble(elec, Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1), 0, z * 0.7, reseau);
meuble("#d99a2b", 0.36, 2.78, 0.48, 3.22, 0.5, H, { de: 3 });

/* Terminé : cuisine ouverte */
const vert = "#1d5546", blanc = "#fbfcfb", chene = "#c9924e", bleu = "#1c3f94", rouge = "#a5313f";
meuble(vert, 3.8, 0.35, 6.4, 0.95, 0, 0.86); meuble(blanc, 3.8, 0.35, 6.4, 0.99, 0.86, 0.92);
meuble("#2a3340", 4.75, 0.48, 5.3, 0.86, 0.92, 0.935);
meuble(vert, 5.8, 0.99, 6.4, 2.5, 0, 1.22);
meuble(vert, 4.1, 2.35, 5.2, 3.15, 0, 0.86); meuble(chene, 3.95, 2.25, 5.35, 3.25, 0.86, 0.93);
for (const x of [4.15, 4.8]) meuble(chene, x, 3.5, x + 0.36, 3.86, 0, 0.62);
/* Séjour */
meuble("#dfe5e8", 0.95, 5.2, 3.5, 7.2, 0.014, 0.03);
meuble(rouge, 1.35, 4.62, 3.35, 5.45, 0, 0.42); meuble(rouge, 1.35, 4.56, 3.35, 4.78, 0.42, 0.8);
meuble(rouge, 1.35, 4.78, 1.55, 5.45, 0.42, 0.6); meuble(rouge, 3.15, 4.78, 3.35, 5.45, 0.42, 0.6);
meuble(chene, 1.85, 5.95, 2.95, 6.55, 0.28, 0.36); meuble(chene, 1.95, 6.05, 2.05, 6.45, 0, 0.28); meuble(chene, 2.75, 6.05, 2.85, 6.45, 0, 0.28);
meuble(chene, 4.3, 5.75, 6.1, 6.65, 0.7, 0.76);
for (const [x, y] of [[4.35, 5.8], [5.98, 5.8], [4.35, 6.53], [5.98, 6.53]]) meuble(chene, x, y, x + 0.07, y + 0.07, 0, 0.7);
for (const x of [4.5, 5.0, 5.5]) for (const [y, d] of [[5.25, 0], [6.8, 0.34]] as const) {
  meuble("#2a3340", x, y, x + 0.4, y + 0.4, 0, 0.45); meuble("#2a3340", x, y + d, x + 0.4, y + d + 0.06, 0.45, 0.85);
}
/* Salle de bain : baignoire, vasques, WC contre la colonne */
meuble(blanc, 0.4, 0.4, 2.1, 0.48, 0, 0.56); meuble(blanc, 0.4, 1.07, 2.1, 1.15, 0, 0.56); meuble(blanc, 0.4, 0.48, 0.5, 1.07, 0, 0.56); meuble(blanc, 2.0, 0.48, 2.1, 1.07, 0, 0.56); meuble("#b9d7e6", 0.5, 0.48, 2.0, 1.07, 0, 0.4);
meuble(chene, 0.4, 1.35, 0.88, 2.5, 0.3, 0.78); meuble(blanc, 0.4, 1.35, 0.9, 2.5, 0.78, 0.86);
meuble(blanc, 3.22, 1.2, 3.4, 1.75, 0, 1.1); meuble(blanc, 2.7, 1.3, 3.22, 1.66, 0.12, 0.42);
/* Entrée : placard */
meuble(blanc, 0.4, 2.72, 2.2, 3.15, 0, 1.2);
/* Salle d'eau dans l'ancien couloir */
meuble(blanc, 9.45, 3.2, 10.35, 4.25, 0, 0.12); ajoute("verre", 9.42, 3.2, 9.46, 3.75, 0, 1.2, { de: 5 });
meuble(chene, 8.15, 3.2, 9.1, 3.6, 0.3, 0.78); meuble(blanc, 8.15, 3.2, 9.1, 3.62, 0.78, 0.86);
/* Chambre sur rue */
meuble(chene, 8.0, 5.45, 10.33, 7.05, 0, 0.26); meuble(blanc, 8.3, 5.5, 10.28, 7.0, 0.26, 0.5); meuble(bleu, 8.3, 5.48, 9.45, 7.02, 0.28, 0.54); meuble(blanc, 9.75, 5.65, 10.15, 6.2, 0.5, 0.62); meuble(blanc, 9.75, 6.3, 10.15, 6.85, 0.5, 0.62);
/* Chambre sur cour */
meuble(chene, 8.3, 1.2, 10.33, 2.5, 0, 0.26); meuble(blanc, 8.6, 1.25, 10.28, 2.45, 0.26, 0.48); meuble(chene, 8.6, 1.23, 9.6, 2.47, 0.27, 0.52); meuble(blanc, 9.8, 1.5, 10.15, 2.2, 0.48, 0.6);
meuble(blanc, 6.52, 0.4, 7.1, 2.6, 0, 1.2);
/* Portes ouvertes */
const porte = (x0: number, y0: number, x1: number, y1: number) => meuble("#e8d3b4", x0, y0, x1, y1, 0, H - 0.05);
porte(2.28, 1.9, 2.32, 2.6); porte(7.1, 4.5, 7.14, 5.28); porte(7.68, 2.4, 7.72, 3.1); porte(9.2, 4.5, 9.24, 5.15);

export { boites };

/** Pièces, en mètres carrés arrondis. Sert aux étiquettes posées sur la maquette. */
export const pieces = {
  avant: [
    { nom: "Salon", x: 2.4, y: 6.2, s: 14 },
    { nom: "Salle à manger", x: 5.6, y: 5.35, s: 8 },
    { nom: "Chambre", x: 8.7, y: 6.2, s: 11 },
    { nom: "Couloir", x: 5.3, y: 3.72, s: 10 },
    { nom: "Cuisine", x: 4.95, y: 1.9, s: 8 },
    { nom: "Bain", x: 2.4, y: 1.6, s: 5 },
    { nom: "Chambre", x: 8.4, y: 1.7, s: 11 },
  ],
  apres: [
    { nom: "Séjour", x: 3.8, y: 7.2, s: 22 },
    { nom: "Cuisine ouverte", x: 4.9, y: 1.7, s: 11 },
    { nom: "Chambre", x: 8.1, y: 7.3, s: 11 },
    { nom: "Chambre", x: 7.8, y: 0.9, s: 11 },
    { nom: "Salle de bain", x: 1.8, y: 1.75, s: 7 },
    { nom: "Salle d’eau", x: 8.9, y: 3.75, s: 2.5 },
  ],
};
