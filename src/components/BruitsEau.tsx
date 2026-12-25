"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Choix } from "@/components/Reglages";

const signes = [
  { id: "siffle", nom: "Ça siffle", x: 96, y: 440, zone: "froid", titre: "Trop de pression", texte: "L’eau arrive trop fort, ou un joint de robinet est usé. On mesure au robinet. Si la pression est trop haute, un petit réducteur à l’entrée règle tout l’appartement.", quand: "Quand vous voulez, mais cela use les appareils." },
  { id: "claque", nom: "Ça claque", x: 256, y: 366, zone: "froid", titre: "Un coup de bélier", texte: "L’eau s’arrête net quand un robinet ou une machine se ferme, et le tuyau tape contre le mur. On fixe le tuyau, on ajoute un amortisseur.", quand: "Dans les semaines qui viennent : les raccords souffrent." },
  { id: "glouglou", nom: "Ça gargouille", x: 650, y: 230, zone: "usees", titre: "L’évacuation manque d’air", texte: "L’eau qui descend aspire celle du siphon. La ventilation est bouchée, ou la pente est mauvaise. On passe une caméra avant de toucher aux murs.", quand: "Bientôt, surtout s’il y a une odeur." },
  { id: "nuit", nom: "Ça coule la nuit", x: 563, y: 290, zone: "froid", titre: "La chasse d’eau fuit", texte: "Le mécanisme laisse passer un filet vers la cuvette. Relevez le compteur le soir, puis le matin : s’il a tourné, il y a une fuite.", quand: "Cette semaine. Une chasse qui fuit se voit sur la facture." },
  { id: "attente", nom: "L’eau chaude tarde", x: 390, y: 58, zone: "chaud", titre: "Le ballon est trop loin", texte: "Chaque ouverture vide d’abord des mètres de tuyau froid. On rapproche le chauffe-eau, ou l’on réduit le diamètre du tuyau.", quand: "Au moment de refaire la cuisine ou la salle de bain." },
  { id: "filet", nom: "Un simple filet d’eau", x: 285, y: 214, zone: "froid", titre: "Quelque chose bouche", texte: "Dévissez d’abord le petit filtre au bout du robinet, il est souvent plein de calcaire. Si tout l’appartement est faible, c’est un vieux tuyau en acier qui se ferme.", quand: "Sans urgence pour le filtre, avant les peintures pour le tuyau." },
] as const;

// Réseau, tracé, colonne de l'immeuble.
const reseaux: [string, string, boolean?][] = [
  ["usees", "M345 296V458M452 412V463M563 412V468M345 458L640 471"], ["usees", "M650 0V480", true],
  ["froid", "M0 440H512V290H532M160 440V246M256 440V296M424 440V236"], ["chaud", "M160 96V58H458V236M320 58V232"],
];

/** La plomberie d'un appartement en coupe : on choisit un bruit, le dessin montre l'endroit. */
export default function BruitsEau() {
  const [id, setId] = useState<(typeof signes)[number]["id"]>("claque");
  const s = signes.find((x) => x.id === id)!;
  return (
    <div className="planbain bruits">
      <div className="planbain-vue">
        <svg viewBox="0 0 680 480" role="img" aria-label={`Réseau d’eau d’un appartement. ${s.nom} : ${s.titre.toLowerCase()}.`}>
          <path className="be-mur" d="M0 0H620V412H0Z" /><path className="be-sol" d="M0 412H680V480H0Z" />
          {reseaux.map(([z, d, c]) => <g key={z + d} className={`be-${z}${s.zone === z ? " vif" : ""}${c ? " be-colonne" : ""}`}><path d={d} /><path className="be-flux" d={d} /></g>)}
          <g className="be-appareil">
            <rect x="122" y="96" width="76" height="150" rx="24" /><text x="160" y="177">Ballon</text>
            <circle cx="96" cy="440" r="18" /><path className="be-aiguille" d="M96 440l7-9" />
            <path d="M226 250H380V296H226Z" /><path className="be-robinet" d="M286 232H320M303 232V206h-18v11" /><text x="303" y="279">Évier</text>
            <path d="M386 396H476V412H386Z" /><path className="be-robinet" d="M420 236H462M440 236V126h-34v9M392 136h28" /><path className="be-pluie" d="M396 150v44M406 150v44M416 150v44" /><text x="472" y="372">Douche</text>
            <rect x="532" y="262" width="62" height="56" rx="5" /><path d="M548 388h30v24h-30Z" /><path d="M520 336h86c0 34-18 54-43 54s-43-20-43-54Z" /><path d="M546 318v18M580 318v18" /><text x="563" y="361">WC</text>
          </g>
          <g key={id} className="be-cible" style={{ transform: `translate(${s.x}px, ${s.y}px)` }}><circle r="26" /><circle r="26" /><circle r="26" /><circle r="9" /></g>
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        <Choix legende="Ce que vous remarquez" options={signes} valeur={id} choisir={setId} />
        <div className="pb-verdict" aria-live="polite"><strong key={s.titre}>{s.titre}</strong><p key={s.texte}>{s.texte}</p><p className="verdict-plus" key={s.quand}>{s.quand}</p></div>
        <Joindre message={`Plomberie : ${s.nom.toLowerCase()}. Cause possible : ${s.titre.toLowerCase()}.`}>Décrire ce bruit dans ma demande</Joindre>
      </form>
    </div>
  );
}
