"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix } from "@/components/Reglages";

const sujets = [
  { id: "cuisine", nom: "Refaire la cuisine sur place", zone: "logement", s: 0, titre: "Aucun vote", texte: "Vous restez chez vous et vous ne touchez à rien de commun. Prévenez seulement le gardien pour les horaires et la coupure d’eau." },
  { id: "parquet", nom: "Remplacer la moquette par du parquet", zone: "plancher", s: 1, titre: "Pas de vote, une vérification", texte: "Le règlement de copropriété peut imposer un niveau de bruit. Lisez-le, posez une sous-couche acoustique et gardez-en la fiche." },
  { id: "bain", nom: "Déplacer la salle de bain", zone: "colonne", s: 1, titre: "Cela dépend du tuyau", texte: "Se raccorder à son évacuation privée ne demande rien. Percer ou modifier la colonne de l’immeuble demande un vote." },
  { id: "mur", nom: "Ouvrir un mur porteur", zone: "mur", s: 2, titre: "Un vote, article 25", texte: "Le mur tient l’immeuble, même s’il est chez vous. Il faut une étude de structure dans le dossier et l’accord avant le premier coup de masse." },
  { id: "fenetres", nom: "Changer les fenêtres", zone: "facade", s: 2, titre: "Un vote si l’aspect change", texte: "Même dessin, même couleur : le règlement suffit souvent. Autre matière ou autre découpe : assemblée, puis déclaration en mairie." },
  { id: "clim", nom: "Poser une climatisation", zone: "clim", s: 2, titre: "Un vote, puis la mairie", texte: "Le groupe extérieur se voit et s’entend. Il faut l’accord de l’assemblée et, presque toujours, une déclaration préalable." },
] as const;
const teinte = ["#3f8f6b", "#c9924e", "#c2452d"];

/** Coupe d'un immeuble : la partie touchée par les travaux s'allume. */
export default function VotePasVote() {
  const [s, setS] = useState<(typeof sujets)[number]["id"]>("mur");
  const x = sujets.find((o) => o.id === s)!, c = teinte[x.s];
  const sur = (z: string) => ({ opacity: x.zone === z ? 1 : 0 });
  return (
    <Banc dit={`${x.nom} : ${x.titre}.`} titre={x.titre} texte={x.texte} message={`Je suis en copropriété et je voudrais : ${x.nom.charAt(0).toLowerCase() + x.nom.slice(1)}.`}
      vue={<>
        <rect width="680" height="460" fill="#e7eef1" /><path d="M0 430H680" className="ligne" />
        <path d="M96 92L132 34H428L464 92Z" fill="#8c99a3" /><rect x="96" y="92" width="368" height="338" fill="#f6f3ec" stroke="#1c3f94" strokeWidth="2" />
        {[92, 204, 317].map((y) => <rect key={y} x="96" y={y} width="368" height="9" fill="#b9c2c9" />)}
        <rect x="392" y="92" width="72" height="338" fill="#dfe6e8" /><path d="M400 424L456 372M456 312L400 258M400 200L456 148" className="fine" />
        {[118, 230, 343].map((y) => <rect key={y} x="90" y={y} width="12" height="58" fill="#6db2d8" />)}
        <rect x="244" y="101" width="14" height="329" fill="#b9c2c9" /><rect x="344" y="92" width="9" height="338" fill="#a99a86" />
        <rect x="107" y="215" width="281" height="100" fill="none" stroke="#1c3f94" strokeWidth="2" strokeDasharray="6 5" /><text x="120" y="244">Chez vous</text>
        <g fill={c}>
          <rect className="va" style={sur("logement")} x="107" y="252" width="130" height="62" />
          <rect className="va" style={sur("plancher")} x="96" y="315" width="296" height="13" />
          <rect className="va" style={sur("colonne")} x="341" y="92" width="15" height="338" />
          <rect className="va" style={sur("mur")} x="241" y="213" width="20" height="104" />
          <rect className="va" style={sur("facade")} x="86" y="226" width="19" height="66" />
          <rect className="va" style={sur("clim")} x="56" y="264" width="32" height="36" />
        </g>
        <circle className="va" cx="574" cy="180" r="58" fill={c} />
        <text x="574" y="190" className="c b" style={{ fontSize: 30, fontWeight: 600 }}>{["Non", "À voir", "Vote"][x.s]}</text>
        <text x="574" y="276" className="c">{["Rien de", "Règlement", "Partie"][x.s]}</text><text x="574" y="302" className="c">{["commun", "à relire", "commune"][x.s]}</text>
      </>}>
      <Choix legende="Je voudrais" options={sujets} valeur={s} choisir={setS} />
    </Banc>
  );
}
