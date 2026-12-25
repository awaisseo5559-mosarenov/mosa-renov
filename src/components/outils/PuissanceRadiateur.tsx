"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const murs = [{ id: "ancien", nom: "Immeuble ancien", u: 1.9, c: "#c9b79b" }, { id: "moyen", nom: "Années 80", u: 0.8, c: "#d8d2c4" }, { id: "isole", nom: "Bien isolé", u: 0.25, c: "#e7d9a8" }] as const;
const vitres = [{ id: "simple", nom: "Simple vitrage", u: 5 }, { id: "double", nom: "Double vitrage", u: 1.4 }] as const;

/** Déperditions : murs, vitres, air renouvelé, et forfait pour sol et plafond. Écart de 24 degrés. */
export default function PuissanceRadiateur() {
  const [s, setS] = useState(20), [m, setM] = useState<(typeof murs)[number]["id"]>("ancien"), [v, setV] = useState<(typeof vitres)[number]["id"]>("simple");
  const mu = murs.find((x) => x.id === m)!, vi = vitres.find((x) => x.id === v)!, cote = Math.sqrt(s), hp = 2.6, vit = s * 0.16, mur = cote * hp * 1.5 - vit;
  const parts = [{ n: "Murs", w: mur * mu.u * 24, c: "#1c3f94" }, { n: "Vitres", w: vit * vi.u * 24, c: "#4f8fc0" }, { n: "Air", w: s * hp * 0.34 * 0.6 * 24, c: "#9cb7c9" }, { n: "Sol et plafond", w: s * (m === "isole" ? 2 : m === "moyen" ? 8 : 14), c: "#c9924e" }];
  const W = Math.round(parts.reduce((a, p) => a + p.w, 0) / 50) * 50, col = Math.max(4, Math.min(22, Math.round(W / 110))), w = 15, rx = 352 - (col * w) / 2, gr = parts[0].w > parts[1].w ? parts[0] : parts[1];
  return (
    <Banc dit={`Pièce de ${s} m², ${W} watts nécessaires.`} titre={`${fr(W, 0)} watts`} texte={<>{W > 2200 ? "Mieux vaut deux radiateurs, un sous chaque fenêtre." : W < 900 ? "Un petit radiateur suffit, ou même la chaleur qui traverse les murs voisins." : "Un radiateur sous la fenêtre fait l’affaire."} Ici, la plus grande perte passe par {gr.n === "Murs" ? "les murs" : "les vitres"} : c’est là qu’un euro de travaux chauffe le mieux.</>}
      message={`Chauffage : pièce de ${s} m², ${mu.nom.toLowerCase()}, ${vi.nom.toLowerCase()}, environ ${W} W.`}
      vue={<>
        <rect width="680" height="340" fill="#f8f5ee" /><rect className="va" width={m === "isole" ? 64 : 44} height="340" fill={mu.c} /><rect className="va" x={m === "isole" ? 616 : 636} width="64" height="340" fill={mu.c} /><path d="M0 340H680" stroke="#b98f5b" strokeWidth="14" />
        <rect x="232" y="34" width="240" height="150" fill="#dcebf5" stroke="#fff" strokeWidth="10" /><path d="M352 34V184" stroke="#fff" strokeWidth="8" />{v === "double" && <rect x="246" y="48" width="212" height="122" fill="none" stroke="#9cc3dd" strokeWidth="3" />}<rect x="227" y="29" width="250" height="160" fill="none" stroke="#1c3f94" strokeWidth="1.5" />
        {Array.from({ length: col }, (_, i) => <g key={`${i}-${col}`}><rect x={rx + i * w} y="216" width={w - 3} height="104" rx="6" fill="#fff" stroke="#d9693c" strokeWidth="2" style={{ animation: `paraitre 0.3s ${i * 0.015}s both` }} /></g>)}<path d={`M${rx} 232H${rx + col * w}M${rx} 306H${rx + col * w}`} stroke="#d9693c" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${rx + 14 + (i * (col * w - 28)) / 3} 206q-7 -9 0 -18t0 -18`} fill="none" stroke="#e6a06d" strokeWidth="3" strokeLinecap="round" opacity="0.7" style={{ animation: `monte-chaud 2.2s ${i * 0.4}s ease-in-out infinite` }} />)}
        <text x="20" y="378" className="g">Par où part la chaleur</text>
        {(() => { let x = 20; return parts.map((p) => { const l = (p.w / Math.max(1, parts.reduce((a, q) => a + q.w, 0))) * 640, g = <g key={p.n}><rect className="va" x={x} y="390" width={Math.max(1, l - 2)} height="34" fill={p.c} />{l > p.n.length * 8.4 + 6 && <text className={p.c === "#9cb7c9" ? "" : "b"} x={x + 8} y="412" style={{ fontSize: 14 }}>{p.n}</text>}</g>; x += l; return g; }); })()}
      </>}>
      <Curseur nom="Surface de la pièce" valeur={s} min={8} max={45} affiche={`${s} m²`} changer={setS} />
      <Choix legende="Les murs" options={murs} valeur={m} choisir={setM} /><Choix legende="Les fenêtres" options={vitres} valeur={v} choisir={setV} />
    </Banc>
  );
}
