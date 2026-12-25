"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases } from "@/components/Reglages";
import { hasard } from "@/components/outils/hasard";

const signes = [
  { id: "toit", nom: "Des tuiles déplacées ou de la mousse", rang: 1, quoi: "la toiture" },
  { id: "gouttiere", nom: "Une gouttière qui déborde", rang: 1, quoi: "les gouttières" },
  { id: "facade", nom: "Une façade sale ou fissurée", rang: 2, quoi: "la façade" },
  { id: "froid", nom: "Des murs froids en hiver", rang: 2, quoi: "l’isolation des murs" },
  { id: "balcon", nom: "Un balcon qui s’effrite", rang: 3, quoi: "le balcon" },
  { id: "allee", nom: "Une allée qui garde l’eau", rang: 4, quoi: "l’allée" },
] as const;
type Id = (typeof signes)[number]["id"];

export default function ParOuCommencer() {
  const [v, setV] = useState<Id[]>(["toit", "facade"]);
  const a = (id: Id) => v.includes(id), choisis = signes.filter((s) => a(s.id)), premier = choisis[0];
  const etapes: number[] = [...new Set<number>(choisis.map((s) => s.rang))], num = (r: number) => etapes.indexOf(r) + 1;
  const [titre, texte] = !premier ? ["Rien ne presse", "Une visite tous les deux ou trois ans suffit : un coup d’œil au toit, aux gouttières et aux fissures, avant qu’elles ne grandissent."]
    : premier.rang === 1 ? [`D’abord ${premier.quoi}`, choisis.length > 1 ? `Tant que l’eau entre par le haut, ce qui est en dessous s’abîme de nouveau. Ensuite : ${choisis.slice(1).map((s) => s.quoi).join(", ")}.` : "Une réparation de couverture tient souvent en une journée. Elle protège tout le reste."]
    : premier.rang === 2 ? [a("froid") ? "La façade, avec un manteau" : "D’abord la façade", a("froid") ? "Puisque la façade est à reprendre, c’est le moment d’isoler par l’extérieur : l’échafaudage sert deux fois." : "Un nettoyage ou un enduit selon son état. Les balcons et les appuis se reprennent sous le même échafaudage."]
    : premier.rang === 3 ? ["D’abord le balcon", "Un béton qui éclate cache des aciers qui rouillent. On le répare avant l’hiver, et avant qu’un morceau ne tombe."] : ["L’allée, par la fondation", "Une allée qui garde l’eau manque de pente ou de fondation. On reprend dessous avant de repaver."];
  const fiss = a("facade"), froid = a("froid");
  const badge = (x: number, y: number, r: number) => etapes.includes(r) && <g className="va" transform={`translate(${x} ${y})`}><circle r="17" fill="#1c3f94" /><text className="c b" y="6">{num(r)}</text></g>;
  return (
    <Banc dit={`Maison vue de face. ${choisis.length} signes cochés.`} titre={titre} texte={texte} message={`Rénovation extérieure. Ce que je vois : ${choisis.map((s) => s.nom.toLowerCase()).join(", ") || "rien de particulier"}.`}
      vue={<>
        <rect x="0" y="400" width="680" height="60" fill="#a9bf8f" /><rect x="0" y="0" width="680" height="400" fill="#e7eef1" />
        <path d="M310 400L270 460H410L370 400Z" fill="#b7ab98" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${306 - i * 10} ${412 + i * 13}H${374 + i * 10}`} className="fine" />)}
        {a("allee") && <ellipse cx="342" cy="438" rx="44" ry="8" fill="#6db2d8" opacity="0.8" />}
        <rect x="170" y="186" width="340" height="214" fill={froid ? "#dde7f0" : "#efe6d4"} className="va" />
        {froid && [0, 1, 2].map((i) => <path key={i} d={`M${200 + i * 110} ${250 + (i % 2) * 60}q10 -8 20 0t20 0`} fill="none" stroke="#c2452d" strokeWidth="3" strokeDasharray="6 4" style={{ animation: "courant 1.4s linear infinite" }} />)}
        {fiss && <><path d="M250 186l8 30l-6 20l10 34" className="ligne" stroke="#5b4a3a" /><path d="M470 400l-10 -40l6 -22l-8 -30" className="ligne" stroke="#5b4a3a" />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={214 + (i % 2) * 190 + hasard(i) * 20} y={292 + (i > 1 ? 90 : 0) - 70} width="4" height={20 + hasard(i + 9) * 26} fill="#6c6355" opacity="0.35" />)}</>}
        {[[210, 214], [400, 214], [210, 316]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width="70" height="64" fill="#9ec3d8" stroke="#fff" strokeWidth="5" /><path d={`M${x + 35} ${y}V${y + 64}`} stroke="#fff" strokeWidth="3" /></g>)}
        <rect x="310" y="304" width="60" height="96" fill="#1c3f94" /><circle cx="360" cy="354" r="3" fill="#fff" />
        <g><rect x="390" y="280" width="100" height="10" fill={a("balcon") ? "#a59c8c" : "#cfc8bb"} />{a("balcon") && <><path d="M450 290l6 8l8 -4l6 6l10 -10" fill="#e7eef1" /><rect x="452" y="292" width="20" height="3" fill="#b0452a" /></>}<path d="M392 280V250H488V280" fill="none" stroke="#1b1f24" strokeWidth="3" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${402 + i * 11} 252V280`} stroke="#1b1f24" strokeWidth="1.6" />)}</g>
        <path d="M150 186L340 64L530 186Z" fill="#9b5a3c" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${166 + i * 34} ${176 - i * 22}H${514 - i * 34}`} stroke="#7c4329" strokeWidth="2" />)}
        {a("toit") && <><path d="M268 118h26l-4 12h-26z" fill="#e7eef1" /><path d="M392 150h28l-4 14h-28z" fill="#e7eef1" /><ellipse cx="230" cy="164" rx="22" ry="6" fill="#6f8f45" /><ellipse cx="432" cy="128" rx="16" ry="5" fill="#6f8f45" /></>}
        <rect x="146" y="186" width="388" height="9" fill="#8c969e" /><rect x="514" y="194" width="9" height="206" fill="#8c969e" />
        {a("gouttiere") && [0, 1, 2, 3].map((i) => <circle key={i} cx={200 + i * 90} cy="200" r="3.5" fill="#6db2d8" style={{ animation: `goutte-tombe 0.9s ${i * 0.22}s ease-in infinite` }} />)}
        {badge(560, 122, 1)}{badge(560, 262, 2)}{badge(560, 300, 3)}{badge(450, 432, 4)}
        <text className="g" x="24" y="40">{choisis.length ? "Dans quel ordre" : "Tout va bien"}</text>
      </>}>
      <Cases legende="Ce que vous voyez" options={signes} valeurs={v} changer={setV} />
    </Banc>
  );
}
