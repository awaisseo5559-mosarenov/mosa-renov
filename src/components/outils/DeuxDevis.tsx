"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases } from "@/components/Reglages";

const oublis = [
  { id: "murs", nom: "La préparation des murs", court: "Murs", h: 48 }, { id: "gravats", nom: "L’évacuation des gravats", court: "Gravats", h: 36 },
  { id: "protection", nom: "La protection et le nettoyage", court: "Protection", h: 30 }, { id: "finitions", nom: "Joints, seuils, raccords", court: "Finitions", h: 38 },
] as const;
type O = (typeof oublis)[number]["id"];

/** Deux devis dessinés en hauteur, sans montant : le moins cher grandit quand on lui rend ce qu'il a oublié. */
export default function DeuxDevis() {
  const [x, setX] = useState<O[]>([]);
  const plus = oublis.filter((o) => x.includes(o.id)), a = 168 + plus.reduce((s, o) => s + o.h, 0), b = 268, bas = 396;
  const titre = !plus.length ? "Le devis A paraît moins cher" : a < b ? "L’écart se réduit" : "Le devis A est devenu le plus cher";
  const texte = !plus.length ? "Il est plus court, aussi. Cochez ce qui n’y figure pas : chaque oubli reviendra pendant le chantier, en supplément."
    : a < b ? `Avec ${plus.length} ligne${plus.length > 1 ? "s" : ""} de plus, A se rapproche de B. Continuez : que dit-il du reste ?` : "Une fois complété, il dépasse celui qui avait tout écrit dès le départ. On compare des lignes, puis seulement des totaux.";
  return (
    <Banc dit={`${titre}. ${plus.length} oubli${plus.length > 1 ? "s" : ""} ajouté${plus.length > 1 ? "s" : ""}.`} titre={titre} texte={texte}
      message={`J’ai déjà un devis et je voudrais comparer.${plus.length ? ` Il ne dit rien sur : ${plus.map((o) => o.nom.charAt(0).toLowerCase() + o.nom.slice(1)).join(", ")}.` : ""}`}
      vue={<>
        <rect width="680" height="460" fill="#e7eef1" /><path d="M60 396H620" className="ligne" />
        <path d={`M100 ${bas - b}H580`} className="cote" />
        <rect x="120" y={bas - 168} width="180" height="168" fill="#fdfdfb" stroke="#1c3f94" strokeWidth="2" /><text x="210" y={bas - 78} className="c">Travaux décrits</text>
        {oublis.map((o) => { const i = plus.indexOf(o), dessous = i < 0 ? 168 : 168 + plus.slice(0, i).reduce((s, q) => s + q.h, 0); return (
          <g key={o.id} className="va" style={{ opacity: i < 0 ? 0 : 1, transform: `translateY(${bas - dessous - (i < 0 ? 30 : o.h)}px)` }}><rect x="120" width="180" height={o.h} fill="#f1d9b8" stroke="#a8723a" strokeWidth="2" strokeDasharray="6 4" /><text x="210" y={o.h / 2 + 7} className="c">{o.court}</text></g>); })}
        <rect x="380" y={bas - 148} width="180" height="148" fill="#fdfdfb" stroke="#1c3f94" strokeWidth="2" /><text x="470" y={bas - 68} className="c">Travaux décrits</text>
        {oublis.map((o, i) => <g key={o.id}><rect x="380" y={bas - 178 - i * 30} width="180" height="30" fill="#d5e6dd" stroke="#1c3f94" strokeWidth="1.5" /><text x="470" y={bas - 157 - i * 30} className="c">{o.court}</text></g>)}
        <text x="210" y="436" className="c">Devis A</text><text x="470" y="436" className="c">Devis B</text>
      </>}>
      <Cases legende="Le devis A ne parle pas de" options={oublis} valeurs={x} changer={setX} />
    </Banc>
  );
}
