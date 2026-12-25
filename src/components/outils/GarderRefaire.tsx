"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix } from "@/components/Reglages";

const objets = [{ id: "moulure", nom: "Moulures" }, { id: "parquet", nom: "Parquet" }, { id: "cheminee", nom: "Cheminée" }] as const;
const etats = [{ id: "0", nom: "Terni ou encrassé" }, { id: "1", nom: "Abîmé par endroits" }, { id: "2", nom: "Manquant en partie" }] as const;
type Ob = (typeof objets)[number]["id"];
const verdicts: Record<Ob, [string, string][]> = {
  moulure: [["On nettoie", "Dix couches de peinture noient le dessin. On les retire avec un décapant adapté au plâtre, sans gratter, puis on repeint en couches fines."], ["On répare sur place", "Une fissure se rebouche, un angle cassé se remodèle au plâtre. Le raccord disparaît sous la peinture."], ["On moule la partie manquante", "Une empreinte est prise sur un morceau intact, puis le staffeur tire la même moulure en plâtre et la scelle."]],
  parquet: [["On ponce", "Un parquet massif supporte plusieurs ponçages dans sa vie. On mesure l’épaisseur au-dessus de la languette avant de décider."], ["On change quelques lames", "Les lames neuves viennent d’un placard ou d’un marchand de matériaux anciens, puis on ponce le tout pour unir la couleur."], ["On complète, ou on déplace", "On regroupe les lames saines dans les pièces de réception, et l’on pose un parquet neuf assorti dans les chambres."]],
  cheminee: [["On nettoie le marbre", "Savon neutre, eau, patience. Jamais de vinaigre ni de produit acide : il attaque le marbre pour de bon."], ["On recolle et on mastique", "Un éclat se comble avec une résine teintée. Un manteau qui bouge se dépose, se rescelle et se remet en place."], ["On cherche la pièce d’époque", "Tablettes et jambages se trouvent chez les marchands de cheminées anciennes. Mesurez avant : les tailles ne sont pas standard."]],
};

const Moulure = ({ n }: { n: number }) => <>
  <rect x="60" y="70" width="560" height="320" fill="#f6f3ec" />
  {[0, 1, 2].map((r) => <rect key={r} x="60" y={96 + r * 26} width="560" height={r === 1 ? 20 : 12} fill={["#e1dbcc", "#eee9dc", "#d6cfbd"][r]} />)}
  {Array.from({ length: 10 }, (_, i) => { const mal = n === 0 ? false : n === 1 ? i === 3 || i === 7 : i > 5; return (
    <g key={i} style={{ transform: `translate(${88 + i * 56}px, 222px)` }}>
      <path className="va" d="M0 42C-18 26 -20 0 0 -22C20 0 18 26 0 42Z" fill={mal ? (n === 2 ? "#f7ecdd" : "#e5c59b") : n === 0 ? "#c9c0ab" : "#ddd5c3"} stroke={mal ? "#a8723a" : "#a99f88"} strokeWidth="2" strokeDasharray={mal && n === 2 ? "5 5" : undefined} />
      <circle className="va" cy="62" r="9" fill={mal ? "#e5c59b" : "#d6cfbd"} />
    </g>); })}
  <rect x="60" y="316" width="560" height="14" fill="#d6cfbd" />
</>;
const Parquet = ({ n }: { n: number }) => <>
  <rect x="60" y="70" width="560" height="320" fill="#a97a45" />
  <svg x="60" y="70" width="560" height="320" viewBox="0 0 560 320">
    {Array.from({ length: 8 }, (_, c) => Array.from({ length: 14 }, (_, r) => {
      const h = (c * 5 + r * 11) % 13, mal = n === 1 ? h === 4 : n === 2 ? c > 4 && r > 4 : false, y = r * 30 - 60, m = c % 2;
      return <path key={`${c}-${r}`} className="va" d={m ? `M${c * 70} ${y}L${c * 70 + 70} ${y + 40}V${y + 70}L${c * 70} ${y + 30}Z` : `M${c * 70} ${y + 40}L${c * 70 + 70} ${y}V${y + 30}L${c * 70} ${y + 70}Z`} fill={mal ? (n === 2 ? "#f6f3ec" : "#efd3a8") : n === 0 ? ["#9b7446", "#8f6a3f", "#a47c4c"][h % 3] : ["#c79a60", "#bd8f55", "#d0a66e"][h % 3]} stroke="#6f4f2b" strokeWidth="1.5" />;
    }))}
  </svg>
</>;
const Cheminee = ({ n }: { n: number }) => <>
  <rect x="60" y="70" width="560" height="320" fill="#eceae2" /><path d="M60 376H620" stroke="#a97a45" strokeWidth="28" />
  <rect x="236" y="84" width="208" height="112" fill="#cfe0e8" stroke="#c9924e" strokeWidth="8" />
  <g className="va" fill={n === 0 ? "#cfc8bd" : "#f4f2ee"} stroke="#8c867c" strokeWidth="2">
    <rect className="va" x="188" y="206" width="304" height="20" strokeDasharray={n === 2 ? "7 6" : undefined} fill={n === 2 ? "#f7ecdd" : undefined} stroke={n === 2 ? "#a8723a" : undefined} />
    <rect x="206" y="226" width="268" height="38" /><rect x="206" y="264" width="46" height="98" /><rect x="428" y="264" width="46" height="98" />
  </g>
  <rect x="252" y="264" width="176" height="98" fill="#2a2f36" /><path d="M280 362V320C280 292 400 292 400 320V362" fill="none" stroke="#59616b" strokeWidth="6" />
  <path className="va" d="M340 226c-16 12 -4 20 0 38M340 226c14 10 22 18 34 20" fill="none" stroke="#b7ac9c" strokeWidth="2.5" />
  <g className="va" style={{ opacity: n === 1 ? 1 : 0 }} fill="#e5c59b" stroke="#a8723a" strokeWidth="2"><path d="M206 264l26 0l-10 22l-16 6Z" /><path d="M446 226h28v24Z" /></g>
</>;

/** Un élément ancien, son état, et ce que l'on en fait. */
export default function GarderRefaire() {
  const [o, setO] = useState<Ob>("moulure"), [e, setE] = useState<(typeof etats)[number]["id"]>("1");
  const [titre, texte] = verdicts[o][+e], n = +e, nom = objets.find((x) => x.id === o)!.nom.toLowerCase(), etat = etats[n].nom.toLowerCase();
  return (
    <Banc dit={`${nom}, ${etat} : ${titre}.`} titre={titre} texte={texte} message={`Dans mon appartement ancien : ${nom}, état ${etat}. Je voudrais les conserver.`}
      vue={<><rect width="680" height="460" fill="#e7eef1" /><g key={o} className="ligne-devis">{o === "moulure" ? <Moulure n={n} /> : o === "parquet" ? <Parquet n={n} /> : <Cheminee n={n} />}</g>
        <rect x="60" y="410" width="22" height="22" fill={n === 0 ? "#c9c0ab" : "#e5c59b"} stroke="#a8723a" /><text x="94" y="427">{["À nettoyer", "À réparer", "À retrouver ou refaire"][n]}</text></>}>
      <Choix legende="Chez vous, il reste" options={objets} valeur={o} choisir={setO} />
      <Choix legende="Dans quel état ?" options={etats} valeur={e} choisir={setE} />
    </Banc>
  );
}
