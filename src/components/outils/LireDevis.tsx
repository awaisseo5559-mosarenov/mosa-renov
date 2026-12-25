"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases } from "@/components/Reglages";

/** Les mentions d'un devis de travaux, chacune avec sa place sur la feuille (x, y, largeur, hauteur). */
const mentions = [
  { id: "entreprise", nom: "Nom, adresse et SIRET de l’entreprise", court: "L’entreprise", zone: [200, 42, 150, 52] },
  { id: "date", nom: "Date et durée de validité", court: "La validité", zone: [370, 42, 110, 52] },
  { id: "client", nom: "Votre nom et l’adresse du chantier", court: "Le chantier", zone: [330, 108, 150, 46] },
  { id: "postes", nom: "Chaque poste décrit, avec quantités", court: "Les postes", zone: [200, 172, 190, 150] },
  { id: "prix", nom: "Prix unitaires et total hors taxes", court: "Les prix", zone: [400, 172, 80, 150] },
  { id: "tva", nom: "Taux de TVA et total TTC", court: "La TVA", zone: [370, 334, 110, 44] },
  { id: "delais", nom: "Dates, durée et paiement", court: "Les délais", zone: [200, 334, 150, 44] },
  { id: "assurance", nom: "L’assurance décennale et sa zone", court: "L’assurance", zone: [200, 392, 280, 30] },
] as const;
type M = (typeof mentions)[number]["id"];

/** Vérifier un devis reçu : ce qui manque apparaît en rouge sur la feuille. Aucun montant n'est dessiné. */
export default function LireDevis() {
  const [x, setX] = useState<M[]>(["entreprise", "client", "postes", "prix", "tva", "delais"]);
  const manque = mentions.filter((m) => !x.includes(m.id));
  const titre = manque.length === 0 ? "Un devis complet" : `${manque.length} mention${manque.length > 1 ? "s" : ""} à demander`;
  const texte = manque.length === 0 ? "Tout ce qui doit figurer y est. Reste à comparer ce qui est décrit, poste par poste, avec ce que vous attendez."
    : `Demandez à l’entreprise de compléter : ${manque.map((m) => m.nom.charAt(0).toLowerCase() + m.nom.slice(1)).join(", ")}. Un devis complet vous protège si le chantier ne se passe pas comme prévu.`;

  return (
    <Banc dit={`${titre}. ${manque.length ? `Manque : ${manque.map((m) => m.court).join(", ")}.` : ""}`} titre={titre} texte={texte}
      message={`J’ai déjà un devis et je voudrais un second avis.${manque.length ? ` Il y manque : ${manque.map((m) => m.court.toLowerCase()).join(", ")}.` : ""}`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#e7eef1" />
        <rect x="186" y="26" width="308" height="410" fill="#fdfdfb" stroke="#c9d1d6" />
        {mentions.map((m) => {
          const [zx, zy, w, h] = m.zone, ok = x.includes(m.id);
          const lignes = Math.max(1, Math.floor((h - 10) / 14));
          return <g key={m.id}>
            {ok ? <g className="va">
              {Array.from({ length: lignes }, (_, i) => <rect key={i} x={zx + 6} y={zy + 8 + i * 14} width={Math.round((w - 12) * (i === 0 ? 0.9 : 0.55 + ((i * 37) % 40) / 100))} height="6" rx="3" fill={m.id === "prix" || m.id === "tva" ? "#9aa8b4" : "#c3ccd3"} />)}
            </g> : <g className="va">
              <rect x={zx} y={zy} width={w} height={h} fill="#f9e3dd" stroke="#c2452d" strokeWidth="2" strokeDasharray="6 5" />
              <text x={zx + w / 2} y={zy + h / 2 + 7} className="c" style={{ fill: "#c2452d", fontSize: 22, fontWeight: 600 }}>?</text>
            </g>}
          </g>;
        })}
        <line x1="200" x2="480" y1="164" y2="164" stroke="#33475c" strokeWidth="1.5" />
        <line x1="200" x2="480" y1="328" y2="328" stroke="#33475c" strokeWidth="1.5" />
        <text x="200" y="122" className="t" style={{ fontSize: 30 }}>Devis</text>
        {manque.slice(0, 4).map((m, i) => <text key={m.id} x={i % 2 ? 668 : 12} y={70 + Math.floor(i / 2) * 32} className={`va ${i % 2 ? "f" : ""}`} style={{ fill: "#c2452d" }}>{m.court}</text>)}
      </>}>
      <Cases legende="Sur votre devis, vous trouvez" options={mentions} valeurs={x} changer={setX} />
    </Banc>
  );
}
