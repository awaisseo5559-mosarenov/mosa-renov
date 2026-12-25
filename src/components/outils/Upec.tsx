"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix } from "@/components/Reglages";

const pieces = [
  { id: "chambre", nom: "Chambre", n: [1, 1, 1, 0], t: "Peu de passage, pas d’eau. Choisissez avec vos pieds nus : la moquette gagne souvent." },
  { id: "sejour", nom: "Séjour ou entrée", n: [2, 2, 1, 1], t: "On entre avec ses chaussures, on déplace des chaises. Il faut une couche d’usure sérieuse." },
  { id: "cuisine", nom: "Cuisine", n: [2, 2, 2, 2], t: "De l’eau, de l’huile, une casserole qui tombe. Peu de joints, et un sol qui se lave vraiment." },
  { id: "bain", nom: "Salle de bain", n: [1, 1, 3, 1], t: "L’eau d’abord. Un rouleau remonté en plinthe ou des joints étanches, et une surface antidérapante." },
  { id: "bureau", nom: "Bureau", n: [3, 3, 1, 1], t: "Les roulettes d’un fauteuil usent plus que cent visiteurs. Regardez la lettre P avant tout." },
  { id: "boutique", nom: "Boutique", n: [3, 3, 2, 1], t: "Du sable sous les semelles toute la journée. On prend l’épaisseur, et un motif qui cache." },
] as const;
const lettres = [["U", "Usure", "les pas"], ["P", "Poinçon", "les meubles"], ["E", "Eau", "au sol"], ["C", "Chimie", "les taches"]];
const sols = [{ nom: "Moquette", c: "#7f97a8", n: [3, 3, 1, 0] }, { nom: "Jonc de mer", c: "#b59a62", n: [2, 2, 1, 1] }, { nom: "Linoléum", c: "#8fa88b", n: [3, 3, 2, 2] }, { nom: "Vinyle fin", c: "#c7b59b", n: [2, 2, 2, 2] }, { nom: "Vinyle épais", c: "#9b8a74", n: [3, 3, 2, 2] }, { nom: "PVC en rouleau", c: "#6f8fae", n: [3, 3, 3, 3] }];

export default function Upec() {
  const [p, setP] = useState<(typeof pieces)[number]["id"]>("cuisine"), q = pieces.find((x) => x.id === p)!, bons = sols.filter((s) => s.n.every((v, i) => v >= q.n[i]));
  return (
    <Banc dit={`${q.nom} : ${bons.map((b) => b.nom).join(", ")}.`} titre={`${bons.length} sol${bons.length > 1 ? "s" : ""} possible${bons.length > 1 ? "s" : ""}`} texte={<>{q.t} <br />{bons.map((b) => b.nom).join(", ")}.</>} message={`Sol souple pour ${q.nom.toLowerCase()} : ${bons.map((b) => b.nom.toLowerCase()).join(", ")}.`}
      vue={<>
        {lettres.map(([l, n, d], i) => <g key={l} transform={`translate(${24 + i * 160} 0)`}><text x="0" y="72" style={{ font: "400 62px var(--titre)", fill: "#1c3f94" }}>{l}</text><text x="56" y="50">{n}</text><text x="56" y="71" className="g" style={{ fontSize: 14 }}>{d}</text>{[0, 1, 2].map((k) => <rect key={k} className="va" x={k * 46} y="92" width="40" height="13" fill={k < q.n[i] ? (q.n[i] === 3 ? "#c2452d" : q.n[i] === 2 ? "#c9924e" : "#5c8f7a") : "#dde3e6"} style={{ transitionDelay: `${k * 0.07}s` }} />)}</g>)}
        {sols.map((s, i) => { const ok = bons.includes(s), x = 24 + (i % 3) * 216, y = 138 + Math.floor(i / 3) * 158; return (
          <g key={s.nom} opacity={ok ? 1 : 0.28} style={{ transition: "opacity 0.4s" }}>
            <path className="va" style={{ transform: ok ? "none" : "translateY(6px)" }} d={`M${x} ${y + 22}H${x + 170}V${y + 104}H${x}Z`} fill={s.c} /><ellipse cx={x + 170} cy={y + 63} rx="17" ry="41" fill={s.c} style={{ filter: "brightness(0.8)" }} /><ellipse cx={x + 170} cy={y + 63} rx="8" ry="21" fill="#eef1f2" />
            {i === 0 && Array.from({ length: 40 }, (_, k) => <circle key={k} cx={x + 8 + (k % 10) * 16} cy={y + 34 + Math.floor(k / 10) * 20} r="2.2" fill="#a9bdca" />)}{i === 1 && Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${x} ${y + 28 + k * 6.6}H${x + 155}`} stroke="#8f7743" strokeWidth="1.8" strokeDasharray="9 4" strokeDashoffset={k % 2 * 6} />)}{(i === 3 || i === 4) && <path d={`M${x} ${y + 49}H${x + 155}M${x} ${y + 77}H${x + 155}M${x + 60} ${y + 22}v27M${x + 110} ${y + 49}v28M${x + 40} ${y + 77}v27`} stroke="#6e5f4b" strokeWidth="1.2" opacity="0.6" />}
            <text x={x} y={y + 128}>{s.nom}</text>{ok && <path d={`M${x + 146} ${y + 122}l6 7l12 -14`} fill="none" stroke="#3f8f6b" strokeWidth="3.5" />}
          </g>); })}
      </>}>
      <Choix legende="La pièce" options={pieces} valeur={p} choisir={setP} />
    </Banc>
  );
}
