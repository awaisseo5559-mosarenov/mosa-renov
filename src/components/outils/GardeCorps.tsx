"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases, Curseur } from "@/components/Reglages";

const extras = [{ id: "barres", nom: "Des barres horizontales en bas" }] as const;

export default function GardeCorps() {
  const [h, setH] = useState(90), [ec, setEc] = useState(14), [x, setX] = useState<"barres"[]>([]);
  const k = 2.8, sol = 420, top = sol - h * k, bas = h < 100, large = ec > 11, grimpe = x.includes("barres");
  const pbs = [bas && "trop bas", large && "trop écarté", grimpe && "escaladable"].filter(Boolean) as string[];
  const titre = pbs.length ? `Dangereux : ${pbs.join(", ")}` : "Il protège un enfant";
  const texte = pbs.length ? [bas && `Un enfant qui se penche bascule au-dessus d’une lisse à ${h} cm. Il faut au moins un mètre.`, large && `Avec ${ec} cm entre les barreaux, la tête d’un petit enfant passe. Au-delà de 11 cm, il faut resserrer.`, grimpe && "Des barres horizontales font une échelle : l’enfant pose le pied et monte."].filter(Boolean).join(" ") : "Au moins un mètre de haut, moins de 11 cm entre les barreaux, rien pour poser le pied. On garde l’ancien fer forgé en le complétant si besoin.";
  const n = Math.floor(420 / (ec * k)), enf = sol - 95 * k, pench = bas ? 24 : 0;
  return (
    <Banc dit={`Garde-corps de ${h} cm, barreaux espacés de ${ec} cm. ${titre}.`} titre={titre} texte={texte} message={`Balcon : garde-corps d’environ ${h} cm, barreaux espacés d’environ ${ec} cm${grimpe ? ", barres horizontales" : ""}.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#e7eef1" /><rect x="40" y={sol} width="600" height="24" fill="#b9b2a5" /><rect x="40" y={sol + 24} width="600" height="16" fill="#9a9387" />
        <rect className="va" x="80" y={top} width="430" height="8" fill="#1b1f24" />
        {Array.from({ length: n + 1 }, (_, i) => <rect key={`${ec}${i}`} x={86 + i * ec * k} y={top} width="4" height={sol - top} fill="#1b1f24" className="va" />)}
        {grimpe && [60, 130].map((y) => <rect key={y} x="80" y={sol - y} width="430" height="6" fill="#1b1f24" />)}
        <circle cx={88 + ec * k * 1.5 + 2} cy={sol - 60 * k} r={(11 * k) / 2} fill={large ? "#c2452d" : "#3f8f6b"} opacity="0.85" className="va" /><text className="c" x={88 + ec * k * 1.5 + 2} y={sol - 60 * k - 26}>Tête</text>
        <path className="cote" d={`M60 ${sol}V${top}`} /><text className="f" x="54" y={(sol + top) / 2}>{h}</text><text className="f g" x="54" y={(sol + top) / 2 + 20}>cm</text>
        <path d={`M40 ${sol - 100 * k}H640`} stroke="#3f8f6b" strokeWidth="2" strokeDasharray="8 6" /><text className="f" x="640" y={sol - 100 * k - 8} style={{ fill: "#3f8f6b" }}>1 m</text>
        <g className="va" style={{ transform: `rotate(${-pench}deg)`, transformOrigin: `560px ${sol}px` }}>
          <g><circle cx="560" cy={enf + 16} r="16" fill="#c9924e" /><path d={`M546 ${enf + 34}h28l6 ${70}h-40z`} fill="#c2452d" /><path d={`M550 ${enf + 104}V${sol}M570 ${enf + 104}V${grimpe ? sol - 60 : sol}`} stroke="#33475c" strokeWidth="10" strokeLinecap="round" /><path d={`M548 ${enf + 44}L${bas ? 520 : 530} ${enf + 80}`} stroke="#c9924e" strokeWidth="8" strokeLinecap="round" /></g>
        </g>
        <text className="f g" x="660" y="40">Un enfant de 3 ou 4 ans</text>
      </>}>
      <Curseur nom="Hauteur du garde-corps" valeur={h} min={70} max={120} affiche={`${h} cm`} changer={setH} />
      <Curseur nom="Écart entre barreaux" valeur={ec} min={6} max={20} affiche={`${ec} cm`} changer={setEc} />
      <Cases legende="Le dessin" options={extras} valeurs={x} changer={setX} />
    </Banc>
  );
}
