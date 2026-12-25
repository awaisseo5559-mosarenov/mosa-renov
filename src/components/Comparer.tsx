"use client";

import Link from "next/link";
import { useState } from "react";
import MonBudget from "@/components/MonBudget";
import type { Lieu } from "@/content/interieur";


/** Les niveaux de travaux d'un même logement, comparés en durée, sur la même échelle. */
export default function Comparer({ lieux }: { lieux: Lieu[] }) {
  const [id, setId] = useState(lieux[0].id);
  const [surface, setSurface] = useState(lieux[0].surface[2]);
  const [rang, setRang] = useState(1);
  const lieu = lieux.find((l) => l.id === id)!;
  const [min, max] = lieu.surface;
  const i = Math.min(rang, lieu.niveaux.length - 1);
  const n = lieu.niveaux[i];
  const plafond = 39;
  const changer = (l: Lieu) => { setId(l.id); setSurface(l.surface[2]); };

  return (
    <div className="compa">
      <form onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend>Votre logement</legend>
          <div className="pastilles">{lieux.map((l) => <label key={l.id}><input type="radio" name="compa-lieu" checked={l.id === id} onChange={() => changer(l)} /><span>{l.nom}</span></label>)}</div>
        </fieldset>
        <div className="surface surface--papier">
          <label htmlFor="compa-surface">Surface</label>
          <output htmlFor="compa-surface" key={surface}>{`${surface} m²`}</output>
          <input id="compa-surface" type="range" min={min} max={max} step={1} value={surface} onChange={(e) => setSurface(+e.target.value)} style={{ "--v": (surface - min) / (max - min) } as React.CSSProperties} />
        </div>
        <fieldset className="compa-niveaux">
          <legend>Niveau de travaux</legend>
          {lieu.niveaux.map((x, k) => {
            const bas = x.semaines[0] / plafond, haut = x.semaines[1] / plafond;
            return (
              <label key={x.nom}>
                <input type="radio" name="compa-niveau" checked={k === i} onChange={() => setRang(k)} />
                <span className="compa-nom">{x.nom}</span>
                <span className="compa-prix" key={id}>{x.duree}</span>
                <span className="compa-barre" aria-hidden="true"><i style={{ left: `${(bas * 100).toFixed(2)}%`, width: `${((haut - bas) * 100).toFixed(2)}%` }} /></span>
              </label>
            );
          })}
        </fieldset>
      </form>
      <div className="compa-resultat" aria-live="polite">
        <p key={`t${id}${i}`}>{`${lieu.nom} de ${surface} m², ${n.nom.toLowerCase()}`}</p>
        <strong key={n.duree + id}>{n.duree}</strong>
        <dl>
          <div><dt>Accord</dt><dd key={n.accord}>{n.accord}</dd></div>
          <div><dt>Pour payer moins</dt><dd key={n.economie}>{n.economie}</dd></div>
        </dl>
        <MonBudget sujet={`${lieu.nom.toLowerCase()} de ${surface} m², ${n.nom.toLowerCase()}`} surface={surface} />
        <Link href={lieu.chemin} key={lieu.chemin}>{lieu.lien}</Link>
      </div>
    </div>
  );
}
