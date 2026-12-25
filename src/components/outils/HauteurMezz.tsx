"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const usages = [{ id: "lit", nom: "Dormir" }, { id: "debout", nom: "Un bureau, debout" }] as const;

export default function HauteurMezz() {
  const [h, setH] = useState(390), [u, setU] = useState<"lit" | "debout">("lit");
  const pl = 20, bas = u === "lit" ? Math.min(Math.max(190, h - pl - 115), 225) : (h - pl) / 2, haut = h - pl - bas, k = 400 / 600, sol = 438, yt = sol - h * k, yp = sol - bas * k - pl * k;
  const ok = u === "lit" ? haut >= 95 && bas >= 190 : haut >= 200, tres = u === "debout" ? haut >= 220 : haut >= 130 && bas >= 220;
  const [titre, texte] = ok ? [tres ? "La pièce s’y prête très bien" : "C’est possible", `${fr(bas / 100, 2)} m dessous, ${fr(haut / 100, 2)} m au-dessus. ${u === "lit" ? (haut < 110 ? "On s’assoit dans le lit en baissant la tête. Un matelas fin aide." : "On s’assoit dans le lit sans se cogner, et l’on vit normalement dessous.") : "On marche des deux côtés. Cette surface compte comme un vrai étage."}`]
    : u === "debout" ? ["Trop bas pour tenir debout", `Il resterait ${fr(haut / 100, 2)} m de chaque côté. Essayez « Dormir », ou gardez le bureau en bas.`] : ["Pas assez haut", `Il resterait ${fr(Math.max(0, haut) / 100, 2)} m au-dessus du plancher. Un lit escamotable ou une estrade avec des tiroirs fera mieux.`];
  const corps = (x: number, y: number, t: number, c: string) => <g className="va" style={{ transform: `translate(${x}px, ${y}px)` }} fill={c}><circle cy={-t + 10} r="9" /><path d={`M-14 ${-t + 25}Q0 ${-t + 17} 14 ${-t + 25}L10 ${-t * 0.45}H7L6 0H1L0 ${-t * 0.4}L-1 0H-6L-7 ${-t * 0.45}H-10Z`} /></g>;
  return (
    <Banc dit={`Pièce de ${fr(h / 100, 2)} m : ${fr(bas / 100, 2)} m dessous, ${fr(haut / 100, 2)} m dessus.`} titre={titre} texte={texte} message={`Mezzanine : hauteur totale ${fr(h / 100, 2)} m, usage « ${usages.find((x) => x.id === u)!.nom.toLowerCase()} ».`}
      vue={<>
        <rect className="va" x="60" y={yt} width="560" height={h * k} fill="#f8f5ee" /><rect className="va" x="40" y={yt - 14} width="600" height="14" fill="#a9b0b1" /><rect x="40" y={sol} width="600" height="22" fill="#b98f5a" /><path className="va" d={`M60 ${yt}V${sol}M620 ${yt}V${sol}`} stroke="#1c3f94" strokeWidth="5" />
        <rect className="va" x="500" y={yt + 26} width="86" height={Math.max(60, h * k - 120)} fill="#dcebf4" stroke="#fff" strokeWidth="7" />
        <g opacity={ok ? 1 : 0.45}><rect className="va" x="62" y={yp} width="336" height={pl * k} fill="#c9924e" /><path className="va" d={`M392 ${yp + pl * k}V${sol}`} stroke="#8d6738" strokeWidth="7" /><path className="va" d={`M392 ${yp}V${yp - 60}H300`} fill="none" stroke="#1c3f94" strokeWidth="3" />{[320, 344, 368].map((x) => <path key={x} className="va" d={`M${x} ${yp}V${yp - 60}`} stroke="#1c3f94" strokeWidth="1.6" />)}
          {Array.from({ length: 9 }, (_, i) => <path key={i} className="va" d={`M${402 + i * 11} ${yp + 6 + ((sol - yp) / 9) * i}h24`} stroke="#8d6738" strokeWidth="5" />)}</g>
        {u === "lit" ? <g className="va" style={{ transform: `translateY(${yp}px)` }}><rect x="80" y="-14" width="134" height="14" fill="#fff" stroke="#8fa0ab" /><path d="M112 -14V-46Q126 -60 138 -44L142 -20H196V-14Z" fill={ok ? "#1c3f94" : "#c2452d"} /><circle cx="125" cy="-64" r="9" fill={ok ? "#1c3f94" : "#c2452d"} /></g> : corps(150, yp, 175 * k, ok ? "#1c3f94" : "#c2452d")}
        {corps(230, sol, 175 * k, bas >= 190 ? "#1c3f94" : "#c2452d")}
        <text className="va" x="230" y="0" style={{ transform: `translateY(${yp - Math.max(10, (haut * k) / 2) + 5}px)` }}>{fr(Math.max(0, haut) / 100, 2)} m</text><text className="va" x="276" y="0" style={{ transform: `translateY(${sol - (bas * k) / 2}px)` }}>{fr(bas / 100, 2)} m</text>
      </>}>
      <Curseur nom="Hauteur totale" valeur={h} min={280} max={580} pas={5} affiche={`${fr(h / 100, 2)} m`} changer={setH} /><Choix legende="En haut, je veux" options={usages} valeur={u} choisir={setU} />
    </Banc>
  );
}
