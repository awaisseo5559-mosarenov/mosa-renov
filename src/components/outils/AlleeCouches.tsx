"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";
import { hasard } from "@/components/outils/hasard";

const usages = [{ id: "pied", nom: "À pied" }, { id: "voiture", nom: "En voiture" }] as const;
const revs = [{ id: "paves", nom: "Pavés" }, { id: "gravier", nom: "Gravier stabilisé" }, { id: "dalles", nom: "Dalles" }, { id: "beton", nom: "Béton désactivé" }] as const;
type C = [string, number, string];

export default function AlleeCouches() {
  const [u, setU] = useState<(typeof usages)[number]["id"]>("voiture"), [r, setR] = useState<(typeof revs)[number]["id"]>("paves"), [s, setS] = useState(30);
  const v = u === "voiture", fond = v ? 25 : 12;
  const haut: C[] = r === "paves" ? [["Lit de sable", 4, "#e3cf9c"], [`Pavés de ${v ? 8 : 6} cm`, v ? 8 : 6, "#9b8f7d"]] : r === "gravier" ? [["Dalles alvéolées", 4, "#5b6670"], ["Gravier", 4, "#c9c0b0"]] : r === "dalles" ? [["Lit de sable", 4, "#e3cf9c"], ["Dalles", 4, "#b8ad9c"]] : [[`Béton désactivé`, v ? 15 : 10, "#a4a19a"]];
  const couches: C[] = [["Géotextile", 1, "#3f6f8f"], [`Grave compactée`, fond, "#8d8478"], ...haut];
  const prof = couches.reduce((a, c) => a + c[1], 0), m3 = (s * prof) / 100, k = 6, sol = 150;
  const infiltre = r === "gravier" ? 2 : r === "beton" ? 0 : 1, risque = v && r === "dalles";
  const titre = `${prof} cm à creuser`;
  const texte = `Environ ${fr(m3, 1)} m³ de terre à sortir pour ${s} m².${risque ? " Attention : des dalles fines bougent et cassent sous une voiture. Préférez des pavés." : ""} ${["Le béton ne boit pas l’eau : une grille ou une pente vers le jardin est indispensable.", "L’eau passe par les joints de sable. La pente l’éloigne de la maison.", "Le gravier boit la pluie, et les alvéoles empêchent les ornières."][infiltre]}`;
  const dessus = couches.slice().reverse(), rects = dessus.map(([nom, e, c], i) => ({ nom, e, c, y: sol + dessus.slice(0, i).reduce((a, q) => a + q[1], 0) * k }));
  return (
    <Banc dit={`Allée ${v ? "carrossable" : "piétonne"} en ${revs.find((x) => x.id === r)!.nom.toLowerCase()} : ${prof} cm de profondeur, ${fr(m3, 1)} mètres cubes.`} titre={titre} texte={texte} message={`Allée ${v ? "carrossable" : "piétonne"} en ${revs.find((x) => x.id === r)!.nom.toLowerCase()}, environ ${s} m².`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#e7eef1" /><rect x="0" y={sol} width="680" height={460 - sol} fill="#9c7a55" />{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={hasard(i) * 680} cy={sol + 20 + hasard(i + 40) * 280} r={2 + hasard(i + 80) * 4} fill="#7f6142" />)}
        <rect x="0" y={sol - 6} width="80" height="10" fill="#7aa35a" /><rect x="470" y={sol - 6} width="210" height="10" fill="#7aa35a" />
        {rects.map((q, i) => <g key={`${u}${r}${i}`} style={{ animation: `tombe-couche 0.45s ${(rects.length - 1 - i) * 0.14}s both` }}><rect x="80" y={q.y} width="390" height={Math.max(3, q.e * k)} fill={q.c} />
          {q.nom.startsWith("Pavés") && Array.from({ length: 10 }, (_, j) => <path key={j} d={`M${80 + j * 40} ${q.y}v${q.e * k}`} stroke="#e3cf9c" strokeWidth="3" />)}
          {q.nom === "Dalles" && Array.from({ length: 4 }, (_, j) => <path key={j} d={`M${80 + j * 104} ${q.y}v${q.e * k}`} stroke="#e3cf9c" strokeWidth="3" />)}
          {q.nom === "Gravier" && Array.from({ length: 50 }, (_, j) => <circle key={j} cx={84 + hasard(j) * 382} cy={q.y + 4 + hasard(j + 7) * (q.e * k - 8)} r="3" fill="#a69c8a" />)}
          {q.nom.startsWith("Grave") && Array.from({ length: 60 }, (_, j) => <rect key={j} x={84 + hasard(j + 3) * 380} y={q.y + 3 + hasard(j + 30) * (q.e * k - 8)} width="6" height="5" fill="#6f665b" transform={`rotate(${Math.round(hasard(j) * 90)} ${84 + hasard(j + 3) * 380} ${q.y + 6})`} />)}
          <text x="484" y={q.y + Math.max(3, q.e * k) / 2 + 6} style={{ fontSize: q.e < 3 ? 14 : 16 }}>{q.nom}</text></g>)}
        <path className="cote" d={`M66 ${sol}V${sol + prof * k}`} /><text className="f" x="60" y={sol + (prof * k) / 2 + 6}>{prof} cm</text>
        {v ? <g transform={`translate(158 ${sol - 2})`}><path d="M0 -30Q4 -58 40 -62L80 -86H160L196 -60Q230 -56 236 -30V-14H0Z" fill="#1c3f94" /><circle cx="50" cy="-14" r="16" fill="#1b1f24" /><circle cx="190" cy="-14" r="16" fill="#1b1f24" /><path d="M92 -80H150L170 -62H86Z" fill="#9ec3d8" /></g>
          : <g transform={`translate(275 ${sol})`}><circle cy="-112" r="12" fill="#c9924e" /><path d="M-12 -96h24l4 50h-32z" fill="#1c3f94" /><path d="M-6 -46l-10 46M6 -46l10 46" stroke="#33475c" strokeWidth="8" strokeLinecap="round" /></g>}
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${110 + i * 90} 20l-8 22`} stroke="#6db2d8" strokeWidth="3" strokeLinecap="round" style={{ animation: `goutte-tombe 0.8s ${i * 0.15}s linear infinite` }} />)}
        {infiltre > 0 ? [0, 1, 2].map((i) => <path key={i} d={`M${150 + i * 130} ${sol + 6}v${prof * k - 10}`} stroke="#6db2d8" strokeWidth="3" strokeDasharray="5 6" style={{ animation: "courant 1.6s linear infinite reverse" }} />) : <path d={`M150 ${sol - 8}H440`} stroke="#6db2d8" strokeWidth="4" markerEnd="url(#fl3)" />}
        <defs><marker id="fl3" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#6db2d8" /></marker></defs>
      </>}>
      <Choix legende="On y passe" options={usages} valeur={u} choisir={setU} />
      <Choix legende="Le revêtement" options={revs} valeur={r} choisir={setR} />
      <Curseur nom="Surface de l’allée" valeur={s} min={5} max={120} pas={5} affiche={`${s} m²`} changer={setS} />
    </Banc>
  );
}
