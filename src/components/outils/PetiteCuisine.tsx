"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Curseur, fr } from "@/components/Reglages";

/** Plan à l'échelle d'une petite cuisine : la largeur décide de l'implantation. Porte à gauche, fenêtre à droite. */
export default function PetiteCuisine() {
  const [l, setL] = useState(200), [L, setLong] = useState(300);
  const prof = l < 150 ? 50 : 60, forme = l < 210 ? "I" : l < 240 ? "II" : "U", passage = l - prof * (forme === "I" ? 1 : 2);
  const plan = forme === "I" ? L : forme === "II" ? 2 * L : 2 * L + (l - 120), m2 = (l * L) / 10000;
  const e = Math.min(560 / L, 330 / l), w = L * e, h = l * e, x = 340 - w / 2, y = 222 - h / 2, p = prof * e;
  const titre = forme === "I" ? "Tout sur un seul mur" : forme === "II" ? "Deux murs face à face" : "Un U autour de la fenêtre";
  const texte = forme === "I" ? (l < 150 ? `Avec des meubles de 50 cm de profondeur, il reste ${passage} cm pour passer. Montez les placards jusqu’au plafond.` : `Il reste ${passage} cm devant les meubles. Un second mur de placards fermerait le passage : gagnez plutôt en hauteur.`)
    : forme === "II" ? `Il reste ${passage} cm entre les deux plans, ce qui suffit pour une personne. Mettez l’eau et la cuisson du même côté.` : `Il reste ${passage} cm au centre, deux personnes peuvent s’y croiser. Attention aux angles : un tiroir y vaut mieux qu’une porte.`;
  const place = (k: number, haut: boolean, nom: string) => <g className="va" style={{ transform: `translate(${x + w * k}px, ${haut ? y + p / 2 : y + h - p / 2}px)` }}><rect x="-36" y="-19" width="72" height="38" rx="4" fill="#fdfdfb" stroke="#1c3f94" strokeWidth="1.5" /><text className="c" y="7">{nom}</text></g>;
  return (
    <Banc dit={`Cuisine de ${fr(m2)} m², ${titre.toLowerCase()}, passage de ${passage} cm.`} titre={titre} texte={texte} message={`Ma cuisine fait ${fr(l / 100, 2)} m sur ${fr(L / 100, 2)} m, soit ${fr(m2)} m². Je voudrais l’aménager.`}
      vue={<>
        <rect width="680" height="460" fill="#e7eef1" />
        <rect className="va" x={x} y={y} width={w} height={h} fill="#f3ead9" stroke="#33475c" strokeWidth="6" />
        <rect className="va" x={x + 3} y={y + 3} width={w - 6} height={p} fill="#c9d8d2" />
        <rect className="va" x={x + 3} y={y + h - p - 3} width={w - 6} height={p} fill="#c9d8d2" style={{ opacity: forme === "I" ? 0 : 1 }} />
        <rect className="va" x={x + w - p - 3} y={y + 3} width={p} height={h - 6} fill="#c9d8d2" style={{ opacity: forme === "U" ? 1 : 0 }} />
        <rect className="va" x={x + w - 5} y={y + h / 2 - 34} width="10" height="68" fill="#6db2d8" />
        <rect className="va" x={x - 5} y={y + h - (forme === "I" ? 12 : p) - 70 * Math.min(e, 1)} width="10" height={70 * Math.min(e, 1)} fill="#f3ead9" />
        {place(0.14, true, "Frigo")}{place(0.5, true, "Évier")}{place(forme === "I" ? 0.84 : 0.5, forme === "I", "Feux")}
        <text className="c va" style={{ transform: `translate(${x + w * 0.36}px, ${(forme === "I" ? y + p + (h - p) / 2 : y + h / 2) + 7}px)` }}>{passage} cm libres</text>
        <text className="c" x="340" y="34">{fr(m2)} m², {fr(plan / 100)} m de meubles</text>
      </>}>
      <Curseur nom="Largeur de la pièce" valeur={l} min={140} max={270} pas={10} affiche={`${fr(l / 100, 2)} m`} changer={setL} />
      <Curseur nom="Longueur" valeur={L} min={200} max={360} pas={10} affiche={`${fr(L / 100, 2)} m`} changer={setLong} />
    </Banc>
  );
}
