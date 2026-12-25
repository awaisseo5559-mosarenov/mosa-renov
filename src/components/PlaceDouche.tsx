"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Choix } from "@/components/Reglages";

const longueurs = [{ id: "150", nom: "150 cm" }, { id: "160", nom: "160 cm" }, { id: "170", nom: "170 cm" }, { id: "180", nom: "180 cm" }] as const;
const envies = [
  { id: "avant", nom: "La baignoire actuelle", garde: 0 }, { id: "grande", nom: "Une grande douche", garde: 0 }, { id: "colonne", nom: "Douche et rangement", garde: 40 },
  { id: "linge", nom: "Douche et lave-linge", garde: 62 }, { id: "siege", nom: "Douche avec siège", garde: 0 },
] as const;

export default function PlaceDouche() {
  const [l, setL] = useState<(typeof longueurs)[number]["id"]>("170");
  const [e, setE] = useState<(typeof envies)[number]["id"]>("avant");
  const L = +l, garde = envies.find((x) => x.id === e)!.garde, D = L - garde;
  const textes = {
    avant: [`Baignoire de ${L} × 70`, "On l’enjambe deux fois par jour, sur une surface mouillée. Le rebord fait cinquante à soixante centimètres."],
    grande: [`Douche de ${L} × 75`, "Une vitre fixe suffit, sans porte. On entre à sec par un bout et l’eau reste à l’autre."],
    colonne: [`Douche de ${D} × 75`, "Il reste une colonne de quarante centimètres pour les serviettes et les flacons, accessible depuis la pièce."],
    linge: [`Douche de ${D} × 75`, D < 90 ? "C’est étroit mais faisable avec une porte pliante. Une machine de 45 cm de profondeur rendrait la douche plus à l’aise." : "Le lave-linge s’installe au bout, derrière une cloison, près de l’évacuation. Le séjour ou la cuisine récupère sa place."],
    siege: [`Douche de ${L} × 75, plain-pied`, "Un siège rabattable, une barre posée en angle et un robinet que l’on atteint assis. Une entrée de 80 cm au moins."],
  }[e];
  return (
    <div className="planbain pdou">
      <div className="planbain-vue">
        <svg viewBox="-14 -14 248 286" role="img" aria-label={`Plan de la salle de bain : ${textes[0]}. ${textes[1]}`}>
          <rect className="pb-sol" width="220" height="190" />
          <path className="pdou-carreaux" d={Array.from({ length: 10 }, (_, i) => `M${(i + 1) * 20} 0V190`).join("") + Array.from({ length: 9 }, (_, i) => `M0 ${(i + 1) * 20}H220`).join("")} />
          <g className="pdou-baignoire" style={{ opacity: e === "avant" ? 1 : 0 }}><rect width={L} height="70" /><rect x="7" y="7" width={L - 14} height="56" rx="24" /><circle cx="22" cy="35" r="3" /></g>
          <g className="pdou-douche" style={{ opacity: e === "avant" ? 0 : 1 }}>
            <rect width={D} height="75" style={{ width: `${D}px` } as React.CSSProperties} />
            <path d={`M0 0L24 37M0 75L24 37M${D} 0L24 37M${D} 75L24 37`} /><circle cx="24" cy="37" r="4" />
            <circle className="pdou-pomme" cx="24" cy="37" r="13" />
            <path className="pdou-vitre" d={`M0 75H${e === "siege" ? D - 85 : D > 125 ? D - 60 : D - 4}`} />
            <g style={{ opacity: e === "siege" ? 1 : 0 }} className="pdou-siege"><rect x={L - 36} y="4" width="34" height="38" /><path d={`M${L - 80} 3h34`} /></g>
          </g>
          <g className="pdou-colonne" style={{ opacity: e === "colonne" ? 1 : 0 }}><rect x={L - 40} width="40" height="60" /><path d={`M${L - 40} 20h40M${L - 40} 40h40`} /></g>
          <g className="pdou-colonne pdou-linge" style={{ opacity: e === "linge" ? 1 : 0 }}><rect x={L - 62} width="62" height="75" /><circle cx={L - 31} cy="36" r="19" /></g>
          <g className="pdou-fixe"><rect x="10" y="144" width="90" height="46" /><ellipse cx="55" cy="167" rx="24" ry="14" /><text x="55" y="138">Vasque</text><rect x="202" y="98" width="18" height="38" /><ellipse cx="184" cy="117" rx="24" ry="17" /></g>
          <path className="pb-mur" d="M200 190H220V0H0V190H127" /><path className="pb-porte" d="M127 190v73A73 73 0 0 0 200 190" />
          <text className="pdou-titre" x={D / 2 + 8} y="42">{e === "avant" ? "Baignoire" : `${D} cm`}</text>
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(x) => x.preventDefault()}>
        <Choix legende="Longueur de la baignoire" options={longueurs} valeur={l} choisir={setL} />
        <Choix legende="À la place, je voudrais" options={envies} valeur={e} choisir={setE} />
        <div className="pb-verdict" aria-live="polite"><strong key={textes[0]}>{textes[0]}</strong><p key={textes[1]}>{textes[1]}</p></div>
        <Joindre message={`Remplacer ma baignoire : ${L} cm de long, ${e === "avant" ? "à définir ensemble" : envies.find((x) => x.id === e)!.nom.toLowerCase()}.`} />
      </form>
    </div>
  );
}
