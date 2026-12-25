"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Curseur, fr } from "@/components/Reglages";

/** Murs isolés de performance proche : ossature bois ≈ 25 cm, parpaing + doublage ≈ 33 cm. */
const BOIS = 0.25, PARPAING = 0.33;

export default function SurfaceBois() {
  const [l, setL] = useState(5), [w, setW] = useState(4);
  const ib = (l - BOIS) * (w - 2 * BOIS), ip = (l - PARPAING) * (w - 2 * PARPAING), gain = ib - ip;
  const k = Math.min(52, 300 / l, 250 / w), x0 = 340 - (w * k) / 2, y0 = 70, H = l * k, W = w * k, eb = BOIS * k, ep = PARPAING * k;
  const titre = `${fr(gain, 1)} m² de plus en bois`;
  const texte = `Pour ${fr(l * w, 0)} m² au sol, il reste environ ${fr(ib, 1)} m² à l’intérieur avec une ossature bois, contre ${fr(ip, 1)} m² en parpaing doublé. ${gain >= 1 ? "De quoi loger un placard ou un bureau d’appoint." : "L’écart est faible : le terrain et le style de la maison décideront."}`;
  const r = (v: number) => Math.round(v * 10) / 10;
  return (
    <Banc dit={`Extension de ${l} mètres sur ${w}. Bois : ${fr(ib, 1)} mètres carrés intérieurs, parpaing : ${fr(ip, 1)}.`} titre={titre} texte={texte} message={`Extension : environ ${l} m sur ${w} m au sol, soit ${fr(l * w, 0)} m². Comparaison bois et parpaing.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#e7eef1" />
        <rect x="80" y="30" width="520" height="34" fill="#33475c" /><text className="c b" x="340" y="53">Mur de la maison</text>
        <g className="va">
          <rect x={r(x0)} y={y0} width={r(W)} height={r(H)} fill="#d2a46a" />
          <rect x={r(x0 + eb)} y={y0} width={r(W - 2 * eb)} height={r(H - eb)} fill="#f3e2c4" />
          <rect x={r(x0 + ep)} y={y0} width={r(W - 2 * ep)} height={r(H - ep)} fill="#f8f9f8" />
          <path d={`M${r(x0 + ep)} ${y0}V${r(y0 + H - ep)}H${r(x0 + W - ep)}V${y0}`} fill="none" stroke="#c2452d" strokeWidth="2.5" strokeDasharray="7 5" />
        </g>
        <text className="c t" x="340" y={r(y0 + H / 2)}>{fr(ib, 1)} m²</text><text className="c g" x="340" y={r(y0 + H / 2 + 26)}>en bois</text>
        <path className="cote" d={`M${r(x0 - 22)} ${y0}V${r(y0 + H)}`} /><text className="f" x={r(x0 - 30)} y={r(y0 + H / 2)}>{l} m</text>
        <path className="cote" d={`M${r(x0)} ${r(y0 + H + 22)}H${r(x0 + W)}`} /><text className="c" x="340" y={r(y0 + H + 44)}>{w} m</text>
        <rect x="452" y="370" width="16" height="16" fill="#d2a46a" /><text x="476" y="383">Mur bois, 25 cm</text>
        <path d="M452 404h16" stroke="#c2452d" strokeWidth="2.5" strokeDasharray="5 3" /><text x="476" y="409">Parpaing doublé, 33 cm</text>
        <rect x="452" y="422" width="16" height="16" fill="#f3e2c4" stroke="#d2a46a" /><text x="476" y="435">Le gain du bois</text>
      </>}>
      <Curseur nom="Profondeur" valeur={l} min={3} max={8} pas={0.5} affiche={`${fr(l, 1)} m`} changer={setL} />
      <Curseur nom="Largeur" valeur={w} min={3} max={7} pas={0.5} affiche={`${fr(w, 1)} m`} changer={setW} />
    </Banc>
  );
}
