"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const sols = [{ id: "parquet", nom: "Parquet", max: 5 }, { id: "grand", nom: "Grand carrelage", max: 3 }, { id: "petit", nom: "Petit carrelage", max: 5 }, { id: "souple", nom: "Vinyle ou moquette", max: 3 }] as const;

export default function RegleDeuxMetres() {
  const [c, setC] = useState(14), [s, setS] = useState<(typeof sols)[number]["id"]>("parquet"), [m, setM] = useState(15);
  const q = sols.find((x) => x.id === s)!, bon = c <= q.max, chape = c > 30, moy = 3 + c * 0.45, sacs = Math.ceil((m * moy * 1.6) / 25), p = 12 + c * 2.5;
  const [titre, texte] = bon ? ["Rien à faire", `${c} mm sous la règle, c’est dans ce qu’accepte ${q.id === "souple" ? "ce sol" : `un ${q.nom.toLowerCase()}`}. Une sous-couche ou la colle suffira.`]
    : chape ? ["Plutôt une chape", "Au-delà de trois centimètres, le ragréage devient lourd, cher et fragile. Une chape fine ou un système sec fera mieux."]
    : [`${sacs} sacs de 25 kg`, `Environ ${fr(moy, 0)} mm en moyenne sur ${m} m². ${c <= 10 ? "On marche dessus le soir, on pose le sol dans un à trois jours." : "En une ou deux passes, puis trois à cinq jours avant de poser le sol."}`];
  const creux = `M40 250Q150 250 210 ${250 + p * 0.5}T340 ${250 + p}T470 ${250 + p * 0.5}T640 250`;
  return (
    <Banc dit={`Creux de ${c} mm sous une règle de deux mètres : ${titre}.`} titre={titre} texte={texte} message={`Ragréage : creux d’environ ${c} mm sous une règle de 2 m, ${m} m², futur sol : ${q.nom.toLowerCase()}.`}
      vue={<>
        <rect width="680" height="460" fill="#f6f3ec" /><path d={`M0 250H40${creux.slice(7)}H680V460H0Z`} fill="#a9b0b1" />{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={30 + (i * 97) % 640} cy={380 + (i * 41) % 70} r={2 + (i % 3)} fill="#8d9596" />)}
        {!bon && !chape && <path d={`M40 250H640V242H40Z`} fill="#6f8fae" opacity="0.9" style={{ animation: "paraitre 0.6s both" }} />}{!bon && <path d={`${creux}L40 250Z`} fill={chape ? "#c2452d" : "#6f8fae"} opacity={chape ? 0.35 : 0.9} key={chape ? "c" : "r"} style={{ animation: "paraitre 0.6s both" }} />}
        <rect x="60" y={bon || chape ? 224 : 216} width="560" height="26" fill="#e9c66f" stroke="#a9822e" strokeWidth="1.5" />{Array.from({ length: 41 }, (_, i) => <path key={i} d={`M${60 + i * 14} ${bon || chape ? 224 : 216}v${i % 5 ? 7 : 14}`} stroke="#7a5d1e" strokeWidth="1.4" />)}
        <path d="M280 186H400M280 186l9 -6M280 186l9 6M400 186l-9 -6M400 186l-9 6" className="fine" /><text className="c" x="340" y="172">Règle de 2 mètres</text>
        <path d={`M340 250V${250 + p}`} stroke={bon ? "#3f8f6b" : "#c2452d"} strokeWidth="3" /><rect x="352" y={Math.max(258, 244 + p / 2)} width="92" height="32" fill={bon ? "#3f8f6b" : "#c2452d"} /><text className="c b" x="398" y={Math.max(280, 266 + p / 2)}>{c} mm</text>
        {!bon && !chape && Array.from({ length: Math.min(sacs, 24) }, (_, i) => <g key={i} style={{ animation: `paraitre 0.25s ${i * 0.03}s both` }}><rect x={36 + (i % 12) * 51} y={24 + Math.floor(i / 12) * 48} width="43" height="40" rx="5" fill="#fff" stroke="#1c3f94" strokeWidth="1.8" /><path d={`M${43 + (i % 12) * 51} ${36 + Math.floor(i / 12) * 48}h29`} stroke="#6f8fae" strokeWidth="5" /></g>)}{sacs > 24 && !bon && !chape && <text x="650" y="140" className="f g">et {sacs - 24} de plus</text>}
      </>}>
      <Curseur nom="Creux sous la règle" valeur={c} min={1} max={50} affiche={`${c} mm`} changer={setC} /><Curseur nom="Surface" valeur={m} min={5} max={60} affiche={`${m} m²`} changer={setM} /><Choix legende="Le futur sol" options={sols} valeur={s} choisir={setS} />
    </Banc>
  );
}
