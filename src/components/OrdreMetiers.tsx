"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";

const equipes = { demolition: "Démolition", maconnerie: "Maçonnerie", plomberie: "Plomberie", electricite: "Électricité", platrerie: "Plâtrerie", carrelage: "Carrelage", peinture: "Peinture", parquet: "Parquet" } as const;
type Id = keyof typeof equipes;
const BON = Object.keys(equipes) as Id[];
const DEPART: Id[] = ["peinture", "demolition", "electricite", "parquet", "platrerie", "maconnerie", "carrelage", "plomberie"];

// [doit passer avant, doit passer après, ce qui arrive sinon]
const regles: [Id, Id, string][] = [
  ["demolition", "maconnerie", "Le maçon attend devant une cloison qui n’est pas encore tombée. Sa poutre reste sur le trottoir."],
  ["demolition", "plomberie", "Les tuyaux neufs traversent une cloison que l’on abat la semaine suivante."],
  ["demolition", "electricite", "Les câbles neufs passent dans un mur que l’on démolit ensuite."],
  ["demolition", "platrerie", "On casse à côté de plaques neuves. Elles se fissurent aux angles."],
  ["demolition", "carrelage", "Un carreau neuf reçoit une brique. Il faut en retrouver du même lot."],
  ["demolition", "peinture", "La poussière de démolition se colle dans la peinture fraîche. On ponce, on recommence."],
  ["demolition", "parquet", "Les gravats rayent un parquet posé depuis trois jours."],
  ["maconnerie", "plomberie", "La poutre doit passer exactement là où sont les tuyaux neufs."],
  ["maconnerie", "electricite", "Le mur que l’on ouvre emporte trois prises neuves."],
  ["maconnerie", "platrerie", "Les vibrations fendent les joints des cloisons neuves."],
  ["maconnerie", "carrelage", "Le ciment frais tache les joints. Certains ne repartent pas."],
  ["maconnerie", "peinture", "Le maçon laisse des traces grises sur un mur fini. Le peintre revient."],
  ["maconnerie", "parquet", "L’humidité du mortier fait gonfler les lames."],
  ["plomberie", "platrerie", "Le plaquiste a tout fermé. On rouvre la cloison pour faire passer l’eau."],
  ["plomberie", "carrelage", "Il faut casser deux carreaux pour sortir l’arrivée du robinet."],
  ["plomberie", "peinture", "Une trappe de plus, une saignée de plus, et un mur à repeindre."],
  ["plomberie", "parquet", "L’évacuation passe sous le parquet que l’on vient de poser."],
  ["electricite", "platrerie", "On creuse des rainures dans un mur lissé la veille."],
  ["electricite", "carrelage", "La prise tombe au milieu d’un carreau déjà collé."],
  ["electricite", "peinture", "Les rainures traversent la peinture. Tout le mur est à refaire."],
  ["electricite", "parquet", "L’escabeau et les gravats passent sur le bois fini."],
  ["platrerie", "carrelage", "Le carreleur a collé sur un mur que l’on devait doubler."],
  ["platrerie", "peinture", "Le peintre a fini, puis on ponce les joints. Il revient tout reprendre."],
  ["platrerie", "parquet", "Le plâtre sèche en rendant son eau. Le parquet la boit et se soulève."],
  ["carrelage", "peinture", "La scie à eau projette de la boue sur des murs terminés."],
  ["carrelage", "parquet", "Le niveau du carrelage change. Le parquet arrive trop haut à la porte."],
  ["peinture", "parquet", "Il faut tout couvrir, et une seule goutte suffit."],
];

/** Huit équipes à remettre dans l'ordre : chaque erreur est un métier qui revient. */
export default function OrdreMetiers() {
  const [ordre, setOrdre] = useState(DEPART);
  const [vue, setVue] = useState(0);
  const rang = (i: Id) => ordre.indexOf(i);
  const fautes = regles.filter(([a, b]) => rang(a) > rang(b)), n = fautes.length;
  const f = n ? fautes[vue % n] : null;
  const bouger = (i: Id, d: number) => {
    const p = rang(i), q = p + d, o = [...ordre];
    [o[p], o[q]] = [o[q], o[p]];
    setOrdre(o); setVue(0);
  };
  return (
    <div className="planbain chef">
      <ol className="chef-file" aria-label="Ordre de passage des équipes">
        {BON.map((i) => {
          const p = rang(i), mal = f && (f[0] === i || f[1] === i);
          return (
            <li key={i} className={mal ? "mal" : undefined} style={{ "--p": p } as React.CSSProperties} aria-label={`${equipes[i]}, position ${p + 1}`}>
              <b>{p + 1}</b><span>{equipes[i]}</span>
              <button type="button" disabled={!p} onClick={() => bouger(i, -1)} aria-label={`Faire passer ${equipes[i].toLowerCase()} plus tôt`}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 13l6-6 6 6" /></svg></button>
              <button type="button" disabled={p === 7} onClick={() => bouger(i, 1)} aria-label={`Faire passer ${equipes[i].toLowerCase()} plus tard`}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 7l6 6 6-6" /></svg></button>
            </li>
          );
        })}
      </ol>
      <div className="planbain-choix">
        <div className="pb-verdict" aria-live="polite">
          <strong key={n} className={n ? "non" : "oui"}>{n === 0 ? "Personne ne revient" : n === 1 ? "Un dernier retour" : `${n} retours sur le chantier`}</strong>
          {f ? <p key={f[0] + f[1]}><b>{equipes[f[1]]} avant {equipes[f[0]].toLowerCase()}.</b> {f[2]}</p> : <p key="ok">Du plus lourd au plus fragile : chaque équipe trouve la place nette et ne repasse pas. C’est exactement ce planning que vous recevez avant de signer.</p>}
        </div>
        <div className="chef-actions">
          {n > 1 && <button type="button" className="chef-lien" onClick={() => setVue(vue + 1)}>Voir une autre erreur</button>}
          <button type="button" className="chef-lien" onClick={() => { setOrdre(n ? BON : DEPART); setVue(0); }}>{n ? "Montrer le bon ordre" : "Tout mélanger"}</button>
        </div>
        <Joindre message="Plusieurs corps de métier à coordonner, je voudrais recevoir un planning.">Recevoir mon planning</Joindre>
      </div>
    </div>
  );
}
