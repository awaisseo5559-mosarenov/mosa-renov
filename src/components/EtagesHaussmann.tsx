"use client";

import Link from "next/link";
import { useState } from "react";
import type { Etage } from "@/content/haussmannien";

const M = 110, SOL = 430, L = 620;
const un = (n: number) => n.toFixed(0);
/** Façade, de bas en haut : [identifiant, haut, hauteur] */
const FACADE: [string | null, number, number][] = [[null, 436, 84], [null, 384, 52], ["noble", 302, 82], ["courant", 226, 76], ["courant", 154, 72], ["balcon", 88, 66], ["toit", 22, 66]];
const TRAVEES = [34, 98, 162, 226];

const Facade = ({ actif, choisir }: { actif: string; choisir: (id: string) => void }) => (
  <svg viewBox="0 0 296 524" className="hau-facade" aria-hidden="true">
    <path className="hau-zinc" d="M22 88L42 30Q45 22 54 22H242Q251 22 254 30L274 88Z" />
    <path className="hau-pierre" d="M16 88H280V520H16Z" />
    {[62, 220].map((x) => <path key={x} className="hau-pierre" d={`M${x} 22V4h22v18`} />)}
    {FACADE.map(([id, y, h], i) => (
      <g key={i} className={`hau-etage${id === actif ? " hau-etage--actif" : ""}${id ? " hau-etage--choix" : ""}`} onClick={id ? () => choisir(id) : undefined}>
        {id !== "toit" ? <path className="hau-fond" d={`M16 ${y}H280V${y + h}H16Z`} /> : <path className="hau-fond" d="M22 88L42 30Q45 22 54 22H242Q251 22 254 30L274 88Z" />}
        {TRAVEES.map((x) => {
          if (i === 0) return <path key={x} className="hau-baie" d={`M${x - 4} 520V${y + 34}a20 20 0 0 1 44 0V520Z`} />;
          if (i === 1) return <rect key={x} className="hau-baie" x={x + 5} y={y + 14} width="26" height="28" />;
          if (id === "toit") return <g key={x}><path className="hau-lucarne" d={`M${x + 1} 80V46q17 -16 34 0V80Z`} /><rect className="hau-baie" x={x + 8} y="50" width="20" height="28" /></g>;
          return <g key={x}><rect className="hau-baie" x={x + 4} y={y + 13} width="28" height={h - 16} /><path className="hau-fin" d={`M${x + 18} ${y + 13}v${h - 16}M${x + 1} ${y + 9}h34`} />{id === "courant" && <path className="hau-fer" d={`M${x} ${y + h - 18}h36v15h-36zm6 0v15m6 -15v15m6 -15v15m6 -15v15m6 -15v15`} />}</g>;
        })}
        {(id === "noble" || id === "balcon") && <path className="hau-fer" d={`M10 ${y + h - 20}H286V${y + h - 2}H10Z${Array.from({ length: 33 }, (_, k) => `M${18 + k * 8} ${y + h - 20}v18`).join("")}`} />}
        {i > 0 && id !== "toit" && <path className="hau-corniche" d={`M${id === "noble" || id === "balcon" ? 8 : 13} ${y + h}H${id === "noble" || id === "balcon" ? 288 : 283}`} />}
      </g>
    ))}
  </svg>
);

/** Le visiteur choisit son étage, la pièce se redessine à l'échelle : hauteur, fenêtre, décor, balcon. */
export default function EtagesHaussmann({ etages }: { etages: Etage[] }) {
  const [id, setId] = useState(etages[0].id);
  const e = etages.find((x) => x.id === id)!;
  const haut = SOL - e.h * M;
  const fen = { y: `${haut + (e.pente ? 92 : e.riche ? 62 : 50)}px`, height: `${e.h * M - (e.pente ? 92 + 88 : e.riche ? 62 : 50)}px` };
  const virgule = (n: number, d = 2) => n.toFixed(d).replace(".", ",");
  const transform = `translateY(${haut}px)`;
  return (
    <div className="hau">
      <div className="hau-choix pastilles" role="radiogroup" aria-label="Votre étage">
        {etages.map((x) => <label key={x.id}><input type="radio" name="hau-etage" checked={x.id === id} onChange={() => setId(x.id)} /><span>{x.bouton}</span></label>)}
      </div>
      <div className="hau-dessins">
        <Facade actif={id} choisir={setId} />
        <svg viewBox={`0 0 ${L} 470`} className="hau-piece" role="img" aria-label={`Coupe d’une pièce au ${e.bouton} : ${virgule(e.h)} m sous plafond, à l’échelle d’une personne d’un mètre soixante-quinze`}>
          <rect className="hau-mur" x="56" width={L - 70} style={{ y: `${haut}px`, height: `${e.h * M}px` } as React.CSSProperties} />
          {/* Lambris bas et moulures de panneau */}
          <path className="hau-fin" d={`M56 ${SOL - 96}H${L - 14}M56 ${SOL - 14}H${L - 14}`} />
          <g className="hau-decor" style={{ opacity: e.riche ? 1 : 0 }}>
            {[[70, 74], [506, 86]].map(([x, l]) => <rect key={x} x={x} y={SOL - 296} width={l} height="184" />)}
            {[[70, 74], [506, 86]].map(([x, l]) => <rect key={x} x={x} y={SOL - 84} width={l} height="60" />)}
          </g>
          {/* Fenêtre */}
          <rect className="hau-ciel" x="372" width="112" style={fen as React.CSSProperties} />
          <g className="hau-rail" style={{ opacity: e.balcon === "aucun" ? 0 : 1 }}>
            <path d={`M${e.balcon === "filant" ? 372 : 378} ${SOL - 108}H${e.balcon === "filant" ? 484 : 478}${Array.from({ length: 10 }, (_, k) => `M${380 + k * 10.6} ${SOL - 108}v100`).join("")}`} />
            <path d={Array.from({ length: 5 }, (_, k) => `M${380 + k * 21.2} ${SOL - 58}a10.6 22 0 0 1 21 0a10.6 22 0 0 1 -21 0`).join("")} />
          </g>
          <rect className="hau-cadre" x="372" width="112" style={fen as React.CSSProperties} />
          <path className="hau-cadre" d="M428 0V1" vectorEffect="non-scaling-stroke" style={{ transform: `translateY(${fen.y}) scaleY(${parseFloat(fen.height)})` }} />
          {/* Cheminée et trumeau */}
          <g className="hau-decor" style={{ opacity: e.miroir ? 1 : 0, transform: e.miroir ? "none" : "translateY(20px)" }}>
            <rect className="hau-glace" x="202" width="120" style={{ y: `${haut + 62}px`, height: `${e.h * M - 62 - 124}px` } as React.CSSProperties} />
          </g>
          <g className="hau-decor" style={{ opacity: e.pente ? 0 : 1 }}>
            <path className="hau-marbre" d={`M186 ${SOL - 120}H338V${SOL - 108}H326V${SOL}H292V${SOL - 70}Q262 ${SOL - 92} 232 ${SOL - 70}V${SOL}H198V${SOL - 108}H186Z`} />
            <path className="hau-foyer" d={`M232 ${SOL}V${SOL - 70}Q262 ${SOL - 92} 292 ${SOL - 70}V${SOL}Z`} />
          </g>
          {/* Plafond : il descend avec l'étage */}
          <g className="hau-plafond" style={{ transform }}>
            <path className="hau-dalle" d={`M40 -22H${L}V0H40Z`} />
            <g style={{ opacity: e.riche ? 1 : 0 }}><path className="hau-staff" d={`M56 0H${L - 14}V14q-14 4 -18 16H78q-4 -12 -22 -16Z`} /><path className="hau-fin" d={Array.from({ length: 44 }, (_, k) => `M${84 + k * 11.4} 14v9`).join("") + `M56 34H${L - 14}`} /></g>
            <g style={{ opacity: !e.riche && !e.pente ? 1 : 0 }}><path className="hau-staff" d={`M56 0H${L - 14}V9q-8 2 -10 9H68q-2 -7 -12 -9Z`} /></g>
            <g className="hau-lustre" transform="translate(-173 0)" style={{ opacity: e.riche ? 1 : 0 }}><path d="M346 30V92M318 104Q346 128 374 104M326 92H366M318 104v-12M374 104v-12M346 92v24" /><path className="hau-bougies" d="M315 91h6v-10h-6zM343 91h6v-12h-6zM371 91h6v-10h-6z" /></g>
          </g>
          <path className="hau-rampant" style={{ opacity: e.pente ? 1 : 0 }} d={`M${L} ${SOL - 2.5 * M - 24}V${SOL - 118}H${L - 14}L356 ${SOL - 2.5 * M}V${SOL - 2.5 * M - 24}Z`} />
          {/* Parquet */}
          <path className="hau-sol" d={`M40 ${SOL}H${L}V${SOL + 20}H40Z`} />
          <path className="hau-fin" d={Array.from({ length: 28 }, (_, k) => `M${44 + k * 20.8} ${SOL + 20}l10 -20`).join("")} />
          {/* Une personne de 1,75 m */}
          <g className="hau-quelquun" transform={`translate(150 ${SOL - 1.75 * M}) scale(${(1.75 * M) / 175})`}>
            <circle cx="0" cy="12" r="11.5" /><path d="M-19 32Q0 22 19 32L24 92Q24 97 19 97L15 60L14 175H2L0 106L-2 175H-14L-15 60L-19 97Q-24 97 -24 92Z" />
          </g>
          <g className="hau-cote" style={{ transform: `translateY(${SOL}px)` }}>
            <path vectorEffect="non-scaling-stroke" style={{ transform: `scaleY(${-e.h * M})` }} d="M22 0V1" /><path d="M14 0h16" />
          </g>
          <path className="hau-cote-haut" style={{ transform }} d="M14 0h16" />
          <text className="hau-mesure" style={{ transform: `translate(10px, ${SOL - (e.h * M) / 2}px) rotate(-90deg)` }} key={e.h}>{`${virgule(e.h)} m`}</text>
        </svg>
      </div>
      <div className="hau-texte" aria-live="polite">
        <h3 key={e.titre}>{e.titre}</h3>
        <p key={e.id}>{e.texte}</p>
        <Link className="lien" href={e.chemin} key={e.chemin}>{e.lien}</Link>
        <dl>
          <div><dt>Sous plafond</dt><dd key={e.hauteur}>{e.hauteur}</dd></div>
          <div><dt>À peindre, pour une pièce de 20 m²</dt><dd key={`m${e.h}`}>{`${un(18 * e.h)} m² de murs`}</dd></div>
          <div><dt>À chauffer, pour la même pièce</dt><dd key={`v${e.h}`}>{`${un(20 * e.h)} m³ d’air`}</dd></div>
        </dl>
      </div>
    </div>
  );
}
