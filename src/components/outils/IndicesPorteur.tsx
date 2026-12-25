"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases } from "@/components/Reglages";

const indices = [
  { id: "epais", nom: "Plus de 15 cm d’épaisseur", p: 3 }, { id: "plein", nom: "Il sonne plein", p: 2 }, { id: "etage", nom: "Le même mur à l’étage", p: 3 }, { id: "solive", nom: "Des poutres posées dessus", p: 4 },
  { id: "milieu", nom: "Au milieu de l’immeuble", p: 2 }, { id: "creux", nom: "Il sonne creux", p: -3 }, { id: "fin", nom: "Moins de 8 cm", p: -4 },
] as const;

export default function IndicesPorteur() {
  const [v, setV] = useState<(typeof indices)[number]["id"][]>(["epais", "etage"]);
  const n = indices.filter((x) => v.includes(x.id)).reduce((m, x) => m + x.p, 0), contre = v.includes("creux") || v.includes("fin"), g = v.length === 0 ? 0 : n >= 5 ? 3 : n >= 2 ? 2 : n > -3 ? 1 : 0, e = [8, 16, 24, 32][g], c = ["#8fa0ab", "#c9924e", "#c9924e", "#c2452d"][g];
  const [titre, texte] = v.length === 0 ? ["Cochez un indice", "Frappez le mur avec le poing, mesurez-le dans l’embrasure d’une porte, puis montez voir chez le voisin."] : g === 3 ? ["Très probablement porteur", "N’y touchez pas, même pour une prise profonde. La suite passe par un ingénieur et par la copropriété."] : g === 2 ? ["Peut-être porteur", "Les indices vont dans ce sens, sans suffire. Un sondage de deux centimètres le dira."] : contre && n <= -3 ? ["Sans doute une cloison", "Probablement léger. On vérifie quand même qu’il ne cache ni conduit, ni poteau, ni plancher fatigué qui s’appuie dessus."] : ["Pas assez d’indices", "Les signes se contredisent. C’est fréquent dans l’ancien, où l’on a beaucoup modifié."];
  return (
    <Banc dit={`${titre}.`} titre={titre} texte={texte} message={`Mur à ouvrir : ${v.length ? indices.filter((x) => v.includes(x.id)).map((x) => x.nom.toLowerCase()).join(", ") : "indices à relever"}. Je voudrais savoir s’il est porteur.`}
      vue={<>
        <rect y="420" width="680" height="40" fill="#b9b2a2" /><path d="M110 92L340 22L570 92Z" fill="#8296a0" stroke="#1c3f94" strokeWidth="3" />
        {[0, 1, 2].map((i) => <g key={i}><rect x="124" y={92 + i * 109} width="432" height="109" fill="#f8f5ee" /><rect x="110" y={92 + i * 109} width="460" height="10" fill="#b98f5a" />{v.includes("solive") && Array.from({ length: 15 }, (_, j) => <rect key={j} x={132 + j * 30} y={102 + i * 109} width="9" height="9" fill="#8d6738" />)}</g>)}
        <rect x="110" y="92" width="20" height="328" fill="#cbbfa8" stroke="#1c3f94" strokeWidth="2" /><rect x="550" y="92" width="20" height="328" fill="#cbbfa8" stroke="#1c3f94" strokeWidth="2" />
        {[0, 1, 2].map((i) => { const la = i === 1 || v.includes("etage") || g === 3, x = v.includes("milieu") ? 340 : 400; return <g key={i} className="va" style={{ transform: `translateX(${x}px)` }}><rect className="va" x={-e / 2} y={102 + i * 109} width={e} height="99" fill={i === 1 ? c : "#cbbfa8"} opacity={la ? 1 : 0.12} stroke={i === 1 ? "#1c3f94" : "none"} strokeWidth="2" />{i === 1 && <text x={e / 2 + 14} y="262">Votre mur</text>}</g>; })}
        {[0, 1, 2].map((i) => g > 0 && <g key={`${i}${g}`} className="va" style={{ transform: `translateX(${v.includes("milieu") ? 340 : 400}px)` }}><path d={`M0 ${116 + i * 109}v58m-9 -13l9 14l9 -14`} fill="none" stroke="#fff" strokeWidth={g * 1.6} opacity={g > 1 ? 0.95 : 0} /></g>)}
      </>}>
      <Cases legende="Ce que je constate" options={indices} valeurs={v} changer={setV} />
    </Banc>
  );
}
