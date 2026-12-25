"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix } from "@/components/Reglages";

const lieux = [{ id: "angle", nom: "Un angle du plafond", x: 118, y: 70, r: 62 }, { id: "fenetre", nom: "Sous la fenêtre", x: 340, y: 306, r: 56 }, { id: "bas", nom: "Le bas du mur", x: 560, y: 392, r: 90 }, { id: "rond", nom: "Une auréole ronde", x: 500, y: 46, r: 54 }] as const;
const quand = [{ id: "froid", nom: "L’hiver" }, { id: "pluie", nom: "Après la pluie" }, { id: "tjrs", nom: "Tout le temps" }] as const;
const niveaux = [{ id: "rdc", nom: "Rez-de-chaussée ou cave" }, { id: "haut", nom: "En étage" }] as const;
const causes = {
  cond: { nom: "Condensation", t: "L’air chaud et humide se pose sur la partie la plus froide du mur. Commencez par la ventilation, puis isolez cette paroi." },
  inf: { nom: "Infiltration", t: "L’eau vient de dehors : joint de fenêtre, fissure, gouttière ou balcon. On répare dehors avant de toucher au dedans." },
  fuite: { nom: "Fuite", t: "Un tuyau, un joint de douche ou le voisin du dessus. Relevez le compteur ce soir et demain matin." },
  rem: { nom: "Remontée du sol", t: "L’eau grimpe dans le mur comme dans un sucre, avec des traces blanches à un mètre de haut. Drainage ou injection, puis un enduit à la chaux." },
} as const;

export default function CauseTache() {
  const [l, setL] = useState<(typeof lieux)[number]["id"]>("angle"), [q, setQ] = useState<(typeof quand)[number]["id"]>("froid"), [n, setN] = useState<"rdc" | "haut">("haut");
  const s = { cond: (l === "angle" ? 4 : l === "fenetre" ? 2 : l === "bas" ? 1 : 0) + (q === "froid" ? 4 : q === "tjrs" ? 1 : 0), inf: (l === "fenetre" ? 4 : l === "angle" ? 2 : l === "rond" ? 2 : 1) + (q === "pluie" ? 5 : 0), fuite: (l === "rond" ? 5 : l === "bas" ? 2 : 1) + (q === "tjrs" ? 4 : 0), rem: n === "haut" ? 0 : (l === "bas" ? 6 : 0) + (l === "bas" && q !== "pluie" ? 2 : 0) };
  const ordre = (Object.keys(s) as (keyof typeof s)[]).sort((a, b) => s[b] - s[a]), c = causes[ordre[0]], total = Object.values(s).reduce((a, b) => a + b, 0), p = lieux.find((x) => x.id === l)!;
  return (
    <Banc dit={`${p.nom} : ${c.nom.toLowerCase()} probable.`} titre={c.nom} texte={<>{c.t} Deuxième piste : {causes[ordre[1]].nom.toLowerCase()}.</>} message={`Humidité : ${p.nom.toLowerCase()}, pire ${quand.find((x) => x.id === q)!.nom.toLowerCase()}, ${niveaux.find((x) => x.id === n)!.nom.toLowerCase()}. Cause probable : ${c.nom.toLowerCase()}.`}
      vue={<>
        <defs><radialGradient id="tache"><stop stopColor="#7d6a4c" stopOpacity="0.75" /><stop offset="0.7" stopColor="#9c875f" stopOpacity="0.5" /><stop offset="0.86" stopColor="#7d6a4c" stopOpacity="0.6" /><stop offset="1" stopColor="#7d6a4c" stopOpacity="0" /></radialGradient><clipPath id="mur4"><rect x="60" y="20" width="560" height="390" /></clipPath></defs>
        <rect width="680" height="460" fill={q === "pluie" ? "#b8c6cf" : q === "froid" ? "#dbe7f0" : "#e9eef0"} style={{ transition: "fill 0.4s" }} /><rect x="46" y="6" width="588" height="418" fill="#cbbfa8" /><rect x="60" y="20" width="560" height="390" fill="#f6f0e4" /><rect x="46" y="410" width="588" height="14" fill="#b98f5a" />{n === "rdc" && <><rect y="424" width="680" height="36" fill="#8d7a5c" /><path d="M0 396H46V460H0ZM634 396H680V460H634Z" fill="#8d7a5c" /></>}{n === "haut" && <rect x="46" y="424" width="588" height="36" fill="#eee8db" />}
        <rect x="266" y="92" width="148" height="156" fill="#dcebf4" stroke="#fff" strokeWidth="9" /><path d="M340 92V248" stroke="#fff" strokeWidth="6" /><path d="M96 396V344Q96 330 110 330H206Q220 330 220 344V396Z" fill="#8fa399" /><path d="M82 408V364H106V384H210V364H234V408Z" fill="#748a7f" />
        {q === "pluie" && Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${i < 8 ? 8 + (i % 4) * 11 : 642 + (i % 4) * 10} ${20 + (i * 53) % 340}l-5 20`} stroke="#4f7fa5" strokeWidth="2.5" />)}
        <g clipPath="url(#mur4)"><g key={l} style={{ animation: "paraitre 0.6s both" }}>{[[0, 0, 1], [-0.5, 0.25, 0.7], [0.55, 0.15, 0.75], [0.1, -0.45, 0.6]].map(([a, b, r], i) => <ellipse key={i} cx={p.x + a * p.r} cy={p.y + b * p.r} rx={p.r * r * (l === "bas" ? 1.2 : 1)} ry={p.r * r * (l === "bas" ? 0.8 : 1)} fill="url(#tache)" />)}</g></g>
        {lieux.map((x) => <g key={x.id} onClick={() => setL(x.id)} style={{ cursor: "pointer" }}><circle cx={x.x} cy={x.y} r={x.r * 0.9} fill="transparent" /><circle cx={x.x} cy={x.y} r={x.id === l ? 0 : 12} fill="#fff" stroke="#1c3f94" strokeWidth="3" /><path d={x.id === l ? "" : `M${x.x - 5} ${x.y}h10M${x.x} ${x.y - 5}v10`} stroke="#1c3f94" strokeWidth="2.5" /></g>)}
        {ordre.map((k, i) => <g key={k} className="va" style={{ transform: `translate(${64 + i * 140}px, 446px)` }}><rect y="0" width="126" height="7" fill="#fff" opacity="0.65" /><rect className="va" width={(126 * s[k]) / total} height="7" fill={i ? "#1c3f94" : "#c2452d"} /><text y="-5" style={{ fontSize: 13, fill: n === "rdc" ? "#fff" : "#0f1b2d" }}>{causes[k].nom}</text></g>)}
      </>}>
      <Choix legende="La tache, c’est" options={lieux} valeur={l} choisir={setL} /><Choix legende="C’est pire" options={quand} valeur={q} choisir={setQ} /><Choix legende="Le logement" options={niveaux} valeur={n} choisir={setN} />
    </Banc>
  );
}
