"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix } from "@/components/Reglages";

const murs = [{ id: "ancien", nom: "Plâtre et brique" }, { id: "beton", nom: "Béton" }, { id: "placo", nom: "Placo" }] as const;
const voies = [{ id: "plinthe", nom: "Plinthe" }, { id: "saignee", nom: "Saignée" }, { id: "plafond", nom: "Faux plafond" }, { id: "doublage", nom: "Doublage" }] as const;
type M = (typeof murs)[number]["id"]; type V = (typeof voies)[number]["id"];
// Câbles : du tableau (à gauche) à l'interrupteur, aux prises et à la lampe.
const traces: Record<V, string[]> = {
  plinthe: ["M84 220V414H650", "M250 414V360", "M430 414V360", "M600 414V360", "M196 414V262"],
  saignee: ["M84 150V96H620", "M250 96V360", "M430 96V360", "M600 96V360", "M196 96V262"],
  plafond: ["M84 150V44H620", "M250 44V360", "M430 44V360", "M600 44V360", "M196 44V262", "M340 44V70"],
  doublage: ["M84 220V312H600V360", "M250 312V360", "M430 312V360", "M196 312V262"],
};
const dits: Record<V, Record<M, [string, string, number, number]>> = {
  plinthe: { ancien: ["Le plus rapide", "La plinthe cache tout et aucun mur n’est ouvert. Seul l’interrupteur demande une courte saignée.", 1, 1], beton: ["La bonne idée", "On évite d’attaquer le béton, qui est dur et souvent porteur.", 1, 1], placo: ["Possible", "Mais avec une cloison creuse, autant passer dedans : rien ne dépassera.", 1, 1] },
  saignee: { ancien: ["Invisible, mais bruyant", "On creuse, on gaine, on rebouche. Tout disparaît après l’enduit. Prévoyez de repeindre.", 3, 3], beton: ["À éviter", "On ne creuse pas un mur porteur en béton sans l’avis d’un ingénieur. Trop long, trop risqué.", 3, 3], placo: ["Inutile", "La cloison est creuse. On passe les gaines par le haut, sans rien creuser.", 1, 1] },
  plafond: { ancien: ["Le plus complet", "Les câbles circulent au plafond et descendent où il faut. On en profite pour les spots.", 2, 2], beton: ["Souvent le meilleur choix", "Le plafond plein de béton est caché, et l’on ajoute des spots. Il faut accepter de perdre dix centimètres.", 2, 2], placo: ["Très simple", "Descente dans la cloison, circulation au plafond. Rien ne se voit et les murs restent intacts.", 1, 2] },
  doublage: { ancien: ["Deux travaux en un", "On isole le mur et l’on cache les câbles. La pièce perd quelques centimètres.", 1, 2], beton: ["Idéal sur la façade", "Le mur froid disparaît, les câbles aussi.", 1, 2], placo: ["Déjà fait, ou presque", "La cloison joue ce rôle. On ne double que le mur extérieur.", 1, 2] },
};

const Note = ({ y, nom, n }: { y: number; nom: string; n: number }) => <g><text x="470" y={y} className="g f">{nom}</text>{[0, 1, 2].map((i) => <rect key={i} className="va" x={482 + i * 22} y={y - 13} width="16" height="14" fill={i < n ? "#c9924e" : "#dfe5e7"} />)}</g>;

export default function PassageCables() {
  const [m, setM] = useState<M>("ancien"), [v, setV] = useState<V>("plinthe");
  const [titre, texte, bruit, finition] = dits[v][m];
  return (
    <Banc dit={`Mur en ${m}, passage par ${v}. ${titre}.`} titre={titre} texte={texte} message={`Électricité : murs en ${murs.find((x) => x.id === m)!.nom.toLowerCase()}, câbles envisagés par ${voies.find((x) => x.id === v)!.nom.toLowerCase()}.`}
      vue={<>
        <defs>
          <pattern id="brq" width="56" height="28" patternUnits="userSpaceOnUse"><path d="M0 .5H56M0 14.5H56M14 0V14M42 14V28" stroke="#c9b79b" strokeWidth="1.3" /></pattern>
          <pattern id="bet" width="90" height="70" patternUnits="userSpaceOnUse"><path d="M0 .5H90M.5 0V70" stroke="#c3cbce" /><circle cx="14" cy="14" r="3" fill="#c3cbce" /><circle cx="60" cy="44" r="2" fill="#d2d8da" /></pattern>
          <pattern id="pla" width="112" height="300" patternUnits="userSpaceOnUse"><path d="M6 0V300M14 0V300" stroke="#cdd5d8" strokeWidth="1.4" /></pattern>
        </defs>
        <rect y="26" width="680" height="400" fill="#f3efe6" /><rect y="26" width="680" height="400" fill={`url(#${m === "ancien" ? "brq" : m === "beton" ? "bet" : "pla"})`} />
        <rect className="va" y="26" width="680" height={v === "plafond" ? 44 : 10} fill={v === "plafond" ? "#fff" : "#dfe5e7"} opacity="0.9" />{v === "plafond" && <path d="M0 70H680" stroke="#1c3f94" strokeWidth="2" />}
        <rect className="va" y={v === "doublage" ? 70 : 426} width="680" height={v === "doublage" ? 356 : 0} fill="#dfe9e4" opacity="0.75" />
        <rect y="402" width="680" height="24" fill="#fff" stroke="#c3cbce" /><rect y="426" width="680" height="34" fill="#b98f5b" />
        {traces[v].map((d, i) => <path key={v + d} d={d} pathLength="100" className="ligne" stroke="#e08a2c" strokeDasharray="100" style={{ stroke: i ? "#e0702c" : "#1c3f94", strokeWidth: v === "saignee" ? 6 : 4, animation: `tracer 0.7s ${i ? 0.35 + i * 0.08 : 0}s both` }} />)}
        <rect x="50" y="150" width="68" height="84" rx="4" fill="#fff" stroke="#1c3f94" strokeWidth="2" />{[0, 1, 2].map((i) => <rect key={i} x="58" y={162 + i * 22} width="52" height="13" fill="#dfe5e7" />)}
        {[250, 430, 600].map((x) => <g key={x}><rect x={x - 15} y="345" width="30" height="30" rx="4" fill="#fff" stroke="#1c3f94" strokeWidth="2" /><circle cx={x} cy="360" r="8" fill="none" stroke="#1c3f94" strokeWidth="1.6" /></g>)}
        <rect x="184" y="247" width="24" height="30" rx="3" fill="#fff" stroke="#1c3f94" strokeWidth="2" /><path d="M184 262H208" stroke="#1c3f94" />
        <path d={v === "plafond" ? "M340 70V104M318 126Q340 78 362 126Z" : "M340 34V104M318 126Q340 78 362 126Z"} fill="#c9924e" stroke="#1c3f94" strokeWidth="1.6" />
        <rect x="372" y="190" width="212" height="62" fill="#f8f9f8" /><Note y={214} nom="Bruit" n={bruit} /><Note y={240} nom="Finition" n={finition} />
      </>}>
      <Choix legende="Vos murs" options={murs} valeur={m} choisir={setM} /><Choix legende="Le chemin des câbles" options={voies} valeur={v} choisir={setV} />
    </Banc>
  );
}
