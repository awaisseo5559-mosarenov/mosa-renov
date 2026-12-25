"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const charpentes = [{ id: "trad", nom: "Traditionnelle" }, { id: "fermettes", nom: "Fermettes en W" }] as const;

export default function CombleHauteur() {
  const [h, setH] = useState(2.6), [w, setW] = useState(8), [lg, setLg] = useState(9), [c, setC] = useState<(typeof charpentes)[number]["id"]>("trad");
  const debout = h > 1.8 ? w * (1 - 1.8 / h) : 0, surf = debout * lg, haut = h >= 2.2;
  const k = Math.min(52, 520 / w), cx = 340, base = 360, top = Math.round(base - h * k), demi = (w * k) / 2;
  const y18 = Math.round(base - 1.8 * k), x18 = Math.round((debout * k) / 2);
  const titre = h <= 1.8 ? "Pas de place pour une pièce" : !haut ? "Un rangement, pas une chambre" : `Environ ${fr(surf, 0)} m² habitables`;
  const texte = h <= 1.8 ? "Sous 1,80 m partout, on ne tient pas debout. Il faut relever le toit : c’est une surélévation." : `${fr(debout, 1)} m de large où l’on tient debout, sur ${lg} m de long. ${!haut ? "Moins de 2,20 m au faîtage : la pièce paraîtra basse." : surf >= 9 ? "De quoi faire une vraie chambre." : "Une petite pièce, un bureau."}${c === "fermettes" ? " Les fermettes coupent l’espace : leur modification se calcule avec un ingénieur." : ""}`;
  const pt = (f: number, cote: number) => `${Math.round(cx + cote * demi * f)} ${Math.round(base - h * k * (1 - f))}`;
  return (
    <Banc dit={`Combles de ${fr(h, 2)} mètre sous faîtage, ${w} mètres de large, ${lg} de long. ${titre}.`} titre={titre} texte={texte} message={`Combles : ${fr(h, 2)} m sous le faîtage, ${w} m de large au sol, ${lg} m de long, charpente ${charpentes.find((o) => o.id === c)!.nom.toLowerCase()}.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#e7eef1" />
        <rect x={Math.round(cx - demi)} y={base} width={Math.round(demi * 2)} height="34" fill="#efe6d4" stroke="#33475c" strokeWidth="2" />
        <path d={`M${Math.round(cx - demi - 16)} ${base + 10}L${cx} ${top - 10}L${Math.round(cx + demi + 16)} ${base + 10}`} fill="none" stroke="#a9512f" strokeWidth="12" strokeLinejoin="round" className="va" />
        <path d={`M${Math.round(cx - demi)} ${base}L${cx} ${top}L${Math.round(cx + demi)} ${base}Z`} fill="#f3e2c4" className="va" />
        {h > 1.8 && <path d={`M${cx - x18} ${y18}H${cx + x18}L${cx + x18} ${base}H${cx - x18}Z`} fill="#3f8f6b" opacity="0.28" className="va" />}
        <path d={`M${Math.round(cx - demi)} ${y18}H${Math.round(cx + demi)}`} stroke="#3f8f6b" strokeWidth="2" strokeDasharray="8 6" /><text x={Math.round(cx + demi) + 22} y={y18 + 5} style={{ fill: "#3f8f6b" }}>1,80 m</text>
        {c === "fermettes" && <path d={`M${pt(0.5, -1)}L${cx - Math.round(demi * 0.25)} ${base}L${cx} ${top}L${cx + Math.round(demi * 0.25)} ${base}L${pt(0.5, 1)}`} fill="none" stroke="#6d431d" strokeWidth="4" className="va" />}
        <path d={`M${Math.round(cx - demi)} ${base}H${Math.round(cx + demi)}`} stroke="#6d431d" strokeWidth="6" />
        <path className="cote" d={`M${cx} ${base}V${top}`} /><text className="c" x={cx} y={top - 22}>{fr(h, 2)} m au faîtage</text>
        <path className="cote" d={`M${Math.round(cx - demi)} ${base + 58}H${Math.round(cx + demi)}`} /><text className="c" x={cx} y={base + 86}>{w} m au sol</text>
        {h > 1.8 && <text className="c t" x={cx} y={Math.round((y18 + base) / 2) + 12}>{fr(surf, 0)} m²</text>}
      </>}>
      <Curseur nom="Hauteur sous le faîtage" valeur={h} min={1.6} max={4.2} pas={0.1} affiche={`${fr(h, 1)} m`} changer={setH} />
      <Curseur nom="Largeur au sol" valeur={w} min={5} max={11} pas={0.5} affiche={`${fr(w, 1)} m`} changer={setW} />
      <Curseur nom="Longueur" valeur={lg} min={5} max={14} affiche={`${lg} m`} changer={setLg} />
      <Choix legende="La charpente" options={charpentes} valeur={c} choisir={setC} />
    </Banc>
  );
}
