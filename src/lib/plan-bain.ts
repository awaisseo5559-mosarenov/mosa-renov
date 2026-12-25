/**
 * Implantation d'une petite salle de bain rectangulaire, en centimètres.
 * Repères : douche de 80 × 80 au minimum, 60 cm libres devant les appareils, 20 cm de chaque côté d'un WC.
 * Le bac ou la baignoire prend le mur du fond (ou un long côté), le reste s'aligne à droite, la porte est en bas à gauche.
 */
export type Appareil = { id: string; nom: string; x: number; y: number; l: number; h: number };
export type Choix = { largeur: number; longueur: number; bain: "douche" | "baignoire"; wc: boolean; linge: boolean };
export type Plan = { appareils: Appareil[]; passage: number; coulissante: boolean; tient: boolean; verdict: string };

const PASSAGE = 60, PORTE = 73, RECUL = 8;

type Besoin = { id: string; nom: string; mur: number; prof: number; min: number };

export function dessinerPlan(c: Choix): Plan {
  const { largeur: W, longueur: H } = c;
  const essais: { bain: Appareil; vertical: boolean }[] = [];
  if (c.bain === "douche") {
    const l = W <= 160 ? W : 120;
    const h = H >= 230 ? 90 : 80;
    essais.push({ bain: { id: "bain", nom: "Douche", x: 0, y: 0, l, h }, vertical: false });
  } else {
    for (const b of [170, 160, 150]) {
      if (W >= b) essais.push({ bain: { id: "bain", nom: "Baignoire", x: 0, y: 0, l: W - b <= 12 ? W : b, h: 70 }, vertical: false });
      if (H >= b + PORTE + 10) essais.push({ bain: { id: "bain", nom: "Baignoire", x: 0, y: 0, l: 70, h: b }, vertical: true });
    }
  }

  const vasques = [120, 100, 80, 60, 50, 40];
  let repli: Plan | null = null;
  for (const { bain, vertical } of essais) {
    for (const v of vasques) {
      const besoins: Besoin[] = [
        { id: "vasque", nom: v >= 120 ? "Deux vasques" : "Vasque", mur: v, prof: v <= 50 ? 36 : 46, min: 0 },
        ...(c.linge ? [{ id: "linge", nom: "Lave-linge", mur: 62, prof: 62, min: 0 }] : []),
        ...(c.wc ? [{ id: "wc", nom: "WC", mur: 76, prof: 54, min: 0 }] : []),
      ];
      const depart = vertical ? 0 : bain.h + 4;
      const place = H - depart;
      const total = besoins.reduce((s, b) => s + b.mur, 0);
      const poser = (liste: Besoin[], gauche: boolean, y0: number) => {
        let y = y0;
        return liste.map((b) => {
          const a: Appareil = { id: b.id, nom: b.nom, x: gauche ? 0 : W - b.prof, y, l: b.prof, h: b.mur };
          if (b.id === "wc") { a.y += 20; a.h = 36; }
          y += b.mur;
          return a;
        });
      };
      const occupeGauche = vertical ? bain.l : 0;
      const prof = Math.max(...besoins.map((b) => b.prof));
      if (total <= place && W - prof - occupeGauche >= PASSAGE) {
        const ap = [bain, ...poser(besoins, false, depart)];
        return conclure(ap, W - prof - occupeGauche, c, v);
      }
      // Deux murs : la vasque et le lave-linge à gauche, hors de la porte, le WC en face.
      if (!vertical) {
        const gauche = besoins.filter((b) => b.id === "vasque");
        const droite = besoins.filter((b) => b.id !== "vasque");
        const pg = gauche[0].prof, pd = Math.max(0, ...droite.map((b) => b.prof));
        if (droite.length && v <= place - PORTE - 12 && droite.reduce((s, b) => s + b.mur, 0) <= place && W - pg - pd >= PASSAGE) {
          return conclure([bain, ...poser(gauche, true, depart), ...poser(droite, false, depart)], W - pg - pd, c, v);
        }
      }
      const seule = poser(besoins.filter((b) => b.id === "vasque"), false, depart).filter((a) => a.x >= occupeGauche && a.y + a.h <= H);
      if (!repli && v === 40) repli = { appareils: [bain, ...seule], passage: W - prof - occupeGauche, coulissante: false, tient: false, verdict: "" };
    }
  }
  if (!essais.length) {
    return { appareils: [], passage: 0, coulissante: false, tient: false, verdict: "Aucune baignoire standard n’entre ici. Essayez la douche : elle se contente de 80 cm." };
  }
  const trop = c.linge ? "Le lave-linge est de trop" : c.wc ? "Le WC est de trop" : "La pièce est trop étroite";
  return { ...repli!, verdict: `${trop} dans ces dimensions. ${c.bain === "baignoire" ? "Avec une douche, la pièce se libère." : c.linge ? "Il trouvera mieux sa place dans la cuisine ou dans un placard." : "On peut pousser une cloison ou séparer les WC."}` };
}

function conclure(appareils: Appareil[], passage: number, c: Choix, vasque: number): Plan {
  const bas = c.longueur - PORTE - 6;
  const gene = appareils.some((a) => a.y + a.h > bas && a.x < RECUL + PORTE + 4);
  const largeur = passage >= 90 ? "Tout tient à l’aise" : passage >= 70 ? "Tout tient" : "Tout tient, au plus juste";
  const suite = gene ? " La porte devra coulisser ou s’ouvrir vers le couloir." : vasque >= 120 ? " Il y a même la place pour deux vasques." : vasque <= 50 ? " La vasque sera petite." : "";
  return { appareils, passage, coulissante: gene, tient: true, verdict: `${largeur}, avec ${passage} cm de passage.${suite}` };
}

export const PORTE_PLAN = { largeur: PORTE, recul: RECUL };
