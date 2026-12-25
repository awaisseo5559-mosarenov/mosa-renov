"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Curseur } from "@/components/Reglages";

type Ere = { id: string; jusqua: number; nom: string; mur: string; cm: number; texte: string; verifier: string[]; garder: string };
const eres: Ere[] = [
  { id: "bois", jusqua: 1849, nom: "Avant Haussmann", mur: "Pans de bois et moellons, enduit au plâtre", cm: 45, texte: "Les murs sont légers, souples, et rarement d’équerre. Les bois vivent bien tant qu’ils restent secs.", verifier: ["Plomb dans les peintures", "Solives et poteaux près des points d’eau", "Enduits au ciment qui enferment l’humidité"], garder: "Les poutres, les tomettes, les portes basses" },
  { id: "pierre", jusqua: 1914, nom: "Haussmann et Belle Époque", mur: "Pierre de taille sur rue, brique sur cour", cm: 50, texte: "Le mur le plus solide de Paris. Les planchers sont en bois, puis en fer à la fin du siècle, hourdés de plâtre.", verifier: ["Plomb dans les peintures", "Murs de refend porteurs au milieu de l’appartement", "Électricité posée bien après la construction"], garder: "Moulures, parquets, cheminées, portes à double battant" },
  { id: "brique", jusqua: 1948, nom: "Entre-deux-guerres", mur: "Brique pleine, premiers planchers en béton", cm: 35, texte: "Des plans bien pensés, des fenêtres larges, des cuisines petites. La brique garde le froid dehors mieux que le béton.", verifier: ["Plomb dans les peintures", "Planchers minces et sonores", "Colonnes d’eau en fonte fatiguées"], garder: "Granito, ferronneries, placards d’origine" },
  { id: "beton", jusqua: 1974, nom: "Reconstruction et grands ensembles", mur: "Béton ou parpaing, sans isolant", cm: 22, texte: "Beaucoup de lumière et des pièces régulières. Le mur, lui, est froid : c’est là qu’apparaît la moisissure dans les angles.", verifier: ["Amiante dans les dalles de sol et les colles", "Aucune isolation en façade", "Chauffage collectif dans le sol, à ne pas percer"], garder: "Les grandes baies et les plans sans couloir" },
  { id: "isole", jusqua: 2005, nom: "Après les premières règles d’isolation", mur: "Béton doublé de polystyrène et de plâtre", cm: 30, texte: "Le confort commence à être prévu. Les doublages sont minces et les ventilations souvent bouchées.", verifier: ["Amiante si le permis date d’avant juillet 1997", "Doublage collé derrière les prises", "Extracteurs d’air arrêtés ou encrassés"], garder: "La structure et les réseaux, souvent encore bons" },
];

/** Une année, un mur coupé : ce qu'il contient et ce qu'il faut chercher. */
export default function Epoque() {
  const [an, setAn] = useState(1890);
  const e = eres.find((x) => an <= x.jusqua) ?? eres[eres.length - 1];
  const l = e.cm * 7;
  const x0 = 320 - l / 2;
  return (
    <div className="planbain epoq">
      <div className="planbain-vue">
        <svg viewBox="0 0 640 500" role="img" aria-label={`Coupe d’un mur de façade de ${an} : ${e.mur}, environ ${e.cm} cm.`}>
          <text className="epoq-cote" x="36" y="40">Rue</text><text className="epoq-cote" x="604" y="40" textAnchor="end">Pièce</text>
          <g key={e.id} className="epoq-mur">
            <rect className={`epoq-${e.id}`} x={x0} y="60" width={l} height="360" />
            {e.id === "bois" && <><path className="epoq-bois-trait" d={`M${x0} 110h${l}v34h-${l}ZM${x0} 330h${l}v34h-${l}ZM${x0 + 40} 144l${l - 110} 186h56l-${l - 110} -186Z`} /><path className="epoq-pierres" d={Array.from({ length: 16 }, (_, i) => `M${x0 + 14 + ((i * 83) % (l - 60))} ${72 + i * 22}q18 -10 34 2t-6 14t-28 -2Z`).join("")} /></>}
            {e.id === "pierre" && <path className="epoq-joints" d={[132, 204, 276, 348].map((y, i) => `M${x0} ${y}h${l}M${x0 + (i % 2 ? 0.36 : 0.66) * l} ${y - 72}v72`).join("") + `M${x0 + l * 0.5} 348v72`} />}
            {e.id === "brique" && <path className="epoq-joints" d={Array.from({ length: 15 }, (_, i) => `M${x0} ${84 + i * 24}h${l}`).join("") + Array.from({ length: 15 }, (_, i) => [0, 1, 2].map((k) => `M${x0 + ((k + (i % 2 ? 0.5 : 1)) * l) / 3} ${60 + i * 24}v24`).join("")).join("")} />}
            {(e.id === "beton" || e.id === "isole") && <path className="epoq-grains" d={Array.from({ length: 34 }, (_, i) => `M${x0 + 12 + ((i * 47) % ((e.id === "isole" ? l * 0.62 : l) - 28))} ${72 + i * 10}h6`).join("") + `M${x0 + 30} 60v360M${x0 + (e.id === "isole" ? l * 0.62 : l) - 30} 60v360`} />}
            {e.id === "isole" && <><rect className="epoq-mousse" x={x0 + l * 0.66} y="60" width={l * 0.27} height="360" /><rect className="epoq-platre" x={x0 + l * 0.93} y="60" width={l * 0.07} height="360" /></>}
            <rect className="epoq-enduit" x={x0 - 9} y="60" width="9" height="360" /><rect className="epoq-enduit" x={x0 + l} y="60" width="9" height="360" />
          </g>
          <g className="loft-cotes"><path d={`M${x0} 446h${l}M${x0} 439v14M${x0 + l} 439v14`} /><text x="320" y="482" textAnchor="middle">{`environ ${e.cm} cm`}</text></g>
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(ev) => ev.preventDefault()}>
        <Curseur nom="Année de construction" valeur={an} min={1800} max={2005} pas={1} affiche={`${an}`} changer={setAn} />
        <div className="pb-verdict epoq-texte" aria-live="polite">
          <strong key={e.nom}>{e.nom}</strong>
          <p key={e.mur}><b>{e.mur}.</b></p>
          <p key={e.texte}>{e.texte}</p>
          <h3>À vérifier avant de casser</h3>
          <ul key={e.id}>{e.verifier.map((v) => <li key={v}>{v}</li>)}</ul>
          <h3>À garder</h3>
          <p key={e.garder}>{e.garder}.</p>
        </div>
        <Joindre message={`Immeuble ancien : construit vers ${an}, ${e.mur.toLowerCase()}.`}>Joindre l’année à ma demande</Joindre>
      </form>
    </div>
  );
}
