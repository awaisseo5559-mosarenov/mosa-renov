"use client";

import { useState } from "react";

type Jour = { nom: string; metier: string; texte: string };
const semaine = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"];

/** Le calendrier du chantier : un jour à la fois. */
export default function QuinzeJours({ jours }: { jours: Jour[] }) {
  const [j, setJ] = useState(0);
  const jour = jours[j];
  return (
    <div className="quinze">
      <div className="quinze-cal" role="group" aria-label="Choisir un jour de chantier">
        {semaine.map((s) => <span key={s} className="quinze-nom" aria-hidden="true">{s.slice(0, 3)}</span>)}
        {jours.map((x, i) => (
          <button key={x.nom} type="button" aria-pressed={i === j} className={i < j ? "fait" : undefined} onClick={() => setJ(i)} aria-label={`Jour ${i + 1}, ${semaine[i % 5]} : ${x.nom}`}>{i + 1}</button>
        ))}
      </div>
      <div className="quinze-fiche" aria-live="polite">
        <p key={`s${j}`}>{`${semaine[j % 5]}, semaine ${Math.floor(j / 5) + 1}`}</p>
        <h3 key={jour.nom}>{jour.nom}</h3>
        <p className="quinze-metier" key={`m${j}`}>{jour.metier}</p>
        <p key={jour.texte}>{jour.texte}</p>
        <div className="quinze-suite">
          <button type="button" onClick={() => setJ(j - 1)} disabled={j === 0}>Veille</button>
          <button type="button" onClick={() => setJ(j + 1)} disabled={j === jours.length - 1}>Lendemain</button>
        </div>
      </div>
    </div>
  );
}
