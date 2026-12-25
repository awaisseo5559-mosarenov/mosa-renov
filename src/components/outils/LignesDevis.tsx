"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases } from "@/components/Reglages";

export type ModeleDevis = {
  titre: string;
  legende: string;
  /** Lignes toujours présentes. */
  base: string[];
  /** Une réponse du visiteur, la ligne qu'elle ajoute au devis et la raison. */
  options: { id: string; nom: string; ligne: string; raison: string }[];
  depart: string[];
  sujet: string;
};

/** La feuille de devis se remplit selon l'état des lieux. Aucun montant : seulement les lignes à retrouver. */
export default function LignesDevis({ m }: { m: ModeleDevis }) {
  const [x, setX] = useState<string[]>(m.depart);
  const [dernier, setDernier] = useState<string | undefined>(m.depart.at(-1));
  const changer = (v: string[]) => { setDernier(v.find((i) => !x.includes(i)) ?? v.at(-1)); setX(v); };
  const choisies = m.options.filter((o) => x.includes(o.id));
  const lignes = [...m.base.map((texte) => ({ texte, plus: false })), ...choisies.map((o) => ({ texte: o.ligne, plus: true }))];
  const n = lignes.length, pas = Math.min(37, 338 / n);
  const vue = m.options.find((o) => o.id === dernier && x.includes(o.id)) ?? choisies.at(-1);

  return (
    <Banc dit={`${m.titre} : ${lignes.map((l) => l.texte).join(", ")}.`} titre={`${n} lignes à retrouver`}
      texte={vue ? <><b>{vue.ligne}.</b> {vue.raison}</> : "C’est le minimum. Cochez ce qui ressemble à votre situation : chaque réponse ajoute une ligne au devis."}
      message={`Je voudrais ${m.sujet}.${choisies.length ? ` Chez moi : ${choisies.map((o) => o.nom.charAt(0).toLowerCase() + o.nom.slice(1)).join(", ")}.` : ""}`}
      vue={<>
        <rect width="680" height="460" fill="#e7eef1" />
        <rect x="70" y="18" width="540" height="424" fill="#fdfdfb" stroke="#c9d1d6" />
        <text x="98" y="66" className="t" style={{ fontSize: 34 }}>{m.titre}</text>
        <line x1="98" x2="582" y1="84" y2="84" stroke="#1c3f94" strokeWidth="2" />
        {lignes.map((l, i) => {
          const y = 112 + i * pas;
          return (
            <g key={l.texte} className="ligne-devis" style={{ transform: `translateY(${y}px)` }}>
              <rect x="84" y={-pas / 2 - 5} width="512" height={pas - 3} fill={l.plus ? "#f7ecdd" : "#fdfdfb"} />
              <path d="M100 -6l6 7 11 -14" fill="none" stroke={l.plus ? "#a8723a" : "#3f8f6b"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <text x="132" y="1">{l.texte}</text>
            </g>
          );
        })}
      </>}>
      <Cases legende={m.legende} options={m.options} valeurs={x} changer={changer} />
    </Banc>
  );
}
