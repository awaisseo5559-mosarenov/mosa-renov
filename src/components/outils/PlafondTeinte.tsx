"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur } from "@/components/Reglages";

const tons = [
  { id: "blanc", nom: "Blanc", c: "#fbfaf6", titre: "La pièce monte", texte: "Le classique. La lumière de la fenêtre rebondit et descend dans toute la pièce." },
  { id: "meme", nom: "Comme les murs", c: "#a9b9a6", titre: "La limite s’efface", texte: "L’œil ne voit plus où le mur s’arrête. Très doux dans une chambre ou sous une pente." },
  { id: "clair", nom: "Un ton plus clair", c: "#d3dccf", titre: "Un juste milieu", texte: "On garde la lumière du blanc, sans la ligne dure entre le mur et le plafond." },
  { id: "fonce", nom: "Foncé", c: "#2d4a48", titre: "La pièce se resserre", texte: "Superbe au-dessus de 2,80 m, ou dans une petite pièce où l’on veut un cocon. À éviter dans un couloir bas." },
] as const;

/** Une pièce en perspective : la couleur du plafond peut descendre sur les murs. */
export default function PlafondTeinte() {
  const [t, setT] = useState<(typeof tons)[number]["id"]>("blanc"), [r, setR] = useState(0);
  const v = tons.find((x) => x.id === t)!, k = r / 100;
  // Fond de la pièce : 200..480 sur 130..330. Avant-plan : 0..680 sur 0..460.
  const yf = 130 + 200 * k, yd = 460 * k;
  return (
    <Banc dit={`Pièce avec un plafond ${v.nom.toLowerCase()}, peinture descendue de ${r} % sur les murs.`} titre={v.titre} texte={<>{v.texte} {r > 8 && "La peinture qui descend sur le mur gomme la ligne d’angle : utile quand le plafond n’est pas droit."}</>}
      message={`Peinture de plafond : teinte « ${v.nom.toLowerCase()} »${r ? `, descendue sur les murs d’environ ${Math.round(r * 2.6)} cm` : ""}.`}
      vue={<>
        <path d="M0 0L200 130V330L0 460Z" fill="#a9b9a6" /><path d="M680 0L480 130V330L680 460Z" fill="#94a692" /><path d="M200 130H480V330H200Z" fill="#b6c4b2" />
        <path d="M0 460L200 330H480L680 460Z" fill="#c9a877" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${200 + i * 46.6} 330L${i * 113.3} 460`} stroke="#a98553" strokeWidth="1.2" />)}
        <path className="va" d={`M0 0L200 130V${yf}L0 ${yd}Z`} fill={v.c} /><path className="va" d={`M680 0L480 130V${yf}L680 ${yd}Z`} fill={v.c} style={{ filter: "brightness(0.93)" }} /><path className="va" d={`M200 130H480V${yf}H200Z`} fill={v.c} style={{ filter: "brightness(0.98)" }} />
        <path className="va" d="M0 0L200 130H480L680 0Z" fill={v.c} style={{ filter: "brightness(1.02)" }} />
        <path d="M285 165H395V290H285Z" fill="#e8f1f7" stroke="#fff" strokeWidth="7" /><path d="M340 165V290M285 220H395" stroke="#fff" strokeWidth="4" />
        <path d="M340 0V52" stroke="#1c3f94" strokeWidth="2" /><path d="M310 84Q340 30 370 84Z" fill="#c9924e" />
        <path d="M236 330V296Q236 284 250 284H300Q312 284 312 296V330M226 330V306H240M322 330V306H308" fill="#7c5b43" stroke="#5d4130" strokeWidth="2" /><path d="M0 460L200 330M680 460L480 330M200 330H480" stroke="#fff" strokeWidth="6" />
      </>}>
      <Choix legende="La couleur du plafond" options={tons} valeur={t} choisir={setT} />
      <Curseur nom="Faire descendre la peinture" valeur={r} min={0} max={35} affiche={r ? `${Math.round(r * 2.6)} cm` : "Non"} changer={setR} />
    </Banc>
  );
}
