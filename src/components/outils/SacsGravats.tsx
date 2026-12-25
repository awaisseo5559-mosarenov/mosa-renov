"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases, Choix, Curseur, fr } from "@/components/Reglages";

const pieces = [{ id: "sdb", nom: "Une salle de bain", kg: 900 }, { id: "cui", nom: "Une cuisine", kg: 450 }, { id: "plaf", nom: "Un plafond", kg: 380 }] as const;
const asc = [{ id: "oui", nom: "Avec ascenseur" }, { id: "non", nom: "Sans ascenseur" }] as const;

export default function SacsGravats() {
  const [c, setC] = useState(8), [s, setS] = useState(10), [v, setV] = useState<(typeof pieces)[number]["id"][]>(["sdb"]), [et, setE] = useState(3), [a, setA] = useState<"oui" | "non">("non");
  const kg = c * 165 + s * 75 + pieces.filter((x) => v.includes(x.id)).reduce((m, x) => m + x.kg, 0), sacs = Math.ceil(kg / 30), m3 = (kg / 1150) * 1.33, camions = Math.ceil(kg / 1000), marches = a === "non" ? Math.ceil(sacs / 2) * et * 18 : 0, vus = Math.min(sacs, 132);
  return (
    <Banc dit={`${sacs} sacs, ${fr(kg / 1000)} tonnes.`} titre={kg ? `${sacs} sacs de gravats` : "Rien à descendre"} texte={kg ? <>{fr(kg / 1000)} tonne{kg >= 2000 ? "s" : ""} et {fr(m3)} m³, soit {camions} petit{camions > 1 ? "s" : ""} camion{camions > 1 ? "s" : ""}. {marches ? `À deux, cela fait ${Math.ceil(sacs / 2)} voyages et ${marches.toLocaleString("fr-FR")} marches à descendre chacun. ${et > 3 ? "Un monte-charge en façade se discute." : ""}` : et ? "L’ascenseur est protégé et chargé à moitié : il a une limite de poids, et des voisins." : "De plain-pied, la brouette suffit."}</> : "Déplacez un curseur ou cochez une pièce."}
      message={`Démolition : ${c} m de cloisons, ${s} m² de sol carrelé${v.length ? `, ${pieces.filter((x) => v.includes(x.id)).map((x) => x.nom.toLowerCase()).join(", ")}` : ""}. Étage ${et}, ${a === "oui" ? "avec" : "sans"} ascenseur. Environ ${fr(kg / 1000)} t.`}
      vue={<>
        <rect y="412" width="680" height="48" fill="#b9b2a2" />
        <rect x="30" y={412 - 380} width="170" height="380" fill="#f3eee2" stroke="#1c3f94" strokeWidth="3" />{Array.from({ length: 8 }, (_, i) => { const y = 412 - (i + 1) * 47.5, la = i === et; return <g key={i}><rect x="32" y={y} width="166" height="46" fill={la ? "#e9c489" : "transparent"} style={{ transition: "fill 0.3s" }} />{[0, 1, 2].map((j) => <rect key={j} x={50 + j * 50} y={y + 11} width="26" height="26" fill="#cfe3ee" stroke="#8fa0ab" />)}{i < et && a === "non" && <path d={`M166 ${y + 47}l5 -9h4v-9h4v-9h4v-9h4v-10h4`} fill="none" stroke="#c2452d" strokeWidth="2.5" />}</g>; })}
        {a === "oui" && <><path d="M184 34V410" stroke="#8fa0ab" strokeWidth="3" /><rect className="va" x="174" y={412 - (et + 1) * 47.5 + 6} width="20" height="36" fill="#1c3f94" /></>}
        {Array.from({ length: vus }, (_, i) => { const r = Math.floor(i / 12), k = i % 12; return <path key={i} d={`M${232 + k * 22} ${410 - r * 22}q-3 -10 1 -17h15q4 7 1 17z`} fill={i % 3 ? "#f8f9f8" : "#e4e9ec"} stroke="#5f6f7a" strokeWidth="1.3" style={{ animation: `paraitre 0.2s ${Math.min(0.9, i * 0.008)}s both` }} />; })}{sacs > vus && <text x="236" y="152" className="g">et {sacs - vus} sacs de plus</text>}
        {Array.from({ length: Math.min(camions, 6) }, (_, i) => <g key={i} transform={`translate(520 ${360 - i * 60})`} style={{ animation: "paraitre 0.3s both" }}><rect width="86" height="34" y="4" fill="#c9924e" /><path d="M90 12H118L132 26V38H90Z" fill="#1c3f94" /><circle cx="22" cy="42" r="9" fill="#0f1b2d" /><circle cx="110" cy="42" r="9" fill="#0f1b2d" /></g>)}{camions > 6 && <text x="522" y="46">× {camions}</text>}
      </>}>
      <Curseur nom="Cloisons à abattre" valeur={c} min={0} max={30} affiche={`${c} m`} changer={setC} /><Curseur nom="Carrelage et chape à enlever" valeur={s} min={0} max={80} affiche={`${s} m²`} changer={setS} /><Cases legende="Et aussi" options={pieces} valeurs={v} changer={setV} />
      <Curseur nom="Étage" valeur={et} min={0} max={7} affiche={et ? `${et}e`.replace("1e", "1er") : "Rez-de-chaussée"} changer={setE} /><Choix legende="Dans l’immeuble" options={asc} valeur={a} choisir={setA} />
    </Banc>
  );
}
