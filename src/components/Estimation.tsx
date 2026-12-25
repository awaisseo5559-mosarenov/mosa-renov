"use client";

import { useState } from "react";
import MonBudget from "@/components/MonBudget";
import { prix } from "@/content/accueil";

/** Accueil : un niveau de travaux, une surface, un budget. Le résultat est une durée, jamais un prix. */
export default function Estimation() {
  const [surface, setSurface] = useState(60);
  const [niveau, setNiveau] = useState(1);
  const n = prix.niveaux[niveau];

  return (
    <div className="estimation">
      <fieldset>
        <legend>Que voulez-vous faire ?</legend>
        {prix.niveaux.map((x, i) => (
          <label key={x.id} className={i === niveau ? "choisi" : undefined}>
            <input type="radio" name="niveau" id={`niveau-${x.id}`} checked={i === niveau} onChange={() => setNiveau(i)} />
            <strong>{x.nom}</strong>
            <span>{x.detail}</span>
          </label>
        ))}
      </fieldset>
      <div className="surface">
        <label htmlFor="surface">Surface</label>
        <output htmlFor="surface" key={surface}>{`${surface}\u00a0m²`}</output>
        <input id="surface" type="range" min={9} max={200} value={surface} onChange={(e) => setSurface(Number(e.target.value))} style={{ "--v": (surface - 9) / 191 } as React.CSSProperties} />
      </div>
      <p className="resultat" aria-live="polite"><span key={n.id}>{`Comptez ${n.duree} de chantier.`}</span></p>
      <MonBudget sujet={`${n.nom.toLowerCase()}, ${surface} m²`} surface={surface} bouton="Voir ce que l’on peut faire" />
    </div>
  );
}
