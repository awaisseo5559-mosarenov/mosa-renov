"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, fr } from "@/components/Reglages";

const sols = [{ id: "stable", nom: "Sable, calcaire, limon", p: 0.6 }, { id: "moyen", nom: "Argile, exposition moyenne", p: 0.8 }, { id: "fort", nom: "Argile, exposition forte", p: 1.2 }] as const;
const maisons = [{ id: "dalle", nom: "Sur dalle ou vide sanitaire", p: 0.6 }, { id: "cave", nom: "Sur cave ou sous-sol", p: 2.4 }] as const;

export default function FondationsSol() {
  const [s, setS] = useState<(typeof sols)[number]["id"]>("moyen"), [m, setM] = useState<(typeof maisons)[number]["id"]>("dalle");
  const so = sols.find((o) => o.id === s)!, ma = maisons.find((o) => o.id === m)!, argile = s !== "stable";
  const p = so.p, ecart = ma.p - p, k = 120, sol = 130;
  const titre = `Fondations à ${fr(p, 2)} m au moins`;
  const texte = `${argile ? `Sur argile, l’arrêté du 22 juillet 2020 demande au moins ${fr(p, 2)} m, sauf étude de sol qui dit autre chose. L’argile gonfle l’hiver et se rétracte l’été : plus profond, le sol bouge moins.` : "Sur un sol stable, on descend sous la profondeur du gel, environ 60 cm en Île-de-France."} ${ecart > 1 ? "La maison repose bien plus bas, sur sa cave : un joint entre les deux évite les fissures, et l’on vérifie les tassements." : "Un joint sépare l’ancien et le neuf."}`;
  const fy = (d: number) => Math.round(sol + d * k);
  return (
    <Banc dit={`${so.nom}, maison ${ma.nom.toLowerCase()}. Fondations à au moins ${fr(p, 2)} mètre.`} titre={titre} texte={texte} message={`Extension maçonnée : sol ${so.nom.toLowerCase()}, maison ${ma.nom.toLowerCase()}. Étude de sol à prévoir.`}
      vue={<>
        <rect x="0" y="0" width="680" height={sol} fill="#e7eef1" />
        <rect x="0" y={sol} width="680" height={460 - sol} fill={argile ? "#b89a74" : "#d8c9a4"} />
        {argile && Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${20 + (i % 3) * 230} ${sol + 40 + Math.floor(i / 3) * 80}q20 -10 40 0t40 0`} fill="none" stroke="#8d7150" strokeWidth="2" />)}
        {argile && <path d={`M0 ${sol + 30}H680`} stroke="#7d6141" strokeWidth="2" strokeDasharray="3 8" />}
        <rect x="60" y="40" width="300" height={sol - 40} fill="#efe6d4" stroke="#33475c" strokeWidth="2" /><text className="c" x="210" y="100">La maison</text>
        {m === "cave" && <rect x="70" y={sol} width="280" height={Math.round(ma.p * k - 20)} fill="#d9d2c4" stroke="#33475c" strokeWidth="2" />}
        {m === "cave" && <text className="c g" x="210" y={sol + 150}>Cave</text>}
        <rect x="56" y={fy(ma.p) - 22} width="310" height="22" fill="#8a8f93" className="va" />
        <rect x="390" y="70" width="210" height={sol - 70} fill="#f8f9f8" stroke="#c9924e" strokeWidth="2.5" /><text className="c" x="495" y="116">L’extension</text>
        <path d={`M372 40V${sol}`} stroke="#c2452d" strokeWidth="3" strokeDasharray="6 5" /><text className="c" x="372" y="28" style={{ fill: "#c2452d" }}>Joint</text>
        <g className="va" style={{ transform: `translateY(${fy(p) - fy(0.6)}px)` }}><rect x="386" y={fy(0.6) - 26} width="218" height="26" fill="#6f7579" /></g>
        <rect x="392" y={sol} width="16" height={fy(p) - sol - 26} fill="#8a8f93" className="va" /><rect x="586" y={sol} width="16" height={fy(p) - sol - 26} fill="#8a8f93" className="va" />
        <path className="cote" d={`M630 ${sol}V${fy(p)}`} /><text x="640" y={fy(p) + 6}>{fr(p, 2)} m</text>
        <path d={`M370 ${fy(0.6)}H680`} stroke="#6db2d8" strokeWidth="2" strokeDasharray="6 6" />{p > 0.6 && <text className="f" x="676" y={fy(0.6) - 8} style={{ fill: "#3b7fa6" }}>Hors gel</text>}
      </>}>
      <Choix legende="Votre sol" options={sols} valeur={s} choisir={setS} />
      <Choix legende="La maison repose" options={maisons} valeur={m} choisir={setM} />
    </Banc>
  );
}
