"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

// Profils dans un carré de 100 : le plafond en haut, le mur à gauche.
const styles = [
  { id: "droit", nom: "Sobre", f: 0.85, d: "M0 0H100V14H84V30H30V84H14V100H0Z", t: "Deux gradins et une ombre. Il va dans un appartement récent sans jouer à l’ancien." },
  { id: "doux", nom: "Classique", f: 1, d: "M0 0H100V10H90Q88 34 62 38Q36 42 34 66Q32 88 12 90V100H0Z", t: "Une courbe et une contre-courbe. Le profil le plus courant des immeubles de 1900." },
  { id: "riche", nom: "Haussmannien", f: 1.3, d: "M0 0H100V8H94V16Q80 18 78 30H70Q66 52 48 54V60Q30 62 28 78H18V84Q10 86 10 94V100H0Z", t: "Plusieurs étages d’ombres, parfois des feuilles. Il lui faut de l’air et une grande pièce." },
] as const;

export default function ProfilCorniche() {
  const [h, setH] = useState(290), [s, setS] = useState<(typeof styles)[number]["id"]>("doux");
  const q = styles.find((x) => x.id === s)!, t = Math.round(((h * 0.04 + (h > 300 ? (h - 300) * 0.06 : 0)) * q.f) / 0.5) * 0.5, k = 400 / 400, sol = 430, y = sol - h * k, trop = s === "riche" && h < 270;
  return (
    <Banc dit={`Plafond à ${fr(h / 100, 2)} m, corniche ${q.nom.toLowerCase()} de ${fr(t)} cm.`} titre={trop ? "Trop chargé ici" : `${fr(t)} cm de haut`} texte={`${q.t} ${trop ? "Sous 2,70 m, prenez le profil classique : celui-ci ferait descendre le plafond." : h > 320 ? "À cette hauteur, une rosace au centre trouve sa place." : h < 255 ? "Restez discret : la pièce est basse." : ""}`} message={`Corniche ${q.nom.toLowerCase()} d’environ ${fr(t)} cm pour un plafond à ${fr(h / 100, 2)} m.`}
      vue={<>
        <rect x="20" y="20" width="370" height="420" fill="#e9eef1" /><rect className="va" x="20" y={y} width="370" height={h * k} fill="#b9c6bd" /><rect x="20" y={sol} width="370" height="10" fill="#b98f5a" />
        <g className="va" style={{ transform: `translateY(${y}px)` }}><rect x="20" width="370" height={t * 1.9} fill="#fff" /><path d={`M20 ${t * 0.55}H390M20 ${t * 1.15}H390M20 ${t * 1.9}H390`} stroke="#b9bfc0" strokeWidth="1.6" />{s === "riche" && Array.from({ length: 24 }, (_, i) => <circle key={i} cx={28 + i * 15.5} cy={t * 1.5} r="3.4" fill="#dfe3e3" stroke="#a9b0b1" />)}</g>
        <path d="M236 430V226H346V430Z" fill="#fdfcf9" stroke="#8f9a93" strokeWidth="2.5" /><path d="M250 242H332V318H250ZM250 334H332V414H250Z" fill="none" stroke="#c3cbc6" strokeWidth="2.5" /><circle cx="336" cy="332" r="4" fill="#c9924e" />
        <g fill="#1c3f94"><circle cx="120" cy={sol - 162} r="12" /><path d={`M101 ${sol - 142}Q120 ${sol - 152} 139 ${sol - 142}L134 ${sol - 78}H130L128 ${sol}H121L120 ${sol - 70}L119 ${sol}H112L110 ${sol - 78}H106Z`} /></g>
        <rect x="410" y="20" width="250" height="420" fill="#fff" /><path d="M434 70H640V56H420V420H434Z" fill="#cfd6d3" /><g className="va" style={{ transform: `translate(434px, 70px) scale(${(t * 8.2) / 100})` }}><path d={q.d} fill="#f3ead9" stroke="#1c3f94" strokeWidth={250 / (t * 8.2)} strokeLinejoin="round" style={{ transition: "d 0.4s" }} /></g>
        <path d={`M${444 + t * 8.2} 70v${t * 8.2}`} className="cote" /><text x="452" y={Math.min(426, 98 + t * 8.2)}>{fr(t)} cm</text><text className="f g" x="648" y="426" style={{ fontSize: 14 }}>Profil en coupe</text>
      </>}>
      <Curseur nom="Hauteur sous plafond" valeur={h} min={230} max={400} pas={5} affiche={`${fr(h / 100, 2)} m`} changer={setH} /><Choix legende="Le style" options={styles} valeur={s} choisir={setS} />
    </Banc>
  );
}
