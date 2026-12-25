"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Cases, Choix } from "@/components/Reglages";

const lieux = [{ id: "bureaux", nom: "Des bureaux" }, { id: "boutique", nom: "Une boutique" }, { id: "restaurant", nom: "Un restaurant" }, { id: "hotel", nom: "Un hôtel" }] as const;
const travaux = [{ id: "interieur", nom: "L’intérieur" }, { id: "facade", nom: "La vitrine ou la façade" }, { id: "enseigne", nom: "L’enseigne" }, { id: "usage", nom: "L’activité du local" }, { id: "commun", nom: "Une gaine ou un mur de l’immeuble" }] as const;
type L = { nom: string; delai: string; texte: string; mois: number };

/** Ce que l'on ouvre × ce que l'on change = la liste des démarches. */
export default function Formalites() {
  const [lieu, setLieu] = useState<(typeof lieux)[number]["id"]>("boutique");
  const [t, setT] = useState<(typeof travaux)[number]["id"][]>(["interieur", "facade"]);
  const public_ = lieu !== "bureaux", a = (x: (typeof travaux)[number]["id"]) => t.includes(x);
  const permis = a("usage") && a("facade");
  const liste: L[] = [
    ...(public_ && t.length && !permis ? [{ nom: "Autorisation de travaux", delai: "4 mois", mois: 4, texte: "Elle vérifie la sécurité incendie et l’accessibilité. Sans réponse, elle est acceptée." }] : []),
    ...(permis ? [{ nom: "Permis de construire", delai: public_ ? "5 mois" : "2 à 3 mois", mois: public_ ? 5 : 3, texte: "Changer l’activité et la façade en même temps relève du permis, qui regroupe les autres demandes." }] : []),
    ...(!permis && (a("facade") || a("usage")) ? [{ nom: "Déclaration préalable", delai: "1 à 2 mois", mois: 2, texte: "Deux mois dans un secteur protégé, ce qui est fréquent à Paris." }] : []),
    ...(a("enseigne") ? [{ nom: "Autorisation d’enseigne", delai: "En parallèle", mois: 1, texte: "Une demande à part, à déposer avec la vitrine pour garder un ensemble cohérent." }] : []),
    ...(a("facade") || a("commun") ? [{ nom: "Vote de la copropriété", delai: "La prochaine assemblée", mois: 6, texte: "Pour la façade, les gaines et les murs communs. Une seule assemblée par an, en général : demandez la date." }] : []),
    ...(t.length ? [{ nom: "Accord du propriétaire", delai: "Par écrit", mois: 0, texte: "Selon votre bail. Demandez aussi ce qu’il faudra remettre en état en partant." }] : []),
    ...(lieu === "restaurant" ? [{ nom: "Déclaration sanitaire", delai: "Avant l’ouverture", mois: 0, texte: "À votre nom, dès que vous servez des produits d’origine animale." }] : []),
    ...(lieu === "hotel" ? [{ nom: "Visite de sécurité", delai: "Avant d’ouvrir", mois: 0, texte: "Un lieu où l’on dort est contrôlé par une commission, puis la mairie autorise l’ouverture." }] : []),
  ];
  const long = liste.find((x) => x.mois === Math.max(...liste.map((y) => y.mois)) && x.mois > 0);
  const nomLieu = lieux.find((x) => x.id === lieu)!.nom;
  return (
    <div className="formalites">
      <form onSubmit={(e) => e.preventDefault()}>
        <Choix legende="J’ouvre ou je rénove" options={lieux} valeur={lieu} choisir={setLieu} />
        <Cases legende="Je change (plusieurs réponses possibles)" options={travaux} valeurs={t} changer={setT} />
        <div className="pb-verdict" aria-live="polite">
          <strong key={long?.nom ?? "rien"}>{long ? "À lancer en premier" : "Presque rien à demander"}</strong>
          <p key={(long?.nom ?? "") + lieu}>{long ? `${long.nom} : c’est la démarche la plus longue de votre liste.` : t.length ? "Des travaux intérieurs dans des bureaux sans public ne demandent pas d’autorisation en mairie." : "Cochez ce que vous voulez changer."}</p>
        </div>
        <Joindre message={`Local professionnel : ${nomLieu.toLowerCase()}. À changer : ${t.map((x) => travaux.find((y) => y.id === x)!.nom.toLowerCase()).join(", ") || "à définir"}.`}>Confier ces démarches</Joindre>
      </form>
      <ol className="formalites-liste" aria-live="polite">
        {liste.map((l, i) => <li key={l.nom} className={l === long ? "longue" : undefined} style={{ "--i": i } as React.CSSProperties}><h3>{l.nom}</h3><p className="formalites-delai">{l.delai}</p><p>{l.texte}</p></li>)}
      </ol>
    </div>
  );
}
