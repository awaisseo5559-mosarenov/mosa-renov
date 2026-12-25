"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const lames = [
  { id: "massif", nom: "Massif 23 mm", e: 23, max: 7, c: [[23, "#cf9f64", "Chêne massif"]] },
  { id: "epais", nom: "Contrecollé épais", e: 15, max: 2, c: [[3.5, "#cf9f64", "Chêne, 3,5 mm"], [9, "#e2cda6", "Lattes croisées"], [2.5, "#d6bd92", "Contreparement"]] },
  { id: "fin", nom: "Contrecollé fin", e: 12, max: 1, c: [[2.5, "#cf9f64", "Chêne, 2,5 mm"], [7.5, "#e2cda6", "Support en bois"], [2, "#d6bd92", "Contreparement"]] },
  { id: "strat", nom: "Stratifié", e: 8, max: 0, c: [[0.5, "#b98a55", "Décor imprimé"], [7, "#a8937a", "Panneau de fibres"], [0.5, "#8d7a64", "Papier"]] },
] as const;
const K = 12.5, PAS = 15, MM = 0.9;

export default function CoupeLame() {
  const [a, setA] = useState<(typeof lames)[number]["id"]>("massif"), [ans, setAns] = useState(30);
  const l = lames.find((x) => x.id === a)!, voulu = Math.floor(ans / PAS), n = Math.min(voulu, l.max), fini = voulu > l.max, usure = fini ? 1 : (ans % PAS) / PAS, reste = l.max - n, ote = n * MM * K;
  const bas = 372, haut = bas - l.e * K, h = haut + ote;
  const [titre, texte] = fini ? [a === "strat" ? "À remplacer" : "Au bout de sa course", a === "strat" ? "Le décor est usé et il n’y a rien à poncer dessous. On change la lame, ou tout le sol." : "Il ne reste plus assez de bois pour une machine. On peut encore l’égrener et le revernir, mais plus le poncer."]
    : [reste ? `${reste} ponçage${reste > 1 ? "s" : ""} en réserve` : a === "strat" ? "Aucun ponçage possible" : "Dernière vie", `${n ? `Déjà ${n} ponçage${n > 1 ? "s" : ""}, soit ${fr(n * MM, 1)} mm de bois en moins. ` : "Il n’a encore jamais été poncé. "}${usure > 0.7 ? "La surface est grise : il est temps de le rafraîchir." : a === "massif" ? "La languette est loin dessous, on peut continuer." : a === "strat" ? "Son décor tient une quinzaine d’années, puis on remplace." : "Gardez ces passages pour les grandes occasions."}`];
  return (
    <Banc dit={`${l.nom} après ${ans} ans : ${titre}.`} titre={titre} texte={texte} message={`Parquet ${l.nom.toLowerCase()}, environ ${ans} ans d’usage : ${titre.toLowerCase()}.`}
      vue={<>
        <rect y={bas} width="680" height="88" fill="#c3c9cb" /><text x="24" y={bas + 52} className="g">Le sol dessous</text>
        <path className="cote" d={`M70 ${haut}H600`} /><text x="70" y={haut - 12} className="g">Épaisseur d’origine : {fr(l.e, 0)} mm</text>
        {l.c.map(([e, c, t], i) => { const y0 = haut + l.c.slice(0, i).reduce((m, x) => m + x[0] * K, 0), y = y0 + e * K, top = i === 0 ? Math.min(h, y - 2) : y0; return <g key={`${a}${i}`}><rect className="va" x="70" y={top} width="440" height={y - top} fill={c} />{i === 1 && a !== "strat" && Array.from({ length: 9 }, (_, j) => <path key={j} d={`M${70 + j * 49} ${y0}V${y}`} stroke="#c0a373" strokeWidth="1.5" />)}<path d={`M512 ${y0 + (y - y0) / 2}H536`} className="fine" /><text x="544" y={y0 + (y - y0) / 2 + (i === 0 && a === "strat" ? -2 : i === 2 && a === "strat" ? 14 : 6)} style={{ fontSize: 14 }}>{t}</text></g>; })}
        {a === "massif" && [60, 110, 170, 225].map((d, i) => <path key={i} d={`M70 ${bas - d}Q210 ${bas - d - 20} 330 ${bas - d + 8}T510 ${bas - d - 4}`} fill="none" stroke="#b3824a" strokeWidth="2" opacity="0.6" />)}
        <path d={`M510 ${bas - 62 * (l.e / 23)}h20v-${44 * (l.e / 23)}h-20z`} fill={a === "massif" ? "#cf9f64" : a === "strat" ? "#a8937a" : "#e2cda6"} /><path d={`M70 ${bas - 60 * (l.e / 23)}h22v-${48 * (l.e / 23)}h-22z`} fill="#f2f4f4" />
        <rect className="va" x="70" y={h - 6} width="440" height="9" fill={fini ? "#c2452d" : "#59605f"} opacity={0.15 + usure * 0.8} />
        {n > 0 && <text className="f" x="510" y={haut - 12} style={{ fill: "#c2452d" }}>− {fr(n * MM, 1)} mm</text>}
        {Array.from({ length: Math.max(l.max, 1) }, (_, i) => <g key={i}><circle cx={84 + i * 34} cy="24" r="11" fill={i < n ? "#c9924e" : "none"} stroke="#c9924e" strokeWidth="2.5" strokeDasharray={l.max ? "none" : "4 4"} /></g>)}<text x={84 + Math.max(l.max, 1) * 34} y="30" className="g">{l.max ? "Ponçages faits" : "Aucun ponçage"}</text>
      </>}>
      <Choix legende="La lame" options={lames} valeur={a} choisir={setA} /><Curseur nom="Les années passent" valeur={ans} min={0} max={120} affiche={`${ans} ans`} changer={setAns} />
    </Banc>
  );
}
