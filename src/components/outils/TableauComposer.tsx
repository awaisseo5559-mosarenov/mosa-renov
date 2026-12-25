"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases, Curseur } from "@/components/Reglages";

const appareils = [
  { id: "plaque", nom: "Plaque", a: 32, l: 1 }, { id: "four", nom: "Four", a: 20, l: 1 }, { id: "linge", nom: "Lave-linge", a: 20, l: 1 }, { id: "vaisselle", nom: "Lave-vaisselle", a: 20, l: 1 },
  { id: "eau", nom: "Chauffe-eau", a: 20, l: 2 }, { id: "clim", nom: "Climatisation", a: 20, l: 1 }, { id: "chauff", nom: "Radiateurs", a: 20, l: 1 }, { id: "borne", nom: "Borne", a: 40, l: 4 },
] as const;

/** Les modules se rangent sur des rails de 13, un différentiel en tête de chaque groupe de huit circuits au plus. */
export default function TableauComposer() {
  const [p, setP] = useState(3), [v, setV] = useState<(typeof appareils)[number]["id"][]>(["plaque", "four", "linge", "vaisselle", "eau"]);
  type Mod = { n: string; a: number; l: number; c: string };
  const circuits: Mod[] = [
    { n: "Lampes", a: 16, l: 1, c: "#e9cf9f" }, { n: "Lampes", a: 16, l: 1, c: "#e9cf9f" }, ...(p > 4 ? [{ n: "Lampes", a: 16, l: 1, c: "#e9cf9f" }] : []),
    ...Array.from({ length: Math.max(2, Math.ceil(p * 0.7)) }, () => ({ n: "Prises", a: 20, l: 1, c: "#c9d8e6" })), { n: "VMC", a: 2, l: 1, c: "#d5e2da" },
    ...appareils.filter((x) => v.includes(x.id) && x.id !== "borne").flatMap((x): Mod[] => x.id === "chauff" ? Array.from({ length: Math.ceil(p / 2) }, () => ({ n: x.nom, a: x.a, l: 1, c: "#e3b79f" })) : [{ n: x.nom, a: x.a, l: x.l, c: "#b8cbe0" }]),
  ];
  const nd = Math.max(2, Math.ceil(circuits.length / 8)), mods: Mod[] = [];
  for (let d = 0; d < nd; d++) { mods.push({ n: "30 mA", a: 0, l: 2, c: "#1c3f94" }); mods.push(...circuits.filter((_, i) => i % nd === d)); }
  if (v.includes("borne")) mods.push({ n: "30 mA", a: 0, l: 2, c: "#1c3f94" }, { n: "Borne", a: 40, l: 2, c: "#9cc3a8" });
  const total = mods.reduce((s, m) => s + m.l, 0), rangees = Math.max(2, Math.ceil((total * 1.2) / 13)), w = 44, h = 70, x0 = 54, ecart = rangees > 4 ? 82 : rangees > 3 ? 100 : 116;
  let r = 0, x = 0; const places = mods.map((m, i) => { if (x + m.l > 13 || (i > 0 && m.n === "30 mA" && x > 4 && r + 1 < rangees)) { r++; x = 0; } const q = { ...m, x, r }; x += m.l; return q; });
  const lignes = Math.max(rangees, r + 1), y0 = 230 - (lignes * ecart) / 2 + 14;
  return (
    <Banc dit={`Tableau de ${lignes} rangées, ${mods.length} appareils.`} titre={`${lignes} rangées`} texte={<>{circuits.length + (v.includes("borne") ? 1 : 0)} circuits, {nd + (v.includes("borne") ? 1 : 0)} différentiels de 30 mA et {lignes * 13 - total} emplacements libres. {lignes <= 2 ? "Un petit coffret, facile à loger dans une entrée." : lignes === 3 ? "C’est le format le plus courant dans un appartement familial." : "Prévoyez un placard ou un mur dégagé, à hauteur des yeux."}</>}
      message={`Tableau électrique : ${p} pièces, ${appareils.filter((a) => v.includes(a.id)).map((a) => a.nom.toLowerCase()).join(", ") || "sans gros appareil"}, environ ${lignes} rangées.`}
      vue={<>
        <rect className="va" x="30" y={y0 - 24} width="620" height={lignes * ecart + 18} rx="10" fill="#fff" stroke="#1c3f94" strokeWidth="2.5" />
        {Array.from({ length: lignes }, (_, i) => <g key={i}><rect x={x0 - 6} y={y0 + i * ecart + h / 2 - 5} width={13 * w + 12} height="10" fill="#dfe5e7" />{Array.from({ length: 13 }, (_, k) => <rect key={k} x={x0 + k * w + 1} y={y0 + i * ecart} width={w - 2} height={h} fill="none" stroke="#dbe1e4" strokeDasharray="3 4" />)}</g>)}
        {places.map((m, i) => { const d = m.n === "30 mA"; return <g key={`${i}-${m.n}`} style={{ animation: `paraitre 0.35s ${i * 0.025}s both` }}><rect x={x0 + m.x * w + 1.5} y={y0 + m.r * ecart} width={m.l * w - 3} height={h} rx="2" fill={m.c} stroke="#1c3f94" strokeWidth="1.2" /><rect x={x0 + m.x * w + (m.l * w) / 2 - 6} y={y0 + m.r * ecart + 10} width="12" height="24" rx="2" fill={d ? "#fff" : "#1c3f94"} /><text className={`c ${d ? "b" : ""}`} style={{ fontSize: 13 }} x={x0 + m.x * w + (m.l * w) / 2} y={y0 + m.r * ecart + 56}>{d ? "30 mA" : m.a}</text></g>; })}
      </>}>
      <Curseur nom="Nombre de pièces" valeur={p} min={1} max={7} affiche={p === 1 ? "Studio" : `${p} pièces`} changer={setP} />
      <Cases legende="Vos appareils" options={appareils} valeurs={v} changer={setV} />
    </Banc>
  );
}
