"use client";

import { useState } from "react";

type Rect = [number, number, number, number];
export type Forme = { id: string; nom: string; titre: string; texte: string; piece: [number, number]; cote: string; meubles: [Rect, Rect, Rect]; frigo: [number, number]; evier: [number, number]; feu: [number, number] };

const rect = ([x, y, l, h]: Rect) => ({ x: `${x}px`, y: `${y}px`, width: `${l}px`, height: `${h}px` });
const point = ([x, y]: [number, number]) => ({ transform: `translate(${x}px, ${y}px)` });
const ecart = (a: [number, number], b: [number, number]) => Math.hypot(a[0] - b[0], a[1] - b[1]) / 100;

/** Cinq implantations au même endroit : les meubles se déplacent d'un plan à l'autre. */
export default function FormesCuisine({ formes }: { formes: Forme[] }) {
  const [i, setI] = useState(0);
  const f = formes[i];
  const trajet = (ecart(f.frigo, f.evier) + ecart(f.evier, f.feu) + ecart(f.feu, f.frigo)).toFixed(1).replace(".", ",");
  return (
    <div className="formes">
      <div className="formes-choix" role="group" aria-label="Choisir un plan de cuisine">
        {formes.map((x, k) => (
          <button key={x.id} type="button" aria-current={k === i ? "true" : undefined} onClick={() => setI(k)}>
            <svg viewBox="-6 -6 372 392" aria-hidden="true"><rect className="f-sol" width={x.piece[0]} height={x.piece[1]} />{x.meubles.map((m, j) => <rect key={j} x={m[0]} y={m[1]} width={m[2]} height={m[3]} className="f-meuble" />)}</svg>
            {x.nom}
          </button>
        ))}
      </div>
      <div className="formes-plan">
        <svg viewBox="-14 -10 452 406" role="img" aria-label={`Plan d’une ${f.titre.toLowerCase()}, ${f.cote}`}>
          <g style={{ transform: `translate(0, ${(386 - f.piece[1]) / 2}px)` }}>
          <rect className="f-sol" style={rect([0, 0, ...f.piece])} />
          {f.meubles.map((m, j) => <rect key={j} className="f-meuble" style={rect(m)} />)}
          <g className="f-cote">
            <path style={{ transform: `translate(${f.piece[0] + 24}px, 0) scaleY(${f.piece[1] / 100})` }} d="M0 0V100" vectorEffect="non-scaling-stroke" />
            <text style={{ transform: `translate(${f.piece[0] + 40}px, ${f.piece[1] / 2}px) rotate(90deg)` }}>{`${(f.piece[1] / 100).toFixed(2).replace(".", ",")} m`}</text>
          </g>
          <path className="f-triangle" style={{ d: `path("M${f.frigo.join(" ")}L${f.evier.join(" ")}L${f.feu.join(" ")}Z")` } as React.CSSProperties} d={`M${f.frigo.join(" ")}L${f.evier.join(" ")}L${f.feu.join(" ")}Z`} />
          <g className="f-point" style={point(f.frigo)}><rect x="-27" y="-27" width="54" height="54" /><path d="M0 -14V14M-12 -7L12 7M12 -7L-12 7" /></g>
          <g className="f-point" style={point(f.evier)}><rect x="-32" y="-21" width="64" height="42" rx="6" /><circle r="3.5" /></g>
          <g className="f-point" style={point(f.feu)}><rect x="-29" y="-25" width="58" height="50" rx="3" /><circle cx="-13" cy="-10" r="7" /><circle cx="13" cy="-10" r="9" /><circle cx="-13" cy="11" r="9" /><circle cx="13" cy="11" r="7" /></g>
          </g>
        </svg>
      </div>
      <div className="formes-texte" aria-live="polite">
        <h3 key={f.titre}>{f.titre}</h3>
        <p key={f.id}>{f.texte}</p>
        <dl>
          <div><dt>Il faut</dt><dd key={f.cote}>{f.cote}</dd></div>
          <div><dt>Trajet frigo, évier, plaque</dt><dd key={trajet}>{`${trajet} m`}</dd></div>
        </dl>
      </div>
    </div>
  );
}
