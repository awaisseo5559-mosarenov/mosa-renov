"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Choix } from "@/components/Reglages";

type Props = { etapes: { nom: string; texte: string; piege: string }[]; origines: { id: string; nom: string; texte: string }[] };
const vu = (ok: boolean, i = 0): React.CSSProperties => ({ opacity: ok ? 1 : 0, transform: ok ? "none" : "translateY(26px)", transitionDelay: ok ? `${i * 70}ms` : "0ms" });

/** Élévation de la cuisine, qui se monte étape par étape. 1 cm = 2 unités. */
export default function MontageCuisine({ etapes, origines }: Props) {
  const [n, setN] = useState(3);
  const [o, setO] = useState("ikea");
  const etape = etapes[n], origine = origines.find((x) => x.id === o)!;
  return (
    <div className="planbain montage">
      <div className="planbain-vue">
        <svg viewBox="0 0 680 520" role="img" aria-label={`Élévation d’une cuisine de trois mètres. Étape ${n + 1} : ${etape.nom}.`}>
          <rect className="mo-mur" width="680" height="480" />
          <g className="mo-laser" style={vu(n <= 1)}><path d="M0 298H680M340 0V480" /><text x="14" y="290">Niveau 90 cm</text></g>
          <g className="mo-reseaux" style={vu(n >= 1 && n < 4)}>
            <path className="mo-eau" d="M206 480V400M222 480V400" /><path className="mo-evac" d="M240 480V430" /><path className="mo-elec" d="M360 0V232M470 0V400M580 0V232M120 0V232M470 60H340V96" />
            {[[352, 232], [572, 232], [112, 232], [462, 400], [332, 96]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="16" height="16" />)}
          </g>
          <path className="mo-rail" d="M40 72H280M400 72H640" style={vu(n >= 2)} />
          {[40, 160, 400, 520].map((x, i) => <g key={x} className="mo-meuble" style={vu(n >= 2, i)}><rect x={x} y="62" width="120" height="144" /><path d={`M${x + (i % 2 ? 12 : 108)} 190v-26`} /></g>)}
          {[40, 160, 280, 400, 520].map((x, i) => <g key={x} className="mo-meuble mo-bas" style={vu(n >= 3, i)}><rect x={x} y="306" width="120" height="150" />{i === 2 ? null : i === 3 ? <path d={`M${x} 356h120M${x} 406h120M${x + 46} 330h28M${x + 46} 380h28M${x + 46} 430h28`} /> : <path d={`M${x + (i % 2 ? 12 : 108)} 322v26`} />}<path className="mo-pieds" d={`M${x + 12} 456v24M${x + 108} 456v24`} /></g>)}
          <rect className="mo-plinthe" x="40" y="458" width="600" height="22" style={vu(n >= 5)} />
          <rect className="mo-plan" x="34" y="296" width="612" height="11" style={vu(n >= 4)} />
          <g className="mo-evier" style={vu(n >= 4, 3)}><path d="M196 296v-40q0-14 14-14t14 14v6" /><path d="M170 300h92" /></g>
          <g style={vu(n >= 5)}>
            <path className="mo-carreaux" d={Array.from({ length: 5 }, (_, r) => `M40 ${214 + r * 16}H640` + Array.from({ length: 19 }, (_, k) => `M${40 + k * 32 + (r % 2) * 16} ${214 + r * 16}v16`).join("")).join("")} />
            <path className="mo-hotte" d="M290 150h100l12 34H278ZM316 0h48v150h-48Z" /><rect className="mo-four" x="288" y="324" width="104" height="92" /><path className="mo-poignee" d="M300 340h80" /><rect className="mo-plaque" x="290" y="291" width="100" height="6" />
          </g>
          <path className="sold-carrelage" d="M0 480H680v14H0Z" />
        </svg>
      </div>
      <div className="planbain-choix">
        <div className="montage-pas" role="group" aria-label="Étapes du montage">{etapes.map((e, i) => <button key={e.nom} type="button" aria-pressed={i === n} aria-label={`Étape ${i + 1} : ${e.nom}`} onClick={() => setN(i)}>{i + 1}</button>)}</div>
        <div className="pb-verdict montage-texte" aria-live="polite"><strong key={etape.nom}>{etape.nom}</strong><p key={etape.texte}>{etape.texte}</p><p className="verdict-plus" key={etape.piege}>{etape.piege}</p></div>
        <form onSubmit={(e) => e.preventDefault()}><Choix legende="Ma cuisine vient de" options={origines} valeur={o} choisir={setO} /></form>
        <p className="montage-origine" key={o} aria-live="polite">{origine.texte}</p>
        <Joindre message={`Pose de cuisine : ${origine.nom}.`}>Faire poser cette cuisine</Joindre>
      </div>
    </div>
  );
}
