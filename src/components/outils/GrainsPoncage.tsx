"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { hasard as h } from "./hasard";
import { Choix } from "@/components/Reglages";

const etapes = [
  { id: "0", nom: "Avant", c: "#7d5a35", mm: "0 mm", t: "Le vieux vernis", x: "Jaune, rayé, usé devant la porte. Le bois dessous est intact, il attend." },
  { id: "36", nom: "Grain 36", c: "#d3ab78", mm: "0,5 mm", t: "Le bois est nu", x: "Le vernis est parti et les lames sont au même niveau. La surface accroche encore : de vraies stries, que le vernis montrerait toutes." },
  { id: "60", nom: "Grain 60", c: "#d8b384", mm: "0,6 mm", t: "Les stries s’effacent", x: "On enlève les traces du grain précédent, dans le sens du bois. C’est le passage que l’on saute quand on est pressé, et celui que l’on regrette." },
  { id: "100", nom: "Grain 100", c: "#dcb98c", mm: "0,7 mm", t: "Presque doux", x: "Les fentes sont rebouchées avec la sciure de votre propre parquet. La teinte est exacte." },
  { id: "120", nom: "Grain 120", c: "#dfbe92", mm: "0,75 mm", t: "Prêt à protéger", x: "La main glisse. Plus fin, le bois se fermerait et le vernis tiendrait moins bien." },
] as const;

export default function GrainsPoncage() {
  const [e, setE] = useState<(typeof etapes)[number]["id"]>("36");
  const k = etapes.findIndex((x) => x.id === e), s = etapes[k], n = [34, 70, 60, 46, 14][k], prof = [3.4, 3, 1.9, 1.1, 0.5][k];
  return (
    <Banc dit={`${s.nom} : ${s.t}.`} titre={s.t} texte={s.x} message="Ponçage de parquet : je voudrais savoir si le mien peut être poncé."
      vue={<>
        <defs><clipPath id="loupe"><circle cx="460" cy="212" r="150" /></clipPath></defs>
        {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x="0" y={i * 64} width="680" height="62" fill={s.c} style={{ filter: `brightness(${0.94 + h(i + 3) * 0.12})`, transition: "fill 0.5s" }} /><path d={`M${80 + h(i) * 500} ${i * 64}v62`} stroke="#6d4c2a" strokeWidth="1.6" opacity="0.6" /><path d={`M0 ${i * 64 + 22}Q170 ${i * 64 + 12 + h(i + 9) * 24} 340 ${i * 64 + 26}T680 ${i * 64 + 20}M0 ${i * 64 + 44}Q200 ${i * 64 + 36 + h(i + 5) * 16} 420 ${i * 64 + 46}T680 ${i * 64 + 42}`} fill="none" stroke="#8a6236" strokeWidth="1.3" opacity="0.35" /></g>)}
        {k === 0 && <path d="M60 120L150 96M110 210L240 222M40 300L120 268M230 60L300 84M180 330L270 318" stroke="#e4d3b4" strokeWidth="2.5" opacity="0.7" />}
        <g clipPath="url(#loupe)"><rect x="310" y="62" width="300" height="300" fill={s.c} style={{ transition: "fill 0.5s" }} />
          <path d="M300 150Q400 110 620 160M300 230Q430 190 620 236M300 305Q420 280 620 300" fill="none" stroke="#8a6236" strokeWidth="9" opacity="0.22" />
          <g key={e} style={{ animation: "paraitre 0.5s both" }}>{Array.from({ length: n }, (_, i) => { const x = 300 + h(i) * 320, y = 56 + h(i + 50) * 312, L = k === 0 ? 30 + h(i + 7) * 60 : 70 + h(i + 7) * 120, d = k === 1 ? 0.62 : k === 0 ? h(i + 2) * 2 - 1 : 0.02; return <path key={i} d={`M${x} ${y}l${L} ${L * d}`} stroke={k === 0 ? "#e9d9b8" : "#6f4a22"} strokeWidth={prof * (0.6 + h(i + 21) * 0.8)} opacity={k === 0 ? 0.5 : 0.55} />; })}</g>
        </g>
        <circle cx="460" cy="212" r="150" fill="none" stroke="#f8f9f8" strokeWidth="13" /><circle cx="460" cy="212" r="157" fill="none" stroke="#1c3f94" strokeWidth="3" /><path d="M570 324L634 392" stroke="#1c3f94" strokeWidth="17" strokeLinecap="round" />
        <rect y="384" width="680" height="76" fill="#eef1f2" />{etapes.map((x, i) => <g key={x.id}><circle className="va" cx={48 + i * 70} cy="422" r={i === k ? 13 : 7} fill={i <= k ? "#1c3f94" : "#c5cdd3"} />{i < 4 && <path d={`M${62 + i * 70} 422h42`} stroke={i < k ? "#1c3f94" : "#c5cdd3"} strokeWidth="2.5" />}</g>)}<text x="650" y="429" className="f">Bois enlevé : {s.mm}</text>
      </>}>
      <Choix legende="Le passage" options={etapes} valeur={e} choisir={setE} />
    </Banc>
  );
}
