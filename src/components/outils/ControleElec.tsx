"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases } from "@/components/Reglages";

const signes = [
  { id: "fusible", nom: "Des fusibles", x: 92, y: 176, g: 2, dit: "remplacer le tableau" },
  { id: "pasdiff", nom: "Pas de bouton « test » au tableau", x: 92, y: 220, g: 3, dit: "ajouter une protection différentielle" },
  { id: "terre", nom: "Prises à deux trous", x: 382, y: 356, g: 2, dit: "faire mesurer la terre" },
  { id: "tissu", nom: "Fils apparents ou en tissu", x: 356, y: 120, g: 3, dit: "remplacer les fils abîmés" },
  { id: "bain", nom: "Prise près de la douche", x: 582, y: 250, g: 3, dit: "déplacer la prise de la salle de bain" },
  { id: "chaud", nom: "Une prise qui chauffe", x: 450, y: 356, g: 3, dit: "couper le circuit qui chauffe" },
  { id: "multi", nom: "Des multiprises partout", x: 378, y: 392, g: 1, dit: "ajouter des prises" },
] as const;

/** Un logement en coupe : chaque signe coché allume un point. Le pire décide du verdict. */
export default function ControleElec() {
  const [v, setV] = useState<(typeof signes)[number]["id"][]>(["pasdiff"]);
  const actifs = signes.filter((s) => v.includes(s.id)), pire = Math.max(0, ...actifs.map((s) => s.g)), urgents = actifs.filter((s) => s.g === 3);
  const [titre, texte] = pire === 0 ? ["Rien d’alarmant", "Un contrôle reste utile après quinze ans, ou avant de louer. Testez votre différentiel une fois par mois."]
    : pire === 1 ? ["Du confort à gagner", "Aucun danger immédiat. Quelques prises de plus éviteront les rallonges, qui chauffent."]
    : pire === 2 ? ["À prévoir cette année", `Il faut ${actifs.map((s) => s.dit).join(", ")}. Deux jours suffisent souvent.`]
    : [v.includes("chaud") ? "Coupez ce circuit" : "À traiter en premier", `Commencez par ${urgents.map((s) => s.dit).join(", ")}. ${actifs.length > 3 ? "Avec autant de signes, une rénovation complète mérite d’être chiffrée aussi." : actifs.length > 1 ? "Le reste peut se faire ensuite." : "Une demi-journée suffit souvent."}`];
  return (
    <Banc dit={`Logement en coupe, ${actifs.length} points relevés. ${titre}.`} titre={titre} texte={texte} message={`Contrôle électrique : ${actifs.length ? actifs.map((s) => s.nom.toLowerCase()).join(", ") : "aucun signe visible"}.`}
      vue={<>
        <rect x="30" y="60" width="620" height="350" fill="#f6f3ec" stroke="#1c3f94" strokeWidth="3" /><path d="M154 60V410M490 60V410" stroke="#1c3f94" strokeWidth="3" /><rect x="494" y="64" width="153" height="343" fill="#dfeaf0" /><path d="M30 410H650" stroke="#b98f5b" strokeWidth="12" />
        <text className="c g" x="92" y="90">Entrée</text><text className="c g" x="322" y="90">Séjour</text><text className="c g" x="570" y="90">Bain</text>
        <rect x="62" y="150" width="60" height="96" rx="3" fill="#fff" stroke="#1c3f94" strokeWidth="2" />{[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={68 + c * 12.5} y={160 + r * 28} width="10" height="18" fill={v.includes("fusible") ? "#e8dcc4" : "#c9d3d8"} />))}
        <path d="M196 396V342Q196 332 206 332H212V316Q212 304 224 304H300Q312 304 312 316V332H318Q328 332 328 342V396Z" fill="#7f9c8b" /><path d="M212 340H312V366H212Z" fill="#96b0a2" /><path d="M204 396V404M320 396V404" stroke="#0f1b2d" strokeWidth="4" />
        <path d={v.includes("tissu") ? "M356 66C350 84 366 96 354 120" : "M356 66V106"} stroke={v.includes("tissu") ? "#9a6a35" : "#1c3f94"} strokeWidth={v.includes("tissu") ? 4 : 2} fill="none" /><path d="M334 138Q356 92 378 138Z" fill="#c9924e" />
        {[382, 450].map((x) => <g key={x}><rect x={x - 13} y="343" width="26" height="26" rx="4" fill="#fff" stroke="#1c3f94" strokeWidth="2" /><circle cx={x - 4} cy="356" r="2" fill="#0f1b2d" /><circle cx={x + 4} cy="356" r="2" fill="#0f1b2d" />{!v.includes("terre") && <circle cx={x} cy="350" r="2" fill="#0f1b2d" />}</g>)}
        {v.includes("multi") && <path d="M450 369V392H404M352 386H404V398H352Z" fill="#fff" stroke="#0f1b2d" strokeWidth="2" />}
        <path d="M618 404V170Q618 156 604 156H596M588 156H604" fill="none" stroke="#5e7fb0" strokeWidth="4" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${590 + i * 4} 166V${300 + (i % 2) * 40}`} stroke="#7fb0cf" strokeWidth="1.5" strokeDasharray="8 8" />)}<rect x="570" y="238" width="24" height="24" rx="4" fill="#fff" stroke="#1c3f94" strokeWidth="2" opacity={v.includes("bain") ? 1 : 0.25} />
        {signes.map((s) => { const on = v.includes(s.id), c = s.g === 3 ? "#c2452d" : s.g === 2 ? "#c9924e" : "#5f7f70"; return <g key={s.id} style={{ opacity: on ? 1 : 0, transition: "opacity 0.3s" }}><circle className="va" cx={s.x} cy={s.y} r={on ? 27 : 8} fill={c} opacity="0.2" /><circle cx={s.x} cy={s.y} r="17" fill="none" stroke={c} strokeWidth="4" /></g>; })}
        <g transform="translate(36 442)"><circle r="7" fill="#c2452d" /><text x="14" y="6" className="g">Urgent</text><circle cx="110" r="7" fill="#c9924e" /><text x="124" y="6" className="g">À prévoir</text><circle cx="238" r="7" fill="#5f7f70" /><text x="252" y="6" className="g">Confort</text></g>
      </>}>
      <Cases legende="Je vois" options={signes} valeurs={v} changer={setV} />
    </Banc>
  );
}
