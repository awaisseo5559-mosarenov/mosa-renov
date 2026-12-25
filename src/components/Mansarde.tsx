"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Curseur, fr } from "@/components/Reglages";

const M = 116, SOL = 440, X = 70;

/** Pièce sous un toit à 45° : seules les parties à plus de 1,80 m comptent. */
export default function Mansarde() {
  const [larg, setLarg] = useState(2.9);
  const [long, setLong] = useState(4);
  const [bas, setBas] = useState(1.2);
  const [haut, setHaut] = useState(2.4);
  const p180 = Math.max(0, 1.8 - bas), p220 = Math.max(0, 2.2 - bas), pente = Math.max(0, haut - bas);
  const surface = haut < 1.8 ? 0 : Math.max(0, larg - p180) * long;
  const pleine = haut < 2.2 ? 0 : Math.max(0, larg - p220) * long;
  const debut = Math.max(p180, 0), finPente = Math.min(pente, larg);
  const coupe = Math.max(0, finPente - debut) * (Math.max(1.8, bas) + Math.min(haut, bas + finPente)) / 2 + Math.max(0, larg - Math.max(finPente, debut)) * haut;
  const volume = haut < 1.8 ? 0 : coupe * long;
  const ok = pleine >= 9 || volume >= 20;
  const titre = ok ? "Elle peut se louer" : surface >= 7 ? "Il manque un peu de place" : "Trop petite pour être louée";
  const texte = ok
    ? `${pleine >= 9 ? "Elle offre au moins 9 m² sous 2,20 m." : "Elle atteint les 20 m³ de volume habitable."} Reste à vérifier l’équipement et le classement énergie.`
    : "Deux pistes : supprimer un faux plafond pour gagner de la hauteur, ou réunir la chambre avec sa voisine.";
  const x = (m: number) => (X + m * M).toFixed(1), y = (m: number) => (SOL - m * M).toFixed(1);
  return (
    <div className="planbain mans">
      <div className="planbain-vue">
        <svg viewBox={`${(-(620 - 2 * X - larg * M) / 2 - 20).toFixed(0)} 30 660 470`} role="img" aria-label={`Coupe de la chambre : ${fr(surface)} m² habitables et ${fr(volume)} m³. ${titre}.`}>
          <path className="mans-toit" d={`M${X - 46} ${SOL}V${+y(bas) - 8}L${x(finPente)} ${+y(bas + finPente) - 34}H${+x(larg) + 34}V${SOL}Z`} />
          <path className="mans-piece" d={`M${X} ${SOL}V${y(bas)}L${x(finPente)} ${y(Math.min(haut, bas + finPente))}H${x(larg)}V${SOL}Z`} />
          <path className="mans-perdu" d={`M${X} ${SOL}V${y(bas)}L${x(Math.min(p180, larg))} ${y(Math.min(1.8, bas + larg))}V${SOL}Z`} style={{ opacity: p180 > 0 ? 1 : 0 }} />
          <path className="mans-ligne" d={`M${X - 46} ${y(1.8)}H${+x(larg) + 34}`} />
          <text x={+x(larg) + 44} y={+y(1.8) + 6}>1,80 m</text>
          <g className="mans-lit"><rect x={+x(larg) - 96} y={SOL - 40} width="86" height="24" /><rect x={+x(larg) - 96} y={SOL - 16} width="86" height="16" /></g>
          <g className="loft-corps" style={{ transform: `translateX(${(X + Math.min(larg - 1, p180 + 0.35) * M).toFixed(1)}px)` }}><circle cx="0" cy={SOL - 1.62 * M} r="14" /><path d={`M-18 ${SOL - 1.45 * M}h36l5 62h-11l-3 ${(1.45 * M - 62).toFixed(1)}h-18l-3 ${(62 - 1.45 * M).toFixed(1)}h-11Z`} /></g>
          <path className="mans-sol" d={`M${X - 46} ${SOL + 5}H${+x(larg) + 34}`} />
          <g className="loft-cotes"><path d={`M${X} 470H${x(larg)}M${X} 464v12M${x(larg)} 464v12`} /><text x={(X + (larg * M) / 2).toFixed(1)} y="494" textAnchor="middle">{`${fr(larg)} m`}</text></g>
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        <Curseur nom="Largeur sous la pente" valeur={larg} min={1.8} max={4.2} pas={0.1} affiche={`${fr(larg)} m`} changer={setLarg} />
        <Curseur nom="Longueur" valeur={long} min={2} max={6} pas={0.1} affiche={`${fr(long)} m`} changer={setLong} />
        <Curseur nom="Hauteur du mur bas" valeur={bas} min={0} max={2.2} pas={0.1} affiche={`${fr(bas)} m`} changer={setBas} />
        <Curseur nom="Hauteur du plafond" valeur={haut} min={2.2} max={3} pas={0.1} affiche={`${fr(haut)} m`} changer={setHaut} />
        <div className={`pb-verdict ${ok ? "" : "pb-verdict--non"}`} aria-live="polite">
          <strong key={titre}>{titre}</strong>
          <p className="verdict-plus" key={`${surface}${volume}`}>{`${fr(surface)} m² habitables, ${fr(volume)} m³`}</p>
          <p key={texte}>{texte}</p>
        </div>
        <Joindre surface={Math.max(1, Math.round(surface))} message={`Chambre de bonne : ${fr(surface)} m² habitables, ${fr(volume)} m³, mur bas de ${fr(bas)} m.`} />
      </form>
    </div>
  );
}
