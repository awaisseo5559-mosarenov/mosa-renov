"use client";

import { useId } from "react";

/** Les deux commandes de tous les outils : un choix et un curseur. */
export function Choix<T extends string>({ legende, options, valeur, choisir }: { legende: string; options: readonly { id: T; nom: string }[]; valeur: T; choisir: (v: T) => void }) {
  const nom = useId();
  return (
    <fieldset className="reglage">
      <legend>{legende}</legend>
      <div className="pastilles">{options.map((o) => <label key={o.id}><input type="radio" name={nom} checked={valeur === o.id} onChange={() => choisir(o.id)} /><span>{o.nom}</span></label>)}</div>
    </fieldset>
  );
}

export function Curseur({ nom, valeur, min, max, pas = 1, affiche, changer }: { nom: string; valeur: number; min: number; max: number; pas?: number; affiche: string; changer: (n: number) => void }) {
  const id = useId();
  return (
    <div className="surface surface--papier">
      <label htmlFor={id}>{nom}</label>
      <output htmlFor={id} key={affiche}>{affiche}</output>
      <input id={id} type="range" min={min} max={max} step={pas} value={valeur} onChange={(e) => changer(+e.target.value)} style={{ "--v": (valeur - min) / (max - min) } as React.CSSProperties} />
    </div>
  );
}

/** Plusieurs réponses possibles. */
export function Cases<T extends string>({ legende, options, valeurs, changer }: { legende: string; options: readonly { id: T; nom: string }[]; valeurs: T[]; changer: (v: T[]) => void }) {
  return (
    <fieldset className="reglage">
      <legend>{legende}</legend>
      <div className="pastilles pastilles--cases">{options.map((o) => <label key={o.id}><input type="checkbox" checked={valeurs.includes(o.id)} onChange={() => changer(valeurs.includes(o.id) ? valeurs.filter((x) => x !== o.id) : [...valeurs, o.id])} /><span>{o.nom}</span></label>)}</div>
    </fieldset>
  );
}

export const fr = (n: number, d = 1) => n.toFixed(d).replace(".", ",").replace(/,0+$/, "");
