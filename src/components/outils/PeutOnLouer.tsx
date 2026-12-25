"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur } from "@/components/Reglages";

const classes = [["A", "#00a06d"], ["B", "#52b153"], ["C", "#a5cc74"], ["D", "#f4e35a"], ["E", "#f0b40f"], ["F", "#eb8235"], ["G", "#d7221f"]].map(([id, c]) => ({ id, nom: id, c }));
const seuil: Record<string, number> = { G: 2025, F: 2028, E: 2034 };

/** L'échelle du DPE et le calendrier d'interdiction de louer en vigueur en décembre 2026. */
export default function PeutOnLouer() {
  const [k, setK] = useState("F"), [an, setAn] = useState(2027);
  const non = (x: string) => an >= (seuil[x] ?? 9999), ferme = non(k), reste = (seuil[k] ?? 0) - an;
  const titre = ferme ? "Pas de nouveau bail" : seuil[k] ? `Oui, jusqu’à fin ${seuil[k] - 1}` : "Oui, sans date limite";
  const texte = ferme ? `En ${an}, un logement classé ${k} ne peut plus faire l’objet d’un nouveau bail, ni d’un renouvellement. Il faut gagner au moins ${k === "G" && an >= 2034 ? "trois classes" : (k === "G" && an >= 2028) || (k === "F" && an >= 2034) ? "deux classes" : "une classe"}.`
    : seuil[k] ? `Il reste ${reste} an${reste > 1 ? "s" : ""}. ${k === "F" ? "C’est court si des travaux doivent être votés en copropriété, et le loyer ne peut plus augmenter." : "C’est le bon moment pour prévoir l’isolation avec d’autres travaux."}` : `La classe ${k} n’est visée par aucune interdiction dans la loi actuelle.`;
  return (
    <Banc dit={`Classe ${k} en ${an} : ${titre}.`} titre={titre} texte={texte} message={`Je loue, ou je veux louer, un logement classé ${k}. Quels travaux pour gagner des classes ?`}
      vue={<>
        <rect width="680" height="460" fill="#e7eef1" />
        {classes.map((x, i) => { const b = non(x.id), ici = x.id === k, w = 150 + i * 42, y = 32 + i * 57; return (
          <g key={x.id}>
            <path className="va" d={`M40 ${y}H${40 + w}L${66 + w} ${y + 23}L${40 + w} ${y + 46}H40Z`} fill={b ? "#c3ccd3" : x.c} stroke={ici ? "#0f1b2d" : "none"} strokeWidth="4" />
            <text x="58" y={y + 32} style={{ fontSize: 25 }}>{x.id}</text>
            <text className="va f" x={30 + w} y={y + 30} style={{ opacity: b ? 1 : 0 }}>Fermé</text>
            <g className="va" style={{ opacity: ici ? 1 : 0 }}><path d={`M${78 + w} ${y + 23}l18 -13v26Z`} fill="#0f1b2d" /><text x={104 + w} y={y + 30}>Le vôtre</text></g>
          </g>); })}
        <text x="648" y="70" className="t f" style={{ fontSize: 58 }}>{an}</text>
      </>}>
      <Choix legende="La classe de votre logement" options={classes} valeur={k} choisir={setK} />
      <Curseur nom="Année du bail" valeur={an} min={2025} max={2036} affiche={String(an)} changer={setAn} />
    </Banc>
  );
}
