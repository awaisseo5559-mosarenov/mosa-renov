"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix } from "@/components/Reglages";

const supports = [
  { id: "chape", nom: "Chape ou dalle", c: "#b7bcbd", prep: [["Primaire", "#e8d6a5"]], ok: 2, t: "Le meilleur cas. Sèche, dure, poncée, et l’on peut commencer." },
  { id: "carrelage", nom: "Carrelage", c: "#dbe2e4", prep: [["Joints remplis", "#c8c3b6"], ["Trame collée", "#e9e4d5"], ["Primaire", "#e8d6a5"]], ok: 2, t: "Très bien, si aucun carreau ne bouge. La trame empêche les joints de réapparaître." },
  { id: "placo", nom: "Placo", c: "#eef0ef", prep: [["Joints et bandes", "#d9d5c9"], ["Primaire", "#e8d6a5"]], ok: 2, t: "Parfait sur un mur. Les plaques doivent être bien vissées, sur une ossature serrée." },
  { id: "bois", nom: "Plancher en bois", c: "#cfa36c", prep: [["Plaque rigide", "#d9c7a5"], ["Trame collée", "#e9e4d5"], ["Primaire", "#e8d6a5"]], ok: 0, t: "Le bois bouge avec les saisons, l’enduit non. Une plaque rigide limite le risque sans le supprimer." },
] as const;
const lieux = [{ id: "sol", nom: "Sol" }, { id: "mur", nom: "Mur" }, { id: "douche", nom: "Douche" }, { id: "plan", nom: "Plan de travail" }] as const;

export default function SupportBeton() {
  const [s, setS] = useState<(typeof supports)[number]["id"]>("carrelage"), [l, setL] = useState<(typeof lieux)[number]["id"]>("sol");
  const q = supports.find((x) => x.id === s)!, non = (s === "placo" && (l === "sol" || l === "plan")) || (s === "bois" && l === "douche"), prudent = !non && s === "bois" && l !== "mur";
  const couches: [string, string][] = [[q.nom, q.c], ...q.prep.map(([n, c]) => [n, c] as [string, string]), ...(l === "douche" ? [["Étanchéité", "#5f9cc7"] as [string, string]] : []), ["Béton ciré, couche 1", "#a7a49b"], ["Béton ciré, couche 2", "#b7b4ab"], ["Vernis", "#dfe9ee"]];
  const n = couches.length, pas = Math.min(58, 330 / n);
  return (
    <Banc dit={`Béton ciré sur ${q.nom.toLowerCase()}, ${l} : ${non ? "non" : prudent ? "avec prudence" : "oui"}.`} titre={non ? "Nous déconseillons" : prudent ? "Avec prudence" : "C’est possible"} texte={non ? (s === "bois" ? "Un plancher qui bouge et de l’eau tous les jours : la fissure mène droit chez le voisin. Un receveur posé est plus sûr." : "Une plaque de plâtre ne se marche pas dessus et ne porte rien. Il faut d’abord un vrai support.") : <>{q.t} {l === "douche" ? "L’étanchéité passe sous l’enduit, comme pour un carrelage." : l === "plan" ? "Choisissez un vernis adapté au contact des aliments." : ""}</>}
      message={`Béton ciré : ${lieux.find((x) => x.id === l)!.nom.toLowerCase()}, support actuel ${q.nom.toLowerCase()}.`}
      vue={<g key={`${s}${l}`} opacity={non ? 0.45 : 1}>{couches.map(([t, c], i) => { const y = 372 - i * pas, ep = i === 0 ? 30 : 8; return (
        <g key={i} style={{ animation: `tombe-couche 0.5s ${i * 0.11}s cubic-bezier(0.2, 0.8, 0.3, 1) both` }}>
          <path d={`M40 ${y}L200 ${y - 62}L420 ${y}L260 ${y + 62}Z`} fill={c} stroke="#fff" strokeWidth="1.5" /><path d={`M40 ${y}L260 ${y + 62}V${y + 62 + ep}L40 ${y + ep}Z`} fill={c} style={{ filter: "brightness(0.82)" }} /><path d={`M420 ${y}L260 ${y + 62}V${y + 62 + ep}L420 ${y + ep}Z`} fill={c} style={{ filter: "brightness(0.7)" }} />
          {i === 0 && s === "carrelage" && <path d={`M95 ${y + 15.5}L255 ${y - 46.5}M150 ${y + 31}L310 ${y - 31}M205 ${y + 46.5}L365 ${y - 15.5}M80 ${y - 15.5}L300 ${y + 46.5}M120 ${y - 31}L340 ${y + 31}M160 ${y - 46.5}L380 ${y + 15.5}`} stroke="#9fb0b8" strokeWidth="2" />}
          {i === 0 && s === "bois" && <path d={`M84 ${y + 12}L244 ${y - 50}M128 ${y + 25}L288 ${y - 37}M172 ${y + 37}L332 ${y - 25}M216 ${y + 50}L376 ${y - 12}`} stroke="#95703f" strokeWidth="2" />}
          <path d={`M424 ${y}H452`} className="fine" /><text x="460" y={y + 6}>{t}</text>
        </g>); })}</g>}>
      <Choix legende="Aujourd’hui, vous avez" options={supports} valeur={s} choisir={setS} /><Choix legende="Pour un" options={lieux} valeur={l} choisir={setL} />
    </Banc>
  );
}
