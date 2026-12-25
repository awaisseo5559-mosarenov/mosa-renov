"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur } from "@/components/Reglages";

type Sorte = "reserve" | "aspect" | "equipement" | "ouvrage";
const problemes = [
  { id: "reserve", nom: "Une réserve notée à la réception", sorte: "reserve" },
  { id: "peinture", nom: "Une peinture qui s’écaille", sorte: "aspect" },
  { id: "porte", nom: "Une porte qui frotte", sorte: "equipement" },
  { id: "mitigeur", nom: "Un mitigeur qui fuit", sorte: "equipement" },
  { id: "volet", nom: "Un volet roulant bloqué", sorte: "equipement" },
  { id: "douche", nom: "Une douche à l’italienne qui fuit", sorte: "ouvrage" },
  { id: "plancher", nom: "Un plancher chauffant en panne", sorte: "ouvrage" },
  { id: "fissure", nom: "Une fissure dans un mur porteur", sorte: "ouvrage" },
] as const satisfies readonly { id: string; nom: string; sorte: Sorte }[];
type P = (typeof problemes)[number]["id"];

const garanties = [
  { nom: "Parfait achèvement", ans: 1, pour: ["reserve", "aspect", "equipement", "ouvrage"] as Sorte[], couleur: "#3f8f6b" },
  { nom: "Bon fonctionnement", ans: 2, pour: ["equipement"] as Sorte[], couleur: "#c9924e" },
  { nom: "Décennale", ans: 10, pour: ["ouvrage"] as Sorte[], couleur: "#1c3f94" },
];

const duree = (m: number) => {
  const a = Math.floor(m / 12), r = m % 12;
  if (m === 0) return "Le jour de la réception";
  return [a ? `${a} an${a > 1 ? "s" : ""}` : "", r ? `${r} mois` : ""].filter(Boolean).join(" et ");
};

const halo = { paintOrder: "stroke", stroke: "#eef1f2", strokeWidth: 8, strokeLinejoin: "round" } as const;
const x0 = 60, x1 = 640, an = (x1 - x0) / 11, px = (mois: number) => Math.round(x0 + (mois / 12) * an);

/** Quelle garantie légale joue, selon la nature du désordre et le temps écoulé depuis la réception. Règles du Code civil, sans cas particulier. */
export default function QuelleGarantie() {
  const [p, setP] = useState<P>("mitigeur"), [m, setM] = useState(18);
  const sorte = problemes.find((o) => o.id === p)!.sorte;
  const actives = garanties.filter((g) => g.pour.includes(sorte) && m <= g.ans * 12);
  const g = actives.at(-1) && (m <= 12 ? garanties[0] : actives.at(-1)!);
  const titre = g ? `Garantie ${g.nom === "Décennale" ? "décennale" : `de ${g.nom.toLowerCase()}`}` : "Hors garanties légales";
  const texte = !g ? (m > 120 ? "Dix ans après la réception, toutes les garanties légales sont éteintes." : "Les garanties légales ne jouent plus pour ce désordre. Reste la responsabilité de l’entreprise s’il vient d’une faute, qu’il faut alors prouver.")
    : g.ans === 1 ? `L’entreprise doit réparer ce qui a été noté à la réception ou signalé par écrit dans l’année, quelle qu’en soit la cause, sauf usure normale ou mauvais usage.${actives.length > 1 ? ` Ensuite, la garantie ${sorte === "ouvrage" ? "décennale" : "de bon fonctionnement"} prend le relais.` : ""}`
    : g.ans === 2 ? "Les équipements que l’on peut démonter sans abîmer le bâti, robinetterie, portes, volets, radiateurs, sont garantis deux ans après la réception."
    : "Ce qui menace la solidité ou rend le logement impropre à son usage est couvert dix ans. L’assurance décennale de l’entreprise paie, ou votre dommages-ouvrage si vous en avez une.";
  const nom = problemes.find((o) => o.id === p)!.nom;

  return (
    <Banc dit={`${nom}, ${duree(m).toLowerCase()} après la réception : ${titre}.`} titre={titre} texte={texte}
      message={`Question garantie : ${nom.toLowerCase()} (${m === 0 ? "dès la réception" : `${duree(m)} après la réception`}).`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#eef1f2" />
        {garanties.map((v, i) => {
          const y = 96 + i * 96, joue = v.pour.includes(sorte), ici = actives.includes(v);
          return <g key={v.nom}>
            <rect x={x0} y={y} width={x1 - x0} height="26" rx="3" fill="#dfe5e8" />
            <rect className="va" x={x0} y={y} width={px(v.ans * 12) - x0} height="26" rx="3" fill={joue ? v.couleur : "#b9c2c9"} opacity={ici ? 1 : joue ? 0.4 : 0.35} />
          </g>;
        })}
        <g className="va" style={{ transform: `translateX(${px(m) - x0}px)` }}>
          <line x1={x0} x2={x0} y1="66" y2="368" stroke="#c2452d" strokeWidth="2.5" />
          <circle cx={x0} cy="368" r="7" fill="#c2452d" />
        </g>
        {garanties.map((v, i) => {
          const y = 96 + i * 96;
          return <g key={v.nom}>
            <text x={x0} y={y - 14} className={v.pour.includes(sorte) ? undefined : "g"} style={halo}>{v.nom}</text>
            <text x={x1} y={y - 14} className="g f">{v.ans} an{v.ans > 1 ? "s" : ""}</text>
          </g>;
        })}
        {[0, 2, 5, 10].map((a) => <g key={a}>
          <line x1={px(a * 12)} x2={px(a * 12)} y1="368" y2="378" stroke="#33475c" strokeWidth="1.5" />
          <text x={px(a * 12)} y="402" className="c g">{a === 0 ? "Réception" : a}</text>
        </g>)}
        <line x1={x0} x2={x1} y1="368" y2="368" stroke="#33475c" strokeWidth="1.5" />
        <text x={x1} y="402" className="g f">ans</text>
        <text x={Math.min(Math.max(px(m), 150), 530)} y="440" className="c" style={{ fill: "#c2452d" }}>{duree(m)}</text>
      </>}>
      <Choix legende="Le problème" options={problemes} valeur={p} choisir={setP} />
      <Curseur nom="Apparu après la réception" valeur={m} min={0} max={132} pas={3} affiche={m === 0 ? "À la réception" : duree(m)} changer={setM} />
    </Banc>
  );
}
