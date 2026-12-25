"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Choix, Curseur } from "@/components/Reglages";

const preparations = [{ id: "c", nom: "Rebouchage seul (C)", relief: 4.2 }, { id: "b", nom: "Une passe d’enduit (B)", relief: 1.5 }, { id: "a", nom: "Enduit complet (A)", relief: 0.2 }] as const;
const aspects = [{ id: "mat", nom: "Mat", brille: 0.7 }, { id: "velours", nom: "Velours", brille: 1 }, { id: "satine", nom: "Satiné", brille: 1.5 }] as const;

/** Un mur éclairé de côté. Le relief est calculé par un vrai filtre d'éclairage, pas dessiné. */
export default function LumiereRasante() {
  const [heure, setHeure] = useState(17);
  const [p, setP] = useState<(typeof preparations)[number]["id"]>("c");
  const [a, setA] = useState<(typeof aspects)[number]["id"]>("velours");
  const prep = preparations.find((x) => x.id === p)!, aspect = aspects.find((x) => x.id === a)!;
  const haut = Math.max(9, 60 * Math.pow((19.4 - heure) / 7.4, 1.4)), rad = (haut * Math.PI) / 180;
  const force = (prep.relief * aspect.brille) / Math.tan(rad), soir = (heure - 12) / 7;
  const [titre, texte] = force < 2.8
    ? ["Le mur paraît lisse", p === "a" ? "À toute heure, ou presque. C’est la préparation qu’il faut pour un satiné, une couleur sombre ou un mur face à une fenêtre." : "À cette heure-ci, oui. Baissez le soleil avant de décider."]
    : force < 9 ? ["Quelques ombres", p === "a" ? "Il faut vraiment les chercher, avec le soleil couché sur le mur. Personne ne les verra chez vous." : "On devine les reprises. C’est acceptable dans un couloir ou une chambre, moins face à une grande fenêtre."]
    : ["On voit tout", a === "satine" ? "Le satiné renvoie la lumière et souligne chaque bosse. Passez au mat, ou faites enduire ce mur." : "Chaque ancien trou a son ombre. La couleur n’y changera rien : c’est l’enduit qui manque."];
  const ombre = Math.min(1, force / 16);
  return (
    <div className="planbain rasante">
      <div className="planbain-vue">
        <svg viewBox="0 0 680 460" role="img" aria-label={`Mur à ${heure} heures, ${prep.nom.toLowerCase()}, peinture ${aspect.nom.toLowerCase()}. ${titre}.`}>
          <defs>
            <filter id="relief" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.008 0.0048" numOctaves="2" seed="11" result="n" />
              <feDiffuseLighting in="n" surfaceScale={(prep.relief * aspect.brille * 1.1).toFixed(2)} diffuseConstant={(1 / Math.sin(rad)).toFixed(3)} lightingColor="#fff"><feDistantLight azimuth="188" elevation={haut.toFixed(1)} /></feDiffuseLighting>
              <feGaussianBlur stdDeviation="3" />
            </filter>
            <linearGradient id="jour" x1="0" x2="1"><stop offset="0" stopColor="#ffc77a" stopOpacity={(0.1 + soir * 0.6).toFixed(2)} /><stop offset="0.75" stopColor="#1c2f52" stopOpacity={(soir * 0.34).toFixed(2)} /></linearGradient>
            <radialGradient id="reflet"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
            <clipPath id="mur"><rect width="680" height="406" /></clipPath>
          </defs>
          <g clipPath="url(#mur)">
            <rect width="680" height="406" fill="#8fa79a" />
            <rect width="680" height="406" filter="url(#relief)" style={{ mixBlendMode: "multiply" }} />
            <g style={{ opacity: (p === "c" ? 0.25 + ombre * 0.75 : p === "b" ? ombre * 0.5 : 0) }} className="ra-defauts">
              <path className="ra-clair" d="M472 0l-9 38 14 31-20 44 9 33-16 40 7 26" transform="translate(2.5 0)" /><path d="M472 0l-9 38 14 31-20 44 9 33-16 40 7 26" />
              {[[210, 120], [338, 92], [560, 250], [140, 270]].map(([x, y]) => <g key={x}><circle className="ra-clair" cx={x + 2.5} cy={y} r="6" /><circle className="ra-trou" cx={x} cy={y} r="5.5" /></g>)}
            </g>
            <ellipse cx="150" cy="150" rx="300" ry="190" fill="url(#reflet)" style={{ opacity: a === "satine" ? 0.75 : a === "velours" ? 0.22 : 0 }} className="ra-reflet" />
            <rect width="680" height="406" fill="url(#jour)" />
          </g>
          <rect y="372" width="680" height="34" fill="#f3f1ea" /><path d="M0 372H680" stroke="#c9cfc8" strokeWidth="2" />
          <path d="M0 406H680V460H0Z" fill="#b98148" /><path className="ra-lames" d="M0 424H680M0 444H680M120 406v18M330 424v20M520 406v18M220 444v16M600 444v16" />
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        <Curseur nom="L’heure, le soleil venant de la gauche" valeur={heure} min={12} max={19} pas={0.5} affiche={`${Math.floor(heure)} h${heure % 1 ? " 30" : ""}`} changer={setHeure} />
        <Choix legende="La préparation" options={preparations} valeur={p} choisir={setP} />
        <Choix legende="La peinture" options={aspects} valeur={a} choisir={setA} />
        <div className="pb-verdict" aria-live="polite"><strong key={titre} className={force >= 9 ? "non" : undefined}>{titre}</strong><p key={texte}>{texte}</p></div>
        <Joindre message={`Peinture : ${prep.nom.charAt(0).toLowerCase() + prep.nom.slice(1)}, aspect ${aspect.nom.toLowerCase()}.`}>Demander cette finition</Joindre>
      </form>
    </div>
  );
}
