"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const isolants = [{ id: "pse", nom: "Polystyrène gris", l: 0.032, c: "#c8cbcf" }, { id: "roche", nom: "Laine de roche", l: 0.036, c: "#d9c27c" }, { id: "bois", nom: "Fibre de bois", l: 0.042, c: "#c49a63" }] as const;

export default function EpaisseurIte() {
  const [i, setI] = useState<(typeof isolants)[number]["id"]>("pse"), [e, setE] = useState(14);
  const g = isolants.find((x) => x.id === i)!, R = e / 100 / g.l, deb = e + 2, k = 6, x0 = 250, ok = R >= 3.7;
  const pour37 = Math.ceil(3.7 * g.l * 100);
  const titre = `R = ${fr(R, 1)}`;
  const texte = (ok ? "Assez pour les aides, qui demandent en général au moins 3,7." : `Pour atteindre 3,7, demandé en général par les aides, il faut ${pour37} cm de ${g.nom.toLowerCase()}.`) + ` Le mur avance d’environ ${deb} cm${deb > 35 ? " : plus que les 35 cm permis au-dessus du voisin." : deb > 30 ? " : au-delà des 30 cm que le plan local d’urbanisme peut accorder." : "."}`;
  const fuite = Math.max(0.15, 1 - R / 6);
  return (
    <Banc dit={`${e} cm de ${g.nom.toLowerCase()}, résistance ${fr(R, 1)}, débord ${deb} cm.`} titre={titre} texte={texte} message={`Isolation par l’extérieur, ${g.nom.toLowerCase()} de ${e} cm envisagé.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#fbf4e6" /><rect x={x0 + 60} y="0" width="370" height="460" fill="#dfe8ee" />
        <text className="g" x="30" y="40">Dedans, 19 °C</text><text className="f g" x="660" y="40">Dehors, 0 °C</text>
        <rect x={x0} y="60" width="60" height="370" fill="#a7a59f" />{[0, 1, 2, 3, 4, 5].map((j) => <path key={j} d={`M${x0} ${120 + j * 60}h60`} stroke="#8c8a84" strokeWidth="3" />)}
        <rect x={x0 + 60} y="60" width={e * k} height="370" fill={g.c} className="va" />
        {i === "roche" && Array.from({ length: 24 }, (_, j) => <path key={j} d={`M${x0 + 62} ${70 + j * 15}q${(e * k) / 4} -6 ${(e * k) / 2} 0t${(e * k) / 2 - 4} 0`} fill="none" stroke="#b89f52" strokeWidth="1.2" className="va" />)}
        {i === "bois" && Array.from({ length: 30 }, (_, j) => <path key={j} d={`M${x0 + 62} ${66 + j * 12.4}h${e * k - 4}`} stroke="#a77d48" strokeWidth="1" className="va" />)}
        <rect x={x0 + 60 + e * k} y="60" width={2 * k} height="370" fill="#f3efe6" stroke="#cfc8ba" className="va" />
        {[0, 1, 2].map((j) => <path key={j} d={`M${x0 - 120} ${150 + j * 100}q14 -10 28 0t28 0t28 0t28 0t28 0t28 0t28 0`} fill="none" stroke="#c2452d" strokeWidth={2 + fuite * 6} opacity={0.3 + fuite * 0.6} strokeDasharray="8 5" className="va" style={{ animation: `courant ${1.2 + (1 - fuite) * 3}s linear infinite`, clipPath: `inset(0 ${Math.max(0, 196 - 60 - e * k * fuite) / 2}px 0 0)` }} />)}
        {[[30, "#3f8f6b", "30 cm : dérogation"], [35, "#c2452d", "35 cm : voisin"]].map(([d, c, t]) => <g key={d as number}><path d={`M${x0 + 60 + (d as number) * k} 60V440`} stroke={c as string} strokeWidth="2" strokeDasharray="6 5" /><text x={x0 + 70 + 35 * k} y={d === 30 ? 86 : 112} style={{ fill: c as string, fontSize: 15 }}>{t as string}</text></g>)}
        <path className="cote va" d={`M${x0 + 60} 446H${x0 + 60 + deb * k}`} /><text className="c" x={x0 + 60 + (deb * k) / 2} y="440">{deb} cm</text>
      </>}>
      <Choix legende="L’isolant" options={isolants} valeur={i} choisir={setI} />
      <Curseur nom="Épaisseur d’isolant" valeur={e} min={8} max={30} affiche={`${e} cm`} changer={setE} />
    </Banc>
  );
}
