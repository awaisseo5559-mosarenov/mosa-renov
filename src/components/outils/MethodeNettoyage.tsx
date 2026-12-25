"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix } from "@/components/Reglages";
import { hasard } from "@/components/outils/hasard";

const murs = [{ id: "pierre", nom: "Pierre calcaire" }, { id: "brique", nom: "Brique" }, { id: "ciment", nom: "Enduit ciment" }, { id: "chaux", nom: "Enduit à la chaux" }] as const;
const taches = [{ id: "croute", nom: "Croûte noire" }, { id: "mousse", nom: "Mousses vertes" }, { id: "coulure", nom: "Coulures sous les fenêtres" }] as const;
const fonds = { pierre: "#e6dcc4", brique: "#b5603f", ciment: "#e2ded5", chaux: "#ece4d2" };

export default function MethodeNettoyage() {
  const [m, setM] = useState<(typeof murs)[number]["id"]>("pierre"), [t, setT] = useState<(typeof taches)[number]["id"]>("croute");
  const [methode, force, texte] = t === "mousse" ? ["Un anti-mousse, puis un rinçage", 1, "On pulvérise, on laisse agir, puis on rince à faible pression. Les mousses reviennent si la gouttière fuit ou si l’arbre fait trop d’ombre."]
    : m === "pierre" && t === "croute" ? ["La nébulisation", 0, "Un brouillard d’eau pendant des heures ramollit la croûte, qui part à la brosse douce. La pierre garde son épiderme."]
    : m === "brique" && t === "croute" ? ["L’hydrogommage", 2, "Une poudre très fine, de l’air et un peu d’eau. La brique ressort rouge sans perdre sa surface."]
    : t === "coulure" ? ["Un lavage, et un appui neuf", 1, "Les coulures reviennent tant que l’eau tombe de l’appui sur le mur. Un appui en zinc avec une goutte d’eau les arrête."]
    : ["Un lavage à basse pression", 1, m === "chaux" ? "Eau tiède et débit doux, jamais de près : la chaux est tendre." : "Eau tiède, buse large, de loin. L’enduit ciment le supporte bien."];
  const angle = -70 + force * 50;
  return (
    <Banc dit={`${murs.find((x) => x.id === m)!.nom} avec ${taches.find((x) => x.id === t)!.nom.toLowerCase()}. Méthode : ${methode}.`} titre={methode} texte={`${texte} La haute pression, elle, arrache la surface et ouvre les joints.`} message={`Nettoyage de façade : ${murs.find((x) => x.id === m)!.nom.toLowerCase()}, ${taches.find((x) => x.id === t)!.nom.toLowerCase()}.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#eef1f2" />
        <rect x="30" y="30" width="360" height="400" fill={fonds[m]} className="va" />
        {m === "brique" && Array.from({ length: 20 }, (_, i) => <path key={i} d={`M30 ${48 + i * 20}H390`} stroke="#e8dccb" strokeWidth="2.5" />)}
        {m === "pierre" && Array.from({ length: 7 }, (_, i) => <path key={i} d={`M30 ${86 + i * 56}H390${Array.from({ length: 3 }, (_, j) => `M${70 + j * 120 + (i % 2) * 60} ${30 + i * 56}v56`).join("")}`} className="fine" />)}
        <rect x="20" y="30" width="380" height="22" fill="#d9cdb2" /><rect x="140" y="140" width="120" height="150" fill="#7f9db0" stroke="#f5f1e8" strokeWidth="6" /><rect x="130" y="290" width="140" height="10" fill="#cfc4ad" />
        <g key={t} style={{ animation: "paraitre 0.5s both" }}>
          {t === "croute" && <><rect x="30" y="52" width="360" height="70" fill="url(#croute)" /><rect x="132" y="300" width="136" height="40" fill="#3a352d" opacity="0.4" /><defs><linearGradient id="croute" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#25221d" /><stop offset="1" stopColor="#25221d" stopOpacity="0" /></linearGradient></defs></>}
          {t === "mousse" && Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={40 + hasard(i) * 340} cy={360 + hasard(i + 20) * 60} rx={14 + hasard(i + 40) * 22} ry={6 + hasard(i + 60) * 10} fill="#5f7d3a" opacity="0.75" />)}
          {t === "coulure" && Array.from({ length: 8 }, (_, i) => <rect key={i} x={138 + i * 17} y="300" width={5 + hasard(i) * 5} height={40 + hasard(i + 8) * 70} rx="3" fill="#4b463d" opacity="0.45" />)}
        </g>
        <g transform="translate(470 250)"><path d="M-30 -18h70v36h-70z" fill="#33475c" /><path d="M-30 0H-90" stroke="#33475c" strokeWidth="10" /><path d="M-90 -4h-14v8h14z" fill="#1b1f24" />
          {force === 0 ? Array.from({ length: 22 }, (_, i) => <circle key={i} cx={-110 - hasard(i) * 90} cy={(hasard(i + 50) - 0.5) * 120} r={2 + hasard(i + 80) * 5} fill="#bcdff0" opacity="0.8" style={{ animation: `monte-chaud ${2 + hasard(i) * 2}s ${-hasard(i + 5) * 2}s infinite` }} />)
            : <path d={force === 2 ? "M-104 0L-200 -26V26Z" : "M-104 0L-200 -40V40Z"} fill={force === 2 ? "#d8cdb6" : "#9fd0ea"} opacity="0.75" />}</g>
        <g transform="translate(560 120)"><path d="M-80 0A80 80 0 0 1 80 0" fill="none" stroke="#3f8f6b" strokeWidth="16" pathLength="100" strokeDasharray="62 100" /><path d="M-80 0A80 80 0 0 1 80 0" fill="none" stroke="#c2452d" strokeWidth="16" pathLength="100" strokeDasharray="0 66 34" />
          <path d="M0 0V-66" stroke="#0f1b2d" strokeWidth="4" strokeLinecap="round" className="va" style={{ transform: `rotate(${angle}deg)` }} /><circle r="8" fill="#0f1b2d" />
          <text className="c g" x="-86" y="28">douce</text><text className="c g" x="86" y="28">forte</text><text className="c" y="56">{["Brouillard", "Basse pression", "Gommage doux"][force]}</text></g>
      </>}>
      <Choix legende="Le mur" options={murs} valeur={m} choisir={setM} />
      <Choix legende="La salissure" options={taches} valeur={t} choisir={setT} />
    </Banc>
  );
}
