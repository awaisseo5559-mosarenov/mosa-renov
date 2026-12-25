"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const murs = [{ id: "72", nom: "72 mm", e: 0.072, t: "On entend une conversation forte." }, { id: "98", nom: "98 mm", e: 0.098, t: "On n’entend plus la télévision à volume normal." }] as const;
const vues = [{ id: "une", nom: "Une fenêtre" }, { id: "deux", nom: "Deux fenêtres" }] as const;

export default function PoseCloison() {
  const [L, setL] = useState(68), [W, setW] = useState(38), [k, setK] = useState(58), [m, setM] = useState<"72" | "98">("72"), [f, setF] = useState<"une" | "deux">("deux");
  const l = L / 10, w = W / 10, q = murs.find((x) => x.id === m)!, pos = (l * k) / 100, a = (pos - q.e / 2) * w, b = (l - pos - q.e / 2) * w, e = Math.min(600 / l, 340 / w), X = 340 - (l * e) / 2, Y = 230 - (w * e) / 2, px = X + pos * e;
  const okA = a >= 9, okB = b >= 9 && f === "deux", min = Math.min(a, b);
  const [titre, texte] = okA && okB ? ["Deux vraies chambres", `Chacune a sa fenêtre et plus de 9 m². ${q.t}`] : okA && f === "une" ? ["Une chambre et un bureau", `La pièce de droite n’a pas de fenêtre : ce sera un bureau ou un dressing. Une imposte vitrée en haut du mur lui donnerait du jour. ${q.t}`] : min < 4 ? ["Un grand placard", "D’un côté, il reste moins de 4 m². Très bien pour un dressing ou une buanderie, trop peu pour vivre."] : ["Une pièce trop petite", `${fr(min)} m² d’un côté : c’est un bureau, ou une chambre d’enfant très serrée. Déplacez le mur ou changez de place.`];
  return (
    <Banc dit={`Cloison à ${fr(pos)} m : ${fr(a)} m² et ${fr(b)} m².`} titre={titre} texte={texte} message={`Cloison de ${fr(w)} m en ${q.nom} : deux pièces de ${fr(a)} et ${fr(b)} m², ${f === "une" ? "une seule fenêtre" : "deux fenêtres"}.`}
      vue={<>
        <rect x={X} y={Y} width={l * e} height={w * e} fill="#f8f5ee" /><rect x={X} y={Y} width={pos * e} height={w * e} fill={okA ? "#dbe9df" : "#f2e2d3"} style={{ transition: "fill 0.4s" }} /><rect x={px} y={Y} width={(l - pos) * e} height={w * e} fill={okB ? "#dbe9df" : "#f2e2d3"} style={{ transition: "fill 0.4s" }} />
        <path d={`M${X} ${Y}H${X + l * e}V${Y + w * e}H${X}Z`} fill="none" stroke="#1c3f94" strokeWidth="9" />
        {[0.18, ...(f === "deux" ? [0.82] : [])].map((c) => <g key={c}><path d={`M${X + l * e * c - 42} ${Y}h84`} stroke="#fff" strokeWidth="11" /><path d={`M${X + l * e * c - 42} ${Y}h84`} stroke="#6db2d8" strokeWidth="4" /></g>)}
        <g><rect x={px - q.e * e * 0.9} y={Y} width={q.e * e * 1.8} height={w * e - 78} fill="#c9924e" /><path d={`M${px} ${Y + w * e - 78}h62`} stroke="#c9924e" strokeWidth="4" /><path d={`M${px + 62} ${Y + w * e - 78}A62 62 0 0 1 ${px} ${Y + w * e - 16}`} className="cote" /><rect x={px - 15} y={Y + (w * e) / 2 - 42} width="30" height="30" rx="15" fill="#fff" stroke="#c9924e" strokeWidth="2.5" /><path d={`M${px - 6} ${Y + (w * e) / 2 - 27}h12m-12 0l4 -4m-4 4l4 4m8 -4l-4 -4m4 4l-4 4`} stroke="#c9924e" strokeWidth="2" fill="none" /></g>
        {[[X + (pos * e) / 2, a], [px + ((l - pos) * e) / 2, b]].map(([x, s], i) => <g key={i}><text className="c t" x={x} y={Y + (w * e) / 2 + 6} style={{ fontSize: 32 }}>{fr(s)}</text><text className="c g" x={x} y={Y + (w * e) / 2 + 30}>m²</text></g>)}
      </>}>
      <Curseur nom="Où mettre le mur" valeur={k} min={15} max={85} affiche={`${fr(pos)} m`} changer={setK} /><Curseur nom="Longueur de la pièce" valeur={L} min={40} max={110} affiche={`${fr(l)} m`} changer={setL} /><Curseur nom="Largeur" valeur={W} min={22} max={60} affiche={`${fr(w)} m`} changer={setW} />
      <Choix legende="La lumière" options={vues} valeur={f} choisir={setF} /><Choix legende="L’épaisseur" options={murs} valeur={m} choisir={setM} />
    </Banc>
  );
}
