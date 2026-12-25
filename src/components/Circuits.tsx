"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Choix } from "@/components/Reglages";

type C = { id: string; nom: string; titre: string; texte: string };
const chemins: Record<string, string> = {
  plat: "M65 -8V66H185V150H300V220H420", assiette: "M520 400V330H395V395H330", dechet: "M270 440H120V330H60V470", client: "M700 330H600V180H540",
};
const zones = [
  ["Livraison", 0, 0, 120, 120], ["Chambre froide", 120, 0, 130, 120], ["Préparation", 120, 120, 250, 90], ["Cuisson", 120, 210, 250, 80], ["Plonge", 190, 350, 180, 110], ["Poubelles", 0, 350, 120, 110], ["Vestiaires", 0, 120, 120, 170], ["Passe", 370, 210, 36, 80],
] as const;

/** Plan d'un petit restaurant, avec un circuit à la fois. */
export default function Circuits({ liste }: { liste: C[] }) {
  const [id, setId] = useState("plat");
  const c = liste.find((x) => x.id === id)!;
  return (
    <div className="planbain circuits">
      <div className="planbain-vue">
        <svg viewBox="-12 -16 724 500" role="img" aria-label={`Plan d’un restaurant. Circuit suivi : ${c.nom}. ${c.texte}`}>
          <rect className="pb-sol" width="700" height="460" /><rect className="ci-cuisine" width="370" height="460" />
          {zones.map(([nom, x, y, l, h]) => <g key={nom} className={`ci-zone ci-zone--${nom.toLowerCase().split(" ")[0]}`}><rect x={x} y={y} width={l} height={h} />{nom === "Passe" ? <text transform={`translate(${x + 18} ${y + 40}) rotate(-90)`}>{nom}</text> : <text x={x + l / 2} y={nom === "Livraison" ? 98 : nom === "Chambre froide" ? 26 : nom === "Préparation" ? y + 70 : nom === "Cuisson" ? y + 62 : nom === "Plonge" || nom === "Poubelles" ? y + 86 : y + h / 2}>{nom}</text>}</g>)}
          <path className="ci-feux" d="M150 222h24v24h-24ZM180 222h24v24h-24ZM210 222h24v24h-24ZM240 222h24v24h-24Z" />
          {[[450, 50], [540, 50], [630, 50], [450, 130], [630, 130], [470, 400], [560, 400], [470, 300]].map(([x, y]) => <g key={`${x}${y}`} className="ci-table"><rect x={x - 19} y={y - 15} width="38" height="30" rx="3" /><circle cx={x - 29} cy={y} r="7" /><circle cx={x + 29} cy={y} r="7" /></g>)}
          <g className="ci-table"><rect x="620" y="370" width="80" height="90" /><text x="660" y="420">WC</text></g>
          <path className="pb-mur" d="M100 0H700V290M700 365V460H0V130M0 100V0H30" /><path className="pb-mur ci-cloison" d="M370 0V205M370 295V345M370 440V460M0 290H60M110 290H370" />
          <g key={id} className={`ci-trace ci-trace--${id}`}><path d={chemins[id]} pathLength="100" /><circle r="11"><animateMotion dur="3.6s" repeatCount="indefinite" path={chemins[id]} calcMode="linear" /></circle></g>
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        <Choix legende="Je suis" options={liste} valeur={id} choisir={setId} />
        <div className="pb-verdict" aria-live="polite"><strong key={c.titre}>{c.titre}</strong><p key={c.texte}>{c.texte}</p></div>
        <Joindre message="Restaurant : je voudrais un avis sur le plan de la cuisine et de la salle.">Faire relire mon plan</Joindre>
      </form>
    </div>
  );
}
