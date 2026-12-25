"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, fr } from "@/components/Reglages";

const systemes = [
  { id: "elec", nom: "Câble électrique", c: [["Isolant fin", 6, "#f1dfa0"], ["Câble et ragréage", 5, "#c9c2b5"]], pas: 22, sec: "Deux jours de séchage." },
  { id: "mince", nom: "Faible épaisseur", c: [["Plaque à tuyaux", 14, "#f1dfa0"], ["Chape fine", 12, "#c9c2b5"]], pas: 34, sec: "Une semaine de séchage." },
  { id: "sec", nom: "Système sec", c: [["Isolant rainuré", 30, "#f1dfa0"], ["Plaque de répartition", 20, "#e4dcc9"]], pas: 44, sec: "Aucun séchage, on marche dessus le lendemain." },
  { id: "chape", nom: "Chape classique", c: [["Isolant", 50, "#f1dfa0"], ["Chape et tuyaux", 60, "#c9c2b5"]], pas: 50, sec: "Trois à six semaines de séchage avant le revêtement." },
] as const;
const sols = [{ id: "carrelage", nom: "Carrelage", e: 14, c: "#8fa0ad" }, { id: "parquet", nom: "Parquet collé", e: 15, c: "#c89a5e" }, { id: "cire", nom: "Béton ciré", e: 3, c: "#9a978f" }] as const;

export default function EpaisseurSol() {
  const [a, setA] = useState<(typeof systemes)[number]["id"]>("mince"), [b, setB] = useState<(typeof sols)[number]["id"]>("carrelage");
  const s = systemes.find((x) => x.id === a)!, so = sols.find((x) => x.id === b)!, e = s.c.reduce((m, c) => m + c[1], 0) + so.e, k = 1.5, base = 376, haut = base - e * k;
  const cm = e / 10, [titre, texte] = [`${fr(cm, 1)} cm en plus`, `${cm < 2.5 ? "La porte passe, au pire avec un coup de rabot." : cm < 5.5 ? "Il faudra couper le bas des portes et prévoir une barre de seuil." : cm < 8 ? "Les portes sont à reprendre, et l’on regarde la première marche de l’escalier." : "À réserver à une pièce dont on refait toute la dalle. Sinon, il manque de la hauteur partout."} ${s.sec}`];
  let y = base; const couches = [...s.c, [so.nom, so.e, so.c] as const].map(([n, h, c]) => { y -= h * k; return { n, h: h * k, c, y }; });
  const tube = couches[1];
  return (
    <Banc dit={`${s.nom} sous ${so.nom} : ${fr(cm, 1)} cm.`} titre={titre} texte={texte} message={`Plancher chauffant : ${s.nom.toLowerCase()}, finition ${so.nom.toLowerCase()}, environ ${fr(cm, 1)} cm d’épaisseur.`}
      vue={<>
        <rect width="680" height={base} fill="#f8f5ee" /><rect y={base} width="680" height="84" fill="#bfc6c8" /><text x="20" y={base + 50} className="g">Votre sol actuel</text>
        <path d="M478 40H650V376H478Z" fill="#e9eef0" stroke="#1c3f94" strokeWidth="2" /><rect x="490" y="52" width="148" height={320} fill="#fff" stroke="#1c3f94" strokeWidth="2.5" /><rect x="510" y="76" width="108" height="110" fill="none" stroke="#c3cbce" strokeWidth="2" /><rect x="510" y="206" width="108" height="130" fill="none" stroke="#c3cbce" strokeWidth="2" /><circle cx="504" cy="212" r="5" fill="#c9924e" />
        <path className="va" d={`M490 ${Math.min(372, haut - 6)}H638V372H490Z`} fill="#c2452d" opacity="0.35" />
        {couches.map((c, i) => <g key={i}><rect className="va" x="0" y={c.y} width="680" height={c.h} fill={c.c} stroke="#fff" strokeWidth="1" opacity={i === 2 ? 1 : 0.97} /></g>)}
        {Array.from({ length: Math.ceil(460 / s.pas) }, (_, i) => <circle key={`${a}${i}`} cx={20 + i * s.pas} cy={a === "sec" ? couches[0].y + 12 : tube.y + tube.h - (a === "elec" ? 4 : a === "mince" ? 8 : 18)} r={a === "elec" ? 2.6 : a === "mince" ? 6 : 10} fill="#d9693c" stroke="#fff" strokeWidth="1.5" style={{ animation: `paraitre 0.3s ${i * 0.02}s both` }} />)}
        {[0, 1, 2, 3, 4].map((i) => <path key={i} className="va" style={{ transform: `translateY(${haut - 12}px)` }} d={`M${50 + i * 88} 0q-9 -13 0 -26t0 -26`} fill="none" stroke="#e6a06d" strokeWidth="4" strokeLinecap="round" opacity="0.7" />)}
        <path className="cote va" d={`M452 ${haut}V${base}`} style={{ stroke: "#c2452d", strokeWidth: 2.5, strokeDasharray: "none" }} /><text className="f va" x="440" y={haut - 76} style={{ fontSize: 24, fill: "#c2452d" }}>{fr(cm, 1)} cm</text>
      </>}>
      <Choix legende="Le système" options={systemes} valeur={a} choisir={setA} /><Choix legende="Le sol par-dessus" options={sols} valeur={b} choisir={setB} />
    </Banc>
  );
}
