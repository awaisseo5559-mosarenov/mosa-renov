"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases, Choix, Curseur, fr } from "@/components/Reglages";
import { demarche } from "@/lib/demarche";

const zones = [{ id: "u", nom: "Zone urbaine avec un PLU" }, { id: "autre", nom: "Autre zone ou sans PLU" }] as const;
const garageOpts = [{ id: "porte", nom: "La porte devient une fenêtre" }, { id: "abf", nom: "Secteur protégé" }] as const;
const permisOpts = [{ id: "abf", nom: "Secteur protégé" }] as const;
type Opt = "porte" | "abf";

/** Garage : surface du garage transformée. Permis : surface d'extension créée. */
export default function DemarcheSurface({ sorte }: { sorte: "garage" | "permis" }) {
  const garage = sorte === "garage";
  const [s, setS] = useState(garage ? 18 : 30), [m, setM] = useState(110), [z, setZ] = useState<(typeof zones)[number]["id"]>("u"), [x, setX] = useState<Opt[]>(garage ? ["porte"] : []);
  const abf = x.includes("abf"), d = demarche(s, m, z === "u", abf), dp = garage && x.includes("porte") && d.type === "rien" ? { ...d, type: "dp" as const, nom: "Déclaration préalable", mois: abf ? 2 : 1 } : d;
  const total = s + m, seuil2 = z === "u" ? (total > 150 ? 20 : 40) : 20;
  const titre = dp.nom;
  const morceaux = [
    dp.type === "rien" ? "Moins de 5 m² créés : rien à déposer." : dp.type === "dp" ? `${fr(s, 0)} m² créés : un dossier simple, ${dp.mois} mois d’instruction.` : `${fr(s, 0)} m² créés, au-delà de ${seuil2} m² : ${dp.mois} mois d’instruction.`,
    dp.archi ? `La maison passe à ${fr(total, 0)} m² : au-delà de 150 m², l’architecte signe le permis.` : "",
    dp.type !== "rien" ? "Puis deux mois de recours possibles après l’affichage." : "",
    garage ? "Vérifiez aussi les règles de stationnement du PLU." : "",
  ];
  const ech = (v: number) => Math.round(60 + Math.min(v, 80) * 7), mx = ech(s);
  const c = { rien: "#3f8f6b", dp: "#c9924e", pc: "#c2452d" }[dp.type];
  const mois = dp.mois + (dp.type === "rien" ? 0 : 2), mw = 46;
  return (
    <Banc dit={`${fr(s, 0)} mètres carrés créés, maison de ${fr(m, 0)}. ${titre}.`} titre={titre} texte={morceaux.filter(Boolean).join(" ")} message={`${garage ? "Garage transformé" : "Extension"} : environ ${fr(s, 0)} m² créés, maison de ${fr(m, 0)} m², ${zones.find((o) => o.id === z)!.nom.toLowerCase()}${abf ? ", secteur protégé" : ""}. Démarche : ${dp.nom.toLowerCase()}.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#e7eef1" />
        <text className="g" x="60" y="60">Surface créée</text>
        <rect x={ech(0)} y="84" width={ech(5) - ech(0)} height="34" fill="#3f8f6b" opacity="0.75" />
        <rect x={ech(5)} y="84" width={ech(seuil2) - ech(5)} height="34" fill="#c9924e" opacity="0.75" className="va" />
        <rect x={ech(seuil2)} y="84" width={ech(80) - ech(seuil2)} height="34" fill="#c2452d" opacity="0.75" className="va" />
        {[0, 5, 20, 40, 60, 80].map((v) => <g key={v}><path d={`M${ech(v)} 118v10`} stroke="#33475c" strokeWidth="2" /><text className="c g" x={ech(v)} y="148">{v}</text></g>)}
        <text className="c b" x={Math.round((ech(5) + ech(seuil2)) / 2)} y="107">Déclaration</text><text className="c b" x={Math.round((ech(seuil2) + ech(80)) / 2)} y="107">Permis</text>
        <g className="va" style={{ transform: `translateX(${mx - 60}px)` }}><path d="M60 70l-9 -16h18z" fill="#0f1b2d" /><path d="M60 74V128" stroke="#0f1b2d" strokeWidth="3" /></g>
        <text className="g" x="60" y="210">Le calendrier, en mois</text>
        {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={60 + i * (mw + 8) + 110} y="226" width={mw} height="30" fill="none" stroke="#c8cfd2" /><text className="c g" x={60 + i * (mw + 8) + 110 + mw / 2} y="276">{i + 1}</text></g>)}
        <text x="60" y="247">Instruction</text>
        {Array.from({ length: dp.mois }, (_, i) => <rect key={`i${i}`} x={60 + i * (mw + 8) + 110} y="226" width={mw} height="30" fill={c} className="va" />)}
        {dp.type !== "rien" && [0, 1].map((i) => <rect key={`r${i}`} x={60 + (dp.mois + i) * (mw + 8) + 110} y="226" width={mw} height="30" fill="#9aa3ab" opacity="0.6" className="va" />)}
        {dp.type !== "rien" && <text x={60 + (dp.mois + 2) * (mw + 8) + 122} y="247" className="g">recours</text>}
        <rect x="60" y="310" width="560" height="96" rx="6" fill="#f8f9f8" stroke={c} strokeWidth="2.5" className="va" />
        <text className="t" x="84" y="350" style={{ fill: c }}>{dp.nom}</text>
        <text x="84" y="384">{dp.type === "rien" ? "Vous pouvez commencer." : `Environ ${mois} mois avant de pouvoir commencer sereinement.`}</text>
        <text className="g" x="60" y="440">Maison après travaux : {fr(total, 0)} m² {total > 150 ? "(plus de 150 m²)" : ""}</text>
      </>}>
      <Curseur nom={garage ? "Surface du garage" : "Surface créée"} valeur={s} min={garage ? 8 : 2} max={garage ? 45 : 80} affiche={`${s} m²`} changer={setS} />
      <Curseur nom="La maison aujourd’hui" valeur={m} min={50} max={220} pas={5} affiche={`${m} m²`} changer={setM} />
      <Choix legende="Votre commune" options={zones} valeur={z} choisir={setZ} />
      <Cases legende="Votre cas" options={garage ? garageOpts : permisOpts} valeurs={x} changer={setX} />
    </Banc>
  );
}
