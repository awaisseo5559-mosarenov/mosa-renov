"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Choix } from "@/components/Reglages";
import type { Matiere } from "@/content/plan-de-travail";

const essais = [{ id: "chaud", nom: "Une casserole brûlante" }, { id: "couteau", nom: "Un coup de couteau" }, { id: "tache", nom: "Du vin et du citron" }, { id: "choc", nom: "Une cocotte qui tombe" }] as const;
const marques = {
  chaud: <><circle cx="60" cy="42" r="25" /><circle cx="60" cy="42" r="19" /></>,
  couteau: <path d="M28 58L88 26M40 64L96 38" />,
  tache: <path d="M44 28c14-10 36-4 36 12s-8 22-24 20-24-22-12-32ZM86 58a4 4 0 1 0 .1 0ZM34 60a3 3 0 1 0 .1 0Z" />,
  choc: <path d="M60 42l-8-18M60 42l20-12M60 42l16 18M60 42l-20 14M60 42l-24-6M54 30l10 4M70 52l-4 8" />,
};

/** Neuf échantillons côte à côte, un essai à la fois. */
export default function EssaisPlan({ liste }: { liste: Matiere[] }) {
  const [essai, setEssai] = useState<(typeof essais)[number]["id"]>("chaud");
  const [id, setId] = useState("granit");
  const m = liste.find((x) => x.id === id)!;
  return (
    <div className="essais">
      <form onSubmit={(e) => e.preventDefault()}><Choix legende="L’essai" options={essais} valeur={essai} choisir={setEssai} /></form>
      <div className="essais-grille" role="group" aria-label="Choisir une matière">
        {liste.map((x) => {
          const [note, mot] = x.notes[essai];
          return (
            <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)} className={`echantillon echantillon--${x.id}`} style={{ backgroundColor: x.fond }}>
              <svg viewBox="0 0 120 84" aria-hidden="true" key={essai} className={`marque marque--${essai} marque--${note}`}>{marques[essai]}</svg>
              <span className="echantillon-nom">{x.nom}</span><span className={`echantillon-note echantillon-note--${note}`} key={mot}>{mot}</span>
            </button>
          );
        })}
      </div>
      <div className="essais-fiche" aria-live="polite">
        <h3 key={m.nom}>{m.nom}</h3><p key={m.texte}>{m.texte}</p><p key={m.soin}><strong>Entretien</strong> {m.soin}</p>
        <Joindre message={`Plan de travail : ${m.nom.toLowerCase()}.`}>Demander ce plan</Joindre>
      </div>
    </div>
  );
}
