"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur } from "@/components/Reglages";
import { hasard } from "@/components/outils/hasard";

const lieux = [{ id: "paris", nom: "À Paris" }, { id: "liste", nom: "Commune sur la liste du préfet" }, { id: "ailleurs", nom: "Autre commune" }] as const;
const murs = [{ id: "pierre", nom: "Pierre ou meulière" }, { id: "brique", nom: "Brique, béton ou parpaing" }] as const;
const travaux = [{ id: "laver", nom: "Nettoyer et réparer" }, { id: "couleur", nom: "Changer la couleur" }, { id: "enduit", nom: "Refaire plus de la moitié de l’enduit" }] as const;

export default function EcheanceRavalement() {
  const [an, setAn] = useState(2012), [l, setL] = useState<(typeof lieux)[number]["id"]>("paris"), [m, setM] = useState<(typeof murs)[number]["id"]>("pierre"), [t, setT] = useState<(typeof travaux)[number]["id"]>("laver");
  const age = 2026 - an, du = l !== "ailleurs" && age >= 10, isoler = t === "enduit" && m === "brique", dp = t !== "laver" || l === "paris";
  const sale = Math.min(0.62, age * 0.016);
  const titre = du ? (age >= 15 ? "Le ravalement est en retard" : "Le ravalement est dû") : l === "ailleurs" ? "Pas d’obligation, mais un entretien" : `Encore ${10 - age} an${10 - age > 1 ? "s" : ""} de répit`;
  const texte = du ? `${l === "paris" ? "La Ville peut envoyer une injonction. Six mois sans travaux, et le maire peut les imposer." : "Dans les communes de la liste, le maire peut enjoindre de ravaler."}${isoler ? " Et puisque l’enduit est refait sur plus de la moitié d’un mur en brique ou en béton, il faut en principe isoler." : ""}`
    : l === "ailleurs" ? `Votre commune n’impose pas de délai. Après ${age} ans, un nettoyage protège tout de même la façade.${isoler ? " Mais refaire l’enduit sur plus de la moitié du mur oblige en principe à isoler." : ""}`
    : `Mieux vaut le voter un an à l’avance en copropriété.${isoler ? " Refaire l’enduit d’un mur en brique ou en béton obligera en principe à isoler." : ""}`;
  const ligne = (y: number, ok: boolean | null, nom: string, val: string) => <g transform={`translate(380 ${y})`}><circle cx="14" cy="0" r="14" fill={ok === null ? "#c9cfd3" : ok ? (nom === "Mairie" ? "#c9924e" : "#c2452d") : "#3f8f6b"} className="va" /><text className="c b" x="14" y="6">{ok === null ? "?" : ok ? "!" : "✓"}</text><text x="38" y="-4">{nom}</text><text className="g" x="38" y="18">{val}</text></g>;
  return (
    <Banc dit={`Façade ravalée en ${an}, il y a ${age} ans.`} titre={titre} texte={texte} message={`Ravalement de façade. Dernier ravalement vers ${an}, ${lieux.find((x) => x.id === l)!.nom.toLowerCase()}, mur en ${murs.find((x) => x.id === m)!.nom.toLowerCase()}, travaux : ${travaux.find((x) => x.id === t)!.nom.toLowerCase()}.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#eef1f2" /><g transform="translate(-14 30) scale(0.9)"><rect x="40" y="24" width="390" height="412" fill="#e7eef1" />
        <path d="M70 92L110 40H360L400 92Z" fill="#6f7b86" />{[150, 300].map((x) => <rect key={x} x={x} y="48" width="44" height="30" fill="#e8ecee" stroke="#4f5a64" strokeWidth="3" />)}
        <rect x="70" y="92" width="330" height="344" fill={m === "pierre" ? "#e5d9bf" : "#e9e5dc"} className="va" />
        {m === "pierre" && Array.from({ length: 14 }, (_, i) => <path key={i} d={`M70 ${116 + i * 24}H400`} className="fine" opacity="0.45" />)}
        {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <g key={`${r}${c}`}><rect x={98 + c * 104} y={112 + r * 80} width="62" height="54" fill="#7f9db0" stroke="#f4f1ea" strokeWidth="4" /><rect x={92 + c * 104} y={166 + r * 80} width="74" height="6" fill="#d6ccb8" /><rect x={100 + c * 104} y={172 + r * 80} width={8 + hasard(r * 3 + c) * 40} height={Math.min(22 + hasard(r * 3 + c + 20) * 30, 262 - r * 80)} fill="#4a4438" opacity={sale * 0.9} className="va" /></g>))}
        <rect x="70" y="92" width="330" height="344" fill="url(#crasse)" opacity={sale} className="va" /><defs><linearGradient id="crasse" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3d372e" /><stop offset="0.25" stopColor="#5e574b" stopOpacity="0.5" /><stop offset="1" stopColor="#5e574b" stopOpacity="0.2" /></linearGradient></defs>
        <rect x="190" y="376" width="90" height="60" fill="#1c3f94" /></g>
        <g transform="translate(380 70)"><text className="t" x="0" y="0">{age} ans</text><text className="g" x="2" y="26">depuis le dernier ravalement</text></g>
        {ligne(160, l === "ailleurs" ? false : du, "Obligation", l === "ailleurs" ? "Aucune dans la commune" : du ? "Dépassée" : `En ${an + 10}`)}
        {ligne(240, dp, "Mairie", dp ? "Déclaration préalable" : "Souvent rien à déposer")}
        {ligne(320, isoler, "Isolation", isoler ? "En principe obligatoire" : t === "enduit" ? "Pierre : non concernée" : "Non concernée")}
      </>}>
      <Curseur nom="Dernier ravalement" valeur={an} min={1976} max={2026} affiche={`${an}`} changer={setAn} />
      <Choix legende="La façade est" options={lieux} valeur={l} choisir={setL} />
      <Choix legende="Le mur" options={murs} valeur={m} choisir={setM} />
      <Choix legende="Les travaux prévus" options={travaux} valeur={t} choisir={setT} />
    </Banc>
  );
}
