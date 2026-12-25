"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix } from "@/components/Reglages";

const places = [
  { id: "rue", nom: "Façade sur rue", x: 136, y: 168, b: 42, titre: "Presque toujours refusé", texte: "Vote en assemblée et déclaration en mairie. L’aspect de la rue est le motif de refus le plus courant. Nous cherchons autre chose avec vous." },
  { id: "balcon", nom: "Balcon, au sol", x: 180, y: 262, b: 34, titre: "Possible s’il est caché", texte: "Derrière un garde-corps plein, posé sur des plots, sous la ligne de vue. Les deux accords restent nécessaires." },
  { id: "cour", nom: "Cour", x: 470, y: 268, b: 48, titre: "Souvent la bonne place", texte: "Les voisins acceptent mieux l’aspect, mais la cour renvoie le bruit. Vote en assemblée, et un modèle silencieux." },
  { id: "toit", nom: "Toit", x: 318, y: 58, b: 22, titre: "Discret et efficace", texte: "Loin des fenêtres. C’est une partie commune : vote, plan précis, passage des tuyaux, et déclaration en mairie." },
  { id: "sans", nom: "Aucun groupe", x: 222, y: 168, b: 8, titre: "Deux grilles suffisent", texte: "L’appareil reste dans la pièce. Deux trous de seize centimètres en façade, donc une demande quand même. Un peu plus bruyant chez vous, presque rien dehors." },
] as const;

export default function GroupeExterieur() {
  const [p, setP] = useState<(typeof places)[number]["id"]>("cour");
  const s = places.find((x) => x.id === p)!;
  return (
    <Banc dit={`Groupe extérieur : ${s.nom}. ${s.titre}.`} titre={s.titre} texte={s.texte} message={`Climatisation : emplacement envisagé du groupe extérieur : ${s.nom.toLowerCase()}.`}
      vue={<>
        <rect width="680" height="460" fill="#dfeaf2" /><path d="M0 420H680V460H0Z" fill="#b9bfc2" /><text x="24" y="448" className="g">Rue</text><text x="540" y="448" className="g">Cour</text>
        <path d="M150 420V112L186 66H404L440 112V420Z" fill="#efe6d4" stroke="#1c3f94" strokeWidth="2.5" /><path d="M146 112L184 64H406L444 112Z" fill="#8393a0" stroke="#1c3f94" strokeWidth="2.5" /><path d="M150 214H440M150 316H440" stroke="#1c3f94" strokeWidth="2.5" />
        <path d="M560 420V130H680V420Z" fill="#e2d7c2" stroke="#1c3f94" strokeWidth="2.5" />{[160, 250, 340].map((y) => <rect key={y} x="590" y={y} width="40" height="54" fill="#bcd3e2" stroke="#fff" strokeWidth="5" />)}
        {[134, 338].map((y) => <g key={y}><rect x="144" y={y} width="12" height="60" fill="#bcd3e2" stroke="#1c3f94" /><rect x="434" y={y} width="12" height="60" fill="#bcd3e2" stroke="#1c3f94" /></g>)}
        <path d="M150 312H96V264M96 264V312M108 264V312M120 264V312M132 264V312M92 264H150" stroke="#1c3f94" strokeWidth="3" fill="none" /><rect x="434" y="240" width="12" height="60" fill="#bcd3e2" stroke="#1c3f94" />
        <path d="M230 316V286Q230 278 240 278H330Q340 278 340 286V316" fill="#7f9c8b" stroke="#1c3f94" strokeWidth="2" /><rect x="256" y="228" width="92" height="22" rx="6" fill="#fff" stroke="#1c3f94" strokeWidth="2" />{[0, 1, 2].map((i) => <path key={i} d={`M${276 + i * 26} 254q-6 9 0 16`} stroke="#4f8fc0" strokeWidth="3" fill="none" />)}
        <path className="va" d={p === "toit" ? "M348 238H372V90H330" : p === "cour" ? "M348 238H400V284H452" : p === "sans" ? "M256 238H222V184" : p === "rue" ? "M256 238H196V184H150" : "M256 238H166V290H150"} fill="none" stroke="#c9924e" strokeWidth="5" strokeLinejoin="round" />
        {[1, 2, 3].map((i) => <circle key={`${p}${i}`} cx={p === "balcon" ? 120 : p === "rue" ? 122 : s.x} cy={p === "balcon" ? 290 : p === "sans" ? 168 : s.y + 14} r={s.b * i * 0.62} fill="none" stroke="#c2452d" strokeWidth="2.5" opacity={0.75 - i * 0.18} style={{ animation: `paraitre 0.5s ${i * 0.12}s both` }} />)}
        {p === "sans" ? <><rect x="198" y="150" width="48" height="34" rx="4" fill="#fff" stroke="#1c3f94" strokeWidth="2.5" /><path d="M144 158H156M144 174H156" stroke="#0f1b2d" strokeWidth="8" /></> : <g className="va" style={{ transform: `translate(${p === "balcon" ? 98 : p === "rue" ? 100 : s.x - 22}px, ${p === "balcon" ? 274 : s.y - 2}px)` }}><rect width="46" height="34" rx="3" fill="#fff" stroke="#1c3f94" strokeWidth="2.5" /><circle cx="18" cy="17" r="11" fill="none" stroke="#1c3f94" strokeWidth="2" /><path d="M18 8V26M9 17H27" stroke="#1c3f94" strokeWidth="2.5" /></g>}
      </>}>
      <Choix legende="Je le verrais bien" options={places} valeur={p} choisir={setP} />
    </Banc>
  );
}
