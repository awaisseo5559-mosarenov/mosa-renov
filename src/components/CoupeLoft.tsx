"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Curseur, fr } from "@/components/Reglages";

const M = 78, SOL = 470, G = 40, D = 640;

function conclure(h: number) {
  if (h < 3.2) return { titre: "Un seul niveau", texte: "La mezzanine serait trop basse, dessus comme dessous. On garde le volume et l’on gagne de la place avec une verrière et des rangements jusqu’au plafond.", haut: 0 };
  if (h < 4.2) return { titre: "Un lit en hauteur", texte: "On tient debout en bas et l’on s’assoit en haut. Parfait pour un lit ou un coin lecture. Cette surface ne compte pas comme habitable, car il y a moins de 1,80 m au-dessus.", haut: h - 2.2 };
  if (h < 5) return { titre: "Une vraie pièce en haut", texte: "On marche debout sur la mezzanine. Elle compte dans la surface habitable, donc aussi dans les démarches.", haut: h - 2.3 };
  return { titre: "Deux niveaux complets", texte: "De quoi faire deux étages confortables. On laisse un vide sur le séjour pour garder l’impression d’atelier, et la lumière descend jusqu’au sol.", haut: h - 2.6 };
}

export default function CoupeLoft() {
  const [h, setH] = useState(4.4);
  const [s, setS] = useState(70);
  const v = conclure(h);
  const plafond = SOL - h * M;
  const dalle = v.haut ? plafond + v.haut * M : SOL - 2.2 * M;
  const etage = v.haut ? Math.round(s * 0.4) : 0;
  return (
    <div className="planbain loft">
      <div className="planbain-vue">
        <svg viewBox="0 0 724 500" role="img" aria-label={`Coupe d’un loft de ${fr(h)} m sous plafond. ${v.titre}.`}>
          <rect className="loft-air" x={G} y={plafond.toFixed(1)} width={D - G} height={(h * M).toFixed(1)} />
          <g className="loft-baie" style={{ transform: `translateY(${plafond.toFixed(1)}px)` }}>
            <rect x="400" y="26" width="212" height={(h * M - 96).toFixed(1)} />
            <path d={[442.4, 484.8, 527.2, 569.6].map((x) => `M${x} 26v${(h * M - 96).toFixed(1)}`).join("") + Array.from({ length: Math.max(1, Math.floor((h * M - 96) / 52)) }, (_, i) => `M400 ${78 + i * 52}h212`).join("")} />
          </g>
          <g className="loft-mezz" style={{ transform: `translateY(${dalle.toFixed(1)}px)`, opacity: v.haut ? 1 : 0 }}>
            <rect x={G} y="0" width="262" height="15" />
            <path className="loft-garde" d="M302 0v-74M40 -74h262M76 -74v74M112 -74v74M148 -74v74M184 -74v74M220 -74v74M256 -74v74" />
            <path className="loft-marches" d={`M302 8L${302 + 96} ${(SOL - dalle).toFixed(1)}M318 8L${302 + 112} ${(SOL - dalle).toFixed(1)}`} />
            <g className="loft-lit"><rect x="58" y="-34" width="152" height="34" /><rect x="58" y="-62" width="9" height="62" /><rect x="72" y="-46" width="38" height="13" /></g>
          </g>
          <g className="loft-meubles">
            <rect x="60" y={SOL - 70} width="128" height="70" /><path d={`M60 ${SOL - 70}h134M124 ${SOL - 70}v70`} />
            <rect x="452" y={SOL - 34} width="124" height="34" /><rect x="452" y={SOL - 62} width="14" height="62" />
          </g>
          <g className="loft-corps"><circle cx="236" cy={SOL - 122} r="11" /><path d={`M222 ${SOL - 106}h28l4 46h-9l-2 60h-14l-2 -60h-9Z`} /></g>
          <path className="loft-murs" d={`M${G} ${SOL}V${plafond.toFixed(1)}H${D}V${SOL}`} /><path className="loft-sol" d={`M16 ${SOL + 5}H646`} />
          <g className="loft-cotes">
            <path d={`M656 ${SOL}V${plafond.toFixed(1)}M650 ${SOL}h12M650 ${plafond.toFixed(1)}h12`} />
            <text x="720" y={((SOL + plafond) / 2).toFixed(1)} textAnchor="end">{`${fr(h)} m`}</text>
            {v.haut > 0 && <text x="290" y={(dalle - v.haut * M + 24).toFixed(1)} textAnchor="end">{`${fr(v.haut)} m`}</text>}
          </g>
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        <Curseur nom="Hauteur sous plafond" valeur={h} min={2.6} max={5.8} pas={0.1} affiche={`${fr(h)} m`} changer={setH} />
        <Curseur nom="Surface au sol" valeur={s} min={30} max={200} pas={5} affiche={`${s} m²`} changer={setS} />
        <div className="pb-verdict" aria-live="polite">
          <strong key={v.titre}>{v.titre}</strong>
          <p key={v.texte}>{v.texte}</p>
          <p className="verdict-plus" key={etage}>{etage ? `Environ ${etage} m² de plus en couvrant 40 % du plateau.` : `${s} m² d’un seul tenant, à découper avec légèreté.`}</p>
        </div>
        <Joindre surface={s} message={`Loft : ${s} m², ${fr(h)} m sous plafond, ${v.titre.toLowerCase()}.`} />
      </form>
    </div>
  );
}
