"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Choix, Curseur } from "@/components/Reglages";

const sujets = [
  { id: "toit", nom: "Réparer le toit", art: 24 }, { id: "escalier", nom: "Repeindre l’escalier", art: 24 }, { id: "ascenseur", nom: "Installer un ascenseur", art: 25 },
  { id: "mur", nom: "Ouvrir un mur porteur chez soi", art: 25 }, { id: "etage", nom: "Surélever l’immeuble", art: 26 },
] as const;
const regles = { 24: "Majorité simple : plus de la moitié des voix présentes", 25: "Majorité absolue : plus de la moitié de toutes les voix", 26: "Double majorité : la majorité des copropriétaires et les deux tiers des voix" };

// Cent sièges en cinq arcs, numérotés de gauche à droite.
const SIEGES = [14, 17, 20, 23, 26].flatMap((n, r) => Array.from({ length: n }, (_, i) => { const a = Math.PI * (1 - i / (n - 1)), R = 150 + r * 38; return { a, x: +(340 + R * Math.cos(a)).toFixed(1), y: +(332 - R * Math.sin(a)).toFixed(1) }; })).sort((p, q) => q.a - p.a);

/** L'assemblée générale : qui vient, qui dit oui, et ce que la loi en conclut. */
export default function VoteCopro() {
  const [s, setS] = useState<(typeof sujets)[number]["id"]>("ascenseur");
  const [presents, setPresents] = useState(60);
  const [oui, setOui] = useState(70);
  const sujet = sujets.find((x) => x.id === s)!, art = sujet.art;
  const pour = Math.round((presents * oui) / 100), contre = presents - pour;
  const simple = pour > contre, seuil = art === 24 ? Math.floor(presents / 2) + 1 : art === 25 ? 51 : 67;
  const passe = pour >= seuil, second = art === 25 && !passe && pour >= 34;
  const [titre, texte] = passe ? ["C’est voté", `${pour} voix pour, il en fallait ${seuil}. Le compte rendu part dans le mois, puis les copropriétaires opposés ou absents ont deux mois pour contester.`]
    : second ? (simple ? ["Voté au second tour", `${pour} voix, il en fallait 51. Mais avec plus d’un tiers des voix, l’assemblée revote aussitôt à la majorité simple, et cela passe.`] : ["Refusé, même au second tour", `Le tiers des voix est atteint, donc on revote à la majorité simple. Il y a pourtant plus de contre que de pour.`])
    : ["Refusé cette fois", art === 24 ? `${pour} voix pour, ${contre} contre. Un dossier plus clair ou une tranche plus petite peut suffire l’an prochain.` : `${pour} voix pour, il en fallait ${seuil}. Les absents pèsent lourd : demandez des pouvoirs avant l’assemblée.`];
  return (
    <div className="planbain vote">
      <div className="planbain-vue">
        <svg viewBox="0 0 680 400" role="img" aria-label={`Assemblée générale : ${pour} voix pour, ${contre} contre, ${100 - presents} absents. ${titre}.`}>
          {SIEGES.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="10.5" className={i < pour ? "pour" : i < presents ? "contre" : "absent"} />)}
          <text className="vote-total" x="340" y="322" key={pour}>{pour}</text><text x="340" y="352">voix pour</text>
          <g className="vote-legende"><circle className="pour" cx="140" cy="386" r="8" /><text x="156" y="387">Pour</text><circle className="contre" cx="270" cy="386" r="8" /><text x="286" y="387">Contre</text><circle className="absent" cx="420" cy="386" r="8" /><text x="436" y="387">Absents</text></g>
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        <Choix legende="Les travaux" options={sujets} valeur={s} choisir={setS} />
        <p className="vote-regle" key={art}>{regles[art]}, article {art}.</p>
        <Curseur nom="Présents ou représentés" valeur={presents} min={20} max={100} pas={5} affiche={`${presents} %`} changer={setPresents} />
        <Curseur nom="Parmi eux, ceux qui votent oui" valeur={oui} min={0} max={100} pas={5} affiche={`${oui} %`} changer={setOui} />
        <div className="pb-verdict" aria-live="polite"><strong key={titre} className={passe || (second && simple) ? "ok" : undefined}>{titre}</strong><p key={texte}>{texte}</p></div>
        <Joindre message={`Copropriété : ${sujet.nom.toLowerCase()}, dossier à préparer pour l’assemblée (article ${art}).`}>Préparer mon dossier de vote</Joindre>
      </form>
    </div>
  );
}
