"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Choix } from "@/components/Reglages";
import type { PlanEau } from "@/content/salle-d-eau";

/** Six plans à la même échelle ; les appareils glissent d'un plan à l'autre. */
export default function PetitsPlans({ liste }: { liste: PlanEau[] }) {
  const [id, setId] = useState(liste[3].id);
  const p = liste.find((x) => x.id === id)!;
  const x0 = Math.round((250 - p.l) / 2), y0 = Math.round((270 - p.h) / 2);
  const { porte: d } = p, bas = d.cote === "bas";
  const trou = bas ? `M${d.a + d.l} ${p.h}H${p.l}V0H0V${p.h}H${d.a}` : `M${p.l} ${d.a + d.l}V${p.h}H0V0H${p.l}V${d.a}`;
  const battant = d.coulisse ? `M${d.a - d.l + 8} ${p.h + 5}h${d.l}` : bas ? `M${d.a} ${p.h}v${d.l}A${d.l} ${d.l} 0 0 0 ${d.a + d.l} ${p.h}` : `M${p.l} ${d.a}h${d.l}A${d.l} ${d.l} 0 0 1 ${p.l} ${d.a + d.l}`;
  return (
    <div className="planbain petits">
      <div className="planbain-vue">
        <svg viewBox="-10 -14 360 350" role="img" aria-label={`Plan : ${p.nom}, ${p.l} sur ${p.h} cm. ${p.texte}`}>
          <g style={{ transform: `translate(${x0}px, ${y0}px)` }}>
            <rect className="pb-sol" style={{ width: `${p.l}px`, height: `${p.h}px` } as React.CSSProperties} />
            {(["bain", "wc", "eau"] as const).map((k) => {
              const m = p.meubles.find((x) => x.id === k);
              return (
                <g key={k} className={`petits-${k}`} style={{ transform: `translate(${m?.x ?? p.l / 2}px, ${m?.y ?? 0}px)`, opacity: m ? 1 : 0 }}>
                  {m && <>
                    <rect width={m.l} height={m.h} />
                    {k === "bain" && <><path d={`M0 0L${m.l / 2} ${m.h / 2}L${m.l} 0M0 ${m.h}L${m.l / 2} ${m.h / 2}L${m.l} ${m.h}`} /><circle cx={m.l / 2} cy={m.h / 2} r="4" /></>}
                    {k === "wc" && (m.h > m.l ? <ellipse cx={m.l / 2} cy={m.h * 0.64} rx={m.l * 0.44} ry={m.h * 0.34} /> : <ellipse cx={m.l * 0.62} cy={m.h / 2} rx={m.l * 0.36} ry={m.h * 0.44} />)}
                    {k === "eau" && <ellipse cx={m.l / 2} cy={m.h / 2} rx={m.l * 0.34} ry={m.h * 0.3} />}
                    {m.nom && <text x={m.l / 2} y={k === "bain" ? m.h - 12 : m.h / 2} fontSize={m.l < 50 ? 9.5 : 12}>{m.nom}</text>}
                  </>}
                </g>
              );
            })}
            {p.id === "pente" && <path className="petits-pente" d="M0 78H118" />}
            {p.id === "pmr" && <path className="petits-libre" d="M58 100h80v84h-80ZM98 142m-20 0a20 20 0 1 0 40 0a20 20 0 1 0 -40 0" />}
            <path className="pb-mur" d={trou} /><path className={d.coulisse ? "petits-coulisse" : "pb-porte"} d={battant} />
            <g className="pb-cotes"><text x={p.l / 2} y="-12">{p.l}</text><text x="0" y="0" transform={`translate(-12 ${p.h / 2}) rotate(-90)`}>{p.h}</text></g>
          </g>
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        <Choix legende="Votre pièce" options={liste} valeur={id} choisir={setId} />
        <div className="pb-verdict" aria-live="polite"><strong key={p.titre}>{p.titre}</strong><p key={p.texte}>{p.texte}</p></div>
        <Joindre surface={Math.max(1, Math.round((p.l * p.h) / 10000))} message={`Petite pièce d’eau : ${p.nom.toLowerCase()}, plan de ${p.l} × ${p.h} cm.`}>Joindre ce plan à ma demande</Joindre>
      </form>
    </div>
  );
}
