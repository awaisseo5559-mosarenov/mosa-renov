"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const motifs = [{ id: 0, nom: "Uni, sans raccord" }, { id: 32, nom: "Raccord 32 cm" }, { id: 64, nom: "Raccord 64 cm" }].map((x) => ({ ...x, cle: String(x.id) }));

/** Les lés posés côte à côte, le motif aligné, et les chutes au pied du mur. */
export default function Rouleaux() {
  const [l, setL] = useState(38), [h, setH] = useState(25), [m, setM] = useState("64");
  const r = +m, L = l / 10, H = h / 10, les = Math.ceil(L / 0.53), utile = r ? Math.ceil((H * 100 + 5) / r) * r : H * 100 + 5;
  const parR = Math.floor(1005 / utile), rouleaux = Math.ceil(les / parR), perte = Math.round((1 - (les * 0.53 * H) / (rouleaux * 0.53 * 10.05)) * 100);
  const e = Math.min(600 / (les * 0.53), 300 / H), w = 0.53 * e, hh = H * e, x0 = 340 - (L * e) / 2, y0 = 34, pas = (r || 40) * e / 100;
  return (
    <Banc dit={`Mur de ${fr(L)} m : ${les} lés, ${rouleaux} rouleaux.`} titre={`${rouleaux} rouleau${rouleaux > 1 ? "x" : ""}, plus un`} texte={<>Il faut {les} lés, et un rouleau en donne {parR}. {perte > 30 ? `Environ ${perte} % part en chutes : c’est le prix d’un grand motif ou d’un mur haut.` : `Les chutes restent raisonnables, autour de ${perte} %.`} Gardez le rouleau en plus pour une réparation.</>}
      message={`Papier peint : mur de ${fr(L)} m sur ${fr(H)} m, ${r ? `raccord de ${r} cm` : "papier uni"}, environ ${rouleaux} rouleaux.`}
      vue={<>
        <defs>
          <pattern id="motif" width={w} height={pas} patternUnits="userSpaceOnUse" x={x0} y={y0}>
            <rect width={w} height={pas} fill="#f3ecdf" />
            {r > 0 && <g transform={`scale(${w / 53} ${pas / r})`}>{[0, 1].slice(0, r > 40 ? 2 : 1).map((k) => <g key={k} transform={`translate(${k ? 40 : 14} ${k ? 46 : 16})`}><path d="M0 14C-2 4 2 -4 0 -14" fill="none" stroke="#5f7f70" strokeWidth="1.6" /><path d="M0 2C-9 2 -11 -5 -11 -9C-4 -9 0 -5 0 2ZM0 8C9 8 11 1 11 -3C4 -3 0 1 0 8Z" fill="#7f9c8b" /><circle cy="-15" r="4.4" fill="#c9924e" /><circle cy="-15" r="1.6" fill="#f3ecdf" /></g>)}</g>}
          </pattern>
        </defs>
        {Array.from({ length: les }, (_, i) => { const x = x0 + i * w, f = Math.min(w, x0 + L * e - x); return <g key={`${i}-${les}`} style={{ animation: `paraitre 0.3s ${i * 0.04}s both` }}><rect x={x} y={y0} width={Math.max(0, f)} height={hh} fill="url(#motif)" /><path d={`M${x} ${y0}V${y0 + hh}`} stroke="#b7a78a" strokeWidth="1" /></g>; })}
        <rect className="va" x={x0} y={y0} width={L * e} height={hh} fill="none" stroke="#1c3f94" strokeWidth="3" />
        {Array.from({ length: Math.min(rouleaux + 1, 11) }, (_, i) => <g key={i} transform={`translate(${340 - (Math.min(rouleaux + 1, 11) * 54) / 2 + i * 54} 384)`} opacity={i === Math.min(rouleaux, 10) ? 0.55 : 1}><rect width="40" height="58" rx="2" fill="#f3ecdf" stroke="#1c3f94" strokeWidth="1.5" /><ellipse cx="20" rx="20" ry="7" fill="#fff" stroke="#1c3f94" strokeWidth="1.5" /><ellipse cx="20" rx="8" ry="2.8" fill="#c9924e" /></g>)}
      </>}>
      <Curseur nom="Largeur du mur" valeur={l} min={10} max={90} affiche={`${fr(L)} m`} changer={setL} />
      <Curseur nom="Hauteur" valeur={h} min={22} max={36} affiche={`${fr(H)} m`} changer={setH} />
      <Choix legende="Le motif" options={motifs.map((x) => ({ id: x.cle, nom: x.nom }))} valeur={m} choisir={setM} />
    </Banc>
  );
}
