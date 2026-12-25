"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases, Choix } from "@/components/Reglages";

const pieces = [
  { id: "salon", nom: "Salon", n: [9, 6, 7, 6, 6] }, { id: "chambre", nom: "Chambre", n: [8, 3, 5, 7, 9] }, { id: "cuisine", nom: "Cuisine", n: [6, 9, 7, 8, 1] },
  { id: "bain", nom: "Salle de bain", n: [3, 9, 8, 7, 1] }, { id: "entree", nom: "Entrée", n: [6, 9, 7, 7, 2] }, { id: "bureau", nom: "Bureau ou boutique", n: [5, 7, 6, 9, 7] },
] as const;
const faits = [
  { id: "vie", nom: "Enfants ou animaux", d: [-1, 0, -1, 2, -3] }, { id: "voisin", nom: "Un voisin dessous", d: [-1, -2, -2, 1, 2] },
  { id: "chaud", nom: "Chauffage au sol", d: [-1, 2, 2, 0, -4] }, { id: "bois", nom: "Plancher ancien en bois", d: [2, -3, -5, 0, 1] },
] as const;
const sols = [
  { nom: "Parquet", p: "bois", t: "Il réchauffe la pièce et se rénove au lieu de se jeter. Essuyez l’eau, mettez des patins sous les chaises." },
  { nom: "Carrelage", p: "car", t: "Il ne craint ni l’eau, ni les griffes, ni le temps. Froid sous le pied, sauf avec un chauffage dessous." },
  { nom: "Béton ciré", p: "cir", t: "Aucun joint, une seule matière d’un mur à l’autre. Il lui faut un support qui ne bouge pas du tout." },
  { nom: "Vinyle", p: "vin", t: "Posé en un jour, silencieux et facile à laver. Le plus tolérant de tous." },
  { nom: "Moquette", p: "moq", t: "Le silence et le confort. Un bon aspirateur, et pas de verre de vin rouge." },
];

export default function SolPiece() {
  const [p, setP] = useState<(typeof pieces)[number]["id"]>("salon"), [f, setF] = useState<(typeof faits)[number]["id"][]>([]);
  const q = pieces.find((x) => x.id === p)!, note = sols.map((s, i) => Math.max(0.6, Math.min(10, q.n[i] + faits.filter((x) => f.includes(x.id)).reduce((m, x) => m + x.d[i], 0))));
  const ordre = note.map((v, i) => ({ v, i })).sort((a, b) => b.v - a.v || a.i - b.i), g = sols[ordre[0].i], s2 = sols[ordre[1].i];
  return (
    <Banc dit={`${q.nom} : ${ordre.map((o) => sols[o.i].nom).join(", ")}.`} titre={g.nom} texte={<>{g.t} {`Juste derrière : ${s2.nom.toLowerCase()}.`}</>} message={`Sol pour ${q.nom.toLowerCase()} : ${g.nom.toLowerCase()} ou ${s2.nom.toLowerCase()}.${f.length ? ` À savoir : ${faits.filter((x) => f.includes(x.id)).map((x) => x.nom.toLowerCase()).join(", ")}.` : ""}`}
      vue={<>
        <defs>
          <pattern id="spbois" width="60" height="28" patternUnits="userSpaceOnUse"><rect width="60" height="28" fill="#cba06a" /><path d="M0 14H60M0 0H60M20 0V14M46 14V28" stroke="#a67a45" strokeWidth="1.6" /></pattern>
          <pattern id="spcar" width="34" height="34" patternUnits="userSpaceOnUse"><rect width="34" height="34" fill="#e9eceb" /><path d="M0 0H34V34H0Z" fill="none" stroke="#9fb0b8" strokeWidth="2.5" /></pattern>
          <linearGradient id="spcir" x2="1" y2="1"><stop stopColor="#a9a69d" /><stop offset="0.45" stopColor="#bdbab1" /><stop offset="0.7" stopColor="#9c998f" /><stop offset="1" stopColor="#b4b1a8" /></linearGradient>
          <pattern id="spvin" width="70" height="36" patternUnits="userSpaceOnUse"><rect width="70" height="36" fill="#b9b2a6" /><path d="M0 18H70M0 0H70M30 0V18M62 18V36" stroke="#9b9386" strokeWidth="1" /></pattern>
          <pattern id="spmoq" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#7f97a8" /><circle cx="2" cy="2" r="1.4" fill="#9fb3c1" /><circle cx="5.5" cy="5.5" r="1.2" fill="#6a8294" /></pattern>
        </defs>
        {sols.map((s, i) => { const r = ordre.findIndex((o) => o.i === i); return (
          <g key={s.nom} className="va" style={{ transform: `translateY(${22 + r * 85}px)` }} opacity={note[i] < 4 ? 0.45 : 1}>
            <rect x="20" width="136" height="72" fill={`url(#sp${s.p})`} /><text x="178" y="28">{s.nom}</text>
            <rect x="178" y="44" width="470" height="14" fill="#dfe5e8" /><rect className="va" x="178" y="44" width={47 * note[i]} height="14" fill={r === 0 ? "#1c3f94" : "#8ea6c8"} />
          </g>); })}
      </>}>
      <Choix legende="La pièce" options={pieces} valeur={p} choisir={setP} /><Cases legende="Chez vous, il y a" options={faits} valeurs={f} changer={setF} />
    </Banc>
  );
}
