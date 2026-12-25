"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const materiaux = [{ id: "zinc", nom: "Zinc", min: 3, c: "#9aa4ab" }, { id: "meca", nom: "Tuile mécanique", min: 17, c: "#b1583a" }, { id: "ardoise", nom: "Ardoise", min: 22, c: "#3f4a56" }, { id: "plate", nom: "Petite tuile plate", min: 35, c: "#9c4a2f" }] as const;

export default function PenteToit() {
  const [p, setP] = useState(30), [m, setM] = useState<(typeof materiaux)[number]["id"]>("meca");
  const g = materiaux.find((x) => x.id === m)!, ok = p >= g.min, pct = Math.round(Math.tan((p * Math.PI) / 180) * 100);
  const demi = 200, h = Math.round(Math.tan((p * Math.PI) / 180) * demi), cx = 340, base = 330, top = base - h;
  const titre = p < 3 ? "Un toit-terrasse" : ok ? `${g.nom} : ça tient l’eau` : `Trop plat pour ${g.nom === "Zinc" ? "le zinc" : g.nom === "Ardoise" ? "l’ardoise" : "cette tuile"}`;
  const texte = p < 3 ? "Sous quelques degrés, on ne parle plus de couverture mais d’étanchéité : bitume, membrane ou résine." : ok ? `À ${p} degrés, soit ${pct} %, l’eau s’écoule plus vite que le vent ne la pousse sous les ${m === "zinc" ? "joints" : "recouvrements"}.` : `Il faut en général au moins ${g.min} degrés. Plus plat, le vent remonte la pluie sous les ${m === "zinc" ? "joints" : "tuiles"}. ${g.min > 20 ? "Le zinc, lui, irait." : "Une étanchéité, ou du zinc, irait."}`;
  const rad = (p * Math.PI) / 180, lg = demi / Math.cos(rad), ex = cx + demi + 14, pt = (f: number) => `${Math.round(cx - demi * f)} ${Math.round(top + h * f - 16)}`;
  return (
    <Banc dit={`Toit en ${g.nom.toLowerCase()} incliné à ${p} degrés.`} titre={titre} texte={texte} message={`Toiture : ${g.nom.toLowerCase()}, pente d’environ ${p} degrés.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#e7eef1" /><rect x="0" y="420" width="680" height="40" fill="#a9bf8f" />
        <rect x="160" y={base} width="360" height="90" fill="#efe6d4" /><rect x="310" y="360" width="60" height="60" fill="#1c3f94" />
        <path d={`M${cx - demi - 14} ${base + 6}L${cx} ${top}L${cx + demi + 14} ${base + 6}Z`} fill={g.c} className="va" />
        {m !== "zinc" && Array.from({ length: m === "plate" ? 9 : 6 }, (_, i) => { const f = (i + 1) / (m === "plate" ? 10 : 7); return <path key={i} d={`M${cx - (demi + 14) * f} ${top + (h + 6) * f}H${cx + (demi + 14) * f}`} stroke="#00000030" strokeWidth="2" className="va" />; })}
        {m === "zinc" && Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${cx - 180 + i * 45} ${base}L${cx - 180 + i * 45} ${base - 6}`} stroke="#e8ecef" strokeWidth="3" />)}
        <path d={`M${ex} ${base + 6}H${ex - 110}`} className="cote" /><path d={`M${ex - 80} ${base + 6}A80 80 0 0 1 ${Math.round(ex - 80 * Math.cos(rad))} ${Math.round(base + 6 - 80 * Math.sin(rad))}`} fill="none" stroke="#1c3f94" strokeWidth="2.5" />
        <text className="t" x={cx + demi + 40} y={base - 10}>{p}°</text><text className="g" x={cx + demi + 42} y={base + 16}>{pct} %</text>
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${130 + i * 46} ${20 + (i % 2) * 20}l-18 34`} stroke="#6db2d8" strokeWidth="3" strokeLinecap="round" style={{ animation: `goutte-tombe 0.8s ${i * 0.13}s linear infinite` }} />)}
        {ok ? <path d={`M${pt(0.25)}L${pt(0.8)}`} stroke="#1c3f94" strokeWidth="3" markerEnd="url(#fl)" /> : <><path d={`M${pt(0.85)}L${pt(0.3)}`} stroke="#c2452d" strokeWidth="3" strokeDasharray="7 5" markerEnd="url(#fl2)" /><text className="c" x={cx - 150} y={top - 40} style={{ fill: "#c2452d" }}>Le vent pousse l’eau dessous</text></>}
        <defs><marker id="fl" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#1c3f94" /></marker><marker id="fl2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#c2452d" /></marker></defs>
        <text className="g" x="24" y="446">{fr(lg / 40, 1)} m de versant pour 5 m de demi-largeur</text>
      </>}>
      <Curseur nom="La pente" valeur={p} min={1} max={60} affiche={`${p}°`} changer={setP} />
      <Choix legende="La couverture" options={materiaux} valeur={m} choisir={setM} />
    </Banc>
  );
}
