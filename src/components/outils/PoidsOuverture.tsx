"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Curseur, fr } from "@/components/Reglages";

export default function PoidsOuverture() {
  const [l, setL] = useState(220), [n, setN] = useState(4);
  const w = l * 0.92, X = 340 - w / 2, charge = (l / 100) * n, hp = 12 + Math.min(34, charge * 1.7), y = 268, f = Math.max(2, Math.min(15, charge * 0.75)), nv = charge < 5 ? 0 : charge < 12 ? 1 : 2, h = Math.min(50, 220 / n);
  const [titre, texte] = [["Une ouverture courante", "La poutre reste discrète et se cache souvent dans le plafond. Les appuis reprennent la charge dans le mur d’origine."], ["Une vraie opération", "La poutre se voit, les appuis sont renforcés, et l’on étaye aussi l’étage du dessous. Rien d’exceptionnel, mais rien d’improvisé."], ["Un projet lourd", "À cette charge, il faut souvent des poteaux en acier, parfois jusqu’à la cave. Regardez si deux ouvertures plus petites ne feraient pas la même pièce."]][nv];
  return (
    <Banc dit={`Ouverture de ${fr(l / 100)} m sous ${n} étages : ${titre}.`} titre={titre} texte={texte} message={`Ouverture de mur porteur : environ ${fr(l / 100)} m de large, ${n} étage${n > 1 ? "s" : ""} au-dessus.`}
      vue={<>
        <rect y="430" width="680" height="30" fill="#b98f5a" />
        {Array.from({ length: n }, (_, i) => <g key={i} style={{ animation: "tombe-couche 0.4s both" }}><rect x="90" y={y - (i + 1) * h} width="500" height={h - 3} fill="#e9e2d2" stroke="#1c3f94" strokeWidth="1.6" />{h > 20 && [0, 1, 2, 3, 4].map((j) => <rect key={j} x={130 + j * 92} y={y - (i + 1) * h + h * 0.22} width="30" height={h * 0.5} fill="#cfe3ee" stroke="#8fa0ab" />)}</g>)}
        <rect x="90" y={y} width="500" height="162" fill="#cbbfa8" /><g opacity="0.5">{Array.from({ length: 7 }, (_, r) => <path key={r} d={`M90 ${y + r * 23}H590${Array.from({ length: 8 }, (_, j) => `M${126 + j * 58 + (r % 2) * 28} ${y + r * 23}v23`).join("")}`} stroke="#a08f6f" strokeWidth="1.5" fill="none" />)}</g>
        <rect className="va" x={X} y={y + hp} width={w} height={162 - hp} fill="#eef1f2" /><rect className="va" x={X} y={y + hp} width={w} height={162 - hp} fill="#ffe7bd" opacity="0.5" />
        <g className="va"><rect className="va" x={X - 26} y={y} width={w + 52} height={hp} fill="#4c5c68" /><rect className="va" x={X - 26} y={y} width={w + 52} height="5" fill="#2d3a44" /><rect className="va" x={X - 26} y={y + hp - 5} width={w + 52} height="5" fill="#2d3a44" /></g>
        {[-1, 1].map((s) => { const x = s < 0 ? X - 14 : X + w + 14; return <g key={s}><path className="va" d={`M${x} ${y + hp + 8}V404`} stroke="#c2452d" strokeWidth={f} /><path className="va" d={`M${x - 8 - f * 0.6} 400h${16 + f * 1.2}l${-8 - f * 0.6} 18z`} fill="#c2452d" /></g>; })}
        {[0.12, 0.31, 0.5, 0.69, 0.88].map((k) => <path key={k} className="va" d={`M${X + w * k} ${y - 34}v22m-7 -8l7 10l7 -10`} fill="none" stroke="#c2452d" strokeWidth={Math.max(2, f * 0.45)} />)}
        <path className="cote va" d={`M${X} 416H${X + w}`} /><text className="c" x="340" y="406">{fr(l / 100)} m</text>
      </>}>
      <Curseur nom="Largeur de l’ouverture" valeur={l} min={80} max={450} pas={10} affiche={`${fr(l / 100)} m`} changer={setL} /><Curseur nom="Étages au-dessus" valeur={n} min={1} max={7} affiche={`${n}`} changer={setN} />
    </Banc>
  );
}
