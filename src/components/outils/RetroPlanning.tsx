"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur } from "@/components/Reglages";

const mois = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const chantiers = [
  { id: "peinture", nom: "Rafraîchir peintures et sols", d: 1.5, c: 0.5, v: 1 }, { id: "bain", nom: "Une salle de bain", d: 1, c: 1.5, v: 1 },
  { id: "cuisine", nom: "Une cuisine", d: 1, c: 2, v: 1 }, { id: "tout", nom: "L’appartement entier", d: 4.5, c: 1.5, v: 1.5 },
] as const;
const accords = [{ id: "non", nom: "Aucun", a: 0 }, { id: "mairie", nom: "Mairie", a: 2 }, { id: "copro", nom: "Vote de copropriété", a: 4 }] as const;

/** On part de la date voulue et l'on remonte le temps. Durées courantes, en mois. */
export default function RetroPlanning() {
  const [c, setC] = useState<(typeof chantiers)[number]["id"]>("tout"), [a, setA] = useState<(typeof accords)[number]["id"]>("copro"), [f, setF] = useState(9);
  const t = chantiers.find((x) => x.id === c)!, k = accords.find((x) => x.id === a)!;
  const total = t.v + k.a + t.c + t.d, fin = f, debut = fin - total;
  const etapes = [["Visite et devis", t.v, "#6db2d8"], ["Autorisation", k.a, "#c2452d"], ["Commandes", t.c, "#c9924e"], ["Chantier", t.d, "#1c3f94"]] as const;
  const large = Math.ceil(total + 0.4), e = 440 / large, x = (m: number) => 214 + (m - (fin - large)) * e;
  const idx = Math.floor(debut), nom = mois[((idx % 12) + 12) % 12], avant = idx < 0;
  return (
    <Banc dit={`Pour finir fin ${mois[f - 1]}, il faut commencer en ${nom}.`} titre={`Commencez en ${nom}${avant ? ", l’année d’avant" : ""}`}
      texte={`Pour finir fin ${mois[f - 1]}, comptez environ ${Math.round(total)} mois en tout, dont ${t.d < 2 ? "quatre à six semaines" : "quatre à cinq mois"} de chantier. ${k.a === 4 ? "L’attente de l’assemblée pèse le plus : écrivez au syndic dès maintenant." : k.a ? "La réponse de la mairie prend un à deux mois selon le secteur." : "Sans autorisation, ce sont les commandes qui fixent la date."}`}
      message={`Projet : ${t.nom.charAt(0).toLowerCase() + t.nom.slice(1)}. Je voudrais que tout soit fini fin ${mois[f - 1]}.`}
      vue={<>
        <rect width="680" height="460" fill="#e7eef1" />
        {Array.from({ length: large }, (_, i) => { const m = fin - large + i; return <g key={i}><rect x={x(m)} y="62" width={e} height="330" fill={i % 2 ? "#f8f9f8" : "#eef3f5"} />{(large < 9 || i % 2 === 1) && <text x={x(m) + e / 2} y="46" className="c g">{mois[((m % 12) + 12) % 12].slice(0, 1).toUpperCase()}</text>}</g>; })}
        {etapes.map(([n, d, col], i) => { const av = etapes.slice(0, i).reduce((s, q) => s + q[1], 0); return (
          <g key={n}><text x="16" y={120 + i * 82} style={{ opacity: d ? 1 : 0.4 }}>{n}</text>
            <rect className="va" x={x(debut + av)} y={92 + i * 82} width={d * e} height="40" fill={col} rx="3" /></g>); })}
        <path className="va" d={`M${x(fin)} 58V404`} stroke="#0b5a47" strokeWidth="3" /><text x={x(fin)} y="432" className="f" style={{ fill: "#0b5a47" }}>Fini, fin {mois[f - 1]}</text>
      </>}>
      <Choix legende="Les travaux" options={chantiers} valeur={c} choisir={setC} />
      <Choix legende="L’accord à obtenir" options={accords} valeur={a} choisir={setA} />
      <Curseur nom="Tout doit être fini" valeur={f} min={1} max={12} affiche={`fin ${mois[f - 1]}`} changer={setF} />
    </Banc>
  );
}
