"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Choix, Curseur } from "@/components/Reglages";

const murs = [{ id: "plein", nom: "Béton, brique pleine ou pierre" }, { id: "creux", nom: "Brique creuse ou carreau de plâtre" }, { id: "placo", nom: "Placo" }, { id: "inconnu", nom: "Je ne sais pas" }] as const;
const conseils = {
  plein: ["Bâti-support mural", "Il se fixe au mur et au sol. C’est le montage le plus mince, quinze centimètres environ avec l’habillage.", 15],
  creux: ["Bâti-support autoportant", "La cloison ne tiendrait pas le poids. Le cadre s’appuie sur le sol par de larges pieds, le mur sert seulement à le caler.", 20],
  placo: ["Bâti-support autoportant", "Tout le poids descend dans le sol. Sur un plancher en bois, on ajoute un renfort sous les pieds.", 20],
  inconnu: ["On vérifie avant de choisir", "Frappez : un son sourd annonce un mur plein, un son creux une cloison. En cas de doute, l’autoportant convient partout.", 20],
} as const;
const E = 2.6, SOL = 440, MUR = 92;

/** Coupe de côté : le mur, le cadre, la cuvette et la place qui reste devant. */
export default function BatiWc() {
  const [mur, setMur] = useState<(typeof murs)[number]["id"]>("placo");
  const [prof, setProf] = useState(140);
  const [assise, setAssise] = useState(42);
  const [nom, texte, ep] = conseils[mur];
  const reste = prof - ep - 53;
  const xB = MUR + ep * E, xC = xB + 53 * E, fond = MUR + prof * E, yA = SOL - assise * E;
  const auto = mur !== "plein";
  return (
    <div className="planbain batiwc">
      <div className="planbain-vue">
        <svg viewBox="0 0 660 490" role="img" aria-label={`Coupe d’un WC suspendu. ${nom}. Assise à ${assise} cm, ${reste} cm libres devant.`}>
          <rect className={`bw-mur bw-mur--${mur}`} x="44" y="40" width="48" height="400" />
          {mur === "plein" && <path className="bw-traits" d={Array.from({ length: 10 }, (_, i) => `M44 ${80 + i * 40}h48M${i % 2 ? 60 : 76} ${40 + i * 40}v40`).join("")} />}
          {mur === "creux" && <path className="bw-traits" d={Array.from({ length: 8 }, (_, i) => `M44 ${90 + i * 50}h48M54 ${52 + i * 50}h28v26h-28Z`).join("")} />}
          {mur === "placo" && <path className="bw-traits" d="M54 40v400M82 40v400" />}
          {/* Cadre et réservoir */}
          <g className="bw-bati"><path d={`M${MUR + 8} ${SOL}V${SOL - 290}h${ep * E - 22}V${SOL}`} /><rect x={MUR + 9} y={SOL - 276} width={ep * E - 24} height="112" /><path className="bw-tuyau" d={`M${MUR + ep * E * 0.5} ${SOL - 164}V${yA + 28}H${xB + 6}M${xB + 10} ${yA + 66}H${MUR + ep * E * 0.5}V${SOL + 6}`} />{auto && <path className="bw-pied" d={`M${MUR + 2} ${SOL - 4}h${ep * E + 10}`} />}{!auto && <path className="bw-vis" d={`M60 ${SOL - 270}h${40}M60 ${SOL - 180}h40`} />}</g>
          <path className="bw-habillage" d={`M${xB - 8} ${SOL}V${SOL - 312}H${MUR}v-9H${xB + 4}V${SOL}Z`} />
          <rect className="bw-plaque" x={xB + 4} y={SOL - 262} width="5" height="54" />
          {/* Cuvette */}
          <g className="bw-cuvette" style={{ transform: `translate(${xB + 4}px, ${yA}px)` }}><path d="M0 10H128Q136 12 132 30Q118 74 64 86L0 92Z" /><path className="bw-abattant" d="M4 0H128q8 0 8 8H4Z" /></g>
          <path className="sold-carrelage" d={`M44 ${SOL}H640v12H44Z`} />
          <path className="bw-face" d={`M${fond} 40V${SOL}`} style={{ opacity: fond < 636 ? 1 : 0 }} />
          <g className="loft-cotes">
            <path d={`M${xC + 4} ${SOL - 14}H${fond}M${xC + 4} ${SOL - 20}v12M${fond} ${SOL - 20}v12`} /><text x={(xC + fond) / 2} y={SOL - 26} textAnchor="middle">{`${reste} cm`}</text>
            <path d={`M${xC + 24} ${yA}V${SOL - 46}M${xC + 18} ${yA}h12`} /><text x={xC + 34} y={yA + 14}>{`${assise} cm`}</text>
            <path d={`M${MUR} 470H${xB + 4}M${MUR} 464v12M${xB + 4} 464v12`} /><text x={xB + 14} y="477">{`${ep} cm`}</text>
          </g>
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        <Choix legende="Derrière le WC, le mur est en" options={murs} valeur={mur} choisir={setMur} />
        <Curseur nom="Profondeur de la pièce" valeur={prof} min={110} max={200} pas={5} affiche={`${prof} cm`} changer={setProf} />
        <Curseur nom="Hauteur de l’assise" valeur={assise} min={38} max={50} affiche={`${assise} cm`} changer={setAssise} />
        <div className="pb-verdict" aria-live="polite">
          <strong key={nom}>{nom}</strong><p key={texte}>{texte}</p>
          <p className="verdict-plus" key={reste}>{reste >= 60 ? `${reste} cm libres devant : confortable.` : reste >= 45 ? `${reste} cm libres devant : correct, une cuvette compacte aidera.` : `${reste} cm libres devant : trop juste. Il faut une cuvette compacte ou une porte qui s’ouvre vers l’extérieur.`}</p>
        </div>
        <Joindre message={`WC suspendu : mur ${murs.find((m) => m.id === mur)!.nom.toLowerCase()}, pièce de ${prof} cm de profondeur, assise à ${assise} cm.`} />
      </form>
    </div>
  );
}
