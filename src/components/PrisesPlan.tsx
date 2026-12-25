"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Choix, Curseur } from "@/components/Reglages";

const niveaux = [{ id: "mini", nom: "Le minimum de la norme" }, { id: "confort", nom: "Le confort" }] as const;
type Piece = { id: string; nom: string; x: number; y: number; l: number; h: number; mini: number; plus: number };

/** Place les prises là où l'on s'en sert : au-dessus du plan de travail, de chaque côté du lit. [u, v] va de 0 à 1 le long des murs. */
function places(p: Piece): [number, number][] {
  const lit = 58 / (p.l - 38);
  if (p.id === "s") return [[0, 0.22], [0, 0.82], [0.32, 1], [0.7, 1], [1, 0.5], [0.5, 0], [1, 0.9], [0, 0.52], [0.51, 1], [0.22, 0], [0.8, 0]];
  if (p.id === "c") return [[0.16, 0], [0.84, 0], [0, 0.75], [0.38, 0], [0.62, 0], [1, 0.75], [1, 0.45], [0.5, 1], [0, 0.45]];
  if (p.id === "e") return [[1, 0.25], [0, 0.85]];
  return [[0.5 - lit, 0.1], [0.5 + lit, 0.1], [1, 0.85], [0.5 - lit, 0.3], [0.5 + lit, 0.3], [0, 0.85]];
}
const murs = (p: Piece, n: number) => places(p).slice(0, n).map(([u, v]) => [(p.x + 19 + u * (p.l - 38)).toFixed(1), (p.y + 19 + v * (p.h - 38)).toFixed(1)]);

/** Un appartement et ses prises : le minimum de la norme, puis ce que l'on vit vraiment. */
export default function PrisesPlan() {
  const [sejour, setSejour] = useState(24);
  const [cuisine, setCuisine] = useState(8);
  const [chambres, setChambres] = useState(2);
  const [n, setN] = useState<(typeof niveaux)[number]["id"]>("mini");
  const plus = n === "confort";
  const lS = Math.min(470, Math.max(330, (660 * sejour) / (sejour + cuisine * 1.6))), lC = (660 - 120) / chambres;
  const pieces: Piece[] = [
    { id: "s", nom: "Séjour", x: 10, y: 10, l: lS, h: 240, mini: sejour >= 28 ? 7 : 5, plus: sejour >= 28 ? 4 : 3 },
    { id: "c", nom: "Cuisine", x: 10 + lS, y: 10, l: 660 - lS, h: 240, mini: cuisine > 4 ? 6 : 3, plus: cuisine > 4 ? 3 : 1 },
    { id: "e", nom: "Entrée", x: 10, y: 250, l: 120, h: 190, mini: 1, plus: 1 },
    ...Array.from({ length: chambres }, (_, i) => ({ id: `ch${i}`, nom: chambres > 1 ? `Chambre ${i + 1}` : "Chambre", x: 130 + i * lC, y: 250, l: lC, h: 190, mini: 3, plus: 3 })),
  ];
  const nb = (p: Piece) => p.mini + (plus ? p.plus : 0);
  const total = pieces.reduce((s, p) => s + nb(p), 0), circuits = Math.ceil((total - nb(pieces[1])) / 8);
  return (
    <div className="planbain prises">
      <div className="planbain-vue">
        <svg viewBox="0 0 680 450" role="img" aria-label={`Appartement avec ${total} prises : ${pieces.map((p) => `${p.nom} ${nb(p)}`).join(", ")}.`}>
          {pieces.map((p) => (
            <g key={p.id}>
              <rect className="pr-piece" x={p.x} y={p.y} width={p.l} height={p.h} />
              {p.id === "s" && <g className="pr-meuble"><rect x={p.x + p.l / 2 - 75} y={p.y + 142} width="150" height="52" rx="8" /><rect x={p.x + p.l / 2 - 62} y={p.y + 142} width="124" height="18" rx="5" /></g>}
              {p.id === "c" && <g className="pr-meuble"><rect x={p.x + 12} y={p.y + 36} width={p.l - 24} height="34" /><circle cx={p.x + p.l / 2} cy={p.y + 53} r="9" /></g>}
              {p.id.startsWith("ch") && <g className="pr-meuble"><rect x={p.x + p.l / 2 - 38} y={p.y + 38} width="76" height="62" rx="5" /><rect x={p.x + p.l / 2 - 30} y={p.y + 44} width="60" height="17" rx="4" /></g>}
              <text className="pr-nom" x={p.x + p.l / 2} y={p.y + (p.id === "s" ? 92 : p.id === "c" ? 124 : p.id === "e" ? 96 : 130)}>{p.nom}</text>
              <text className="pr-nb" key={nb(p)} x={p.x + p.l / 2} y={p.y + (p.id === "s" ? 126 : p.id === "c" ? 160 : p.id === "e" ? 130 : 163)}>{nb(p)}</text>
              {murs(p, nb(p)).map(([x, y], i) => <g key={`${n}${i}`} className={`pr-prise${i >= p.mini ? " pr-prise--plus" : ""}`} style={{ "--i": i } as React.CSSProperties}><circle cx={x} cy={y} r="10" /><path d={`M${+x - 3.6} ${y}h.01M${+x + 3.6} ${y}h.01`} /></g>)}
            </g>
          ))}
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        <Choix legende="Je veux voir" options={niveaux} valeur={n} choisir={setN} />
        <Curseur nom="Séjour" valeur={sejour} min={12} max={45} affiche={`${sejour} m²`} changer={setSejour} />
        <Curseur nom="Cuisine" valeur={cuisine} min={3} max={16} affiche={`${cuisine} m²`} changer={setCuisine} />
        <Curseur nom="Chambres" valeur={chambres} min={1} max={3} affiche={`${chambres}`} changer={setChambres} />
        <div className="pb-verdict" aria-live="polite">
          <strong key={total}>{total} prises</strong>
          <p key={n + circuits}>{plus ? "Deux de chaque côté du lit, une près du canapé, une au bon endroit pour l’aspirateur." : "C’est ce que la norme demande dans un logement rénové. Cela suffit, avec quelques multiprises."} Prévoyez au moins {circuits} circuit{circuits > 1 ? "s" : ""}, plus ceux de la cuisine.</p>
        </div>
        <Joindre message={`Électricité : séjour ${sejour} m², cuisine ${cuisine} m², ${chambres} chambre${chambres > 1 ? "s" : ""}, environ ${total} prises (${plus ? "confort" : "minimum"}).`}>Joindre ce plan à ma demande</Joindre>
      </form>
    </div>
  );
}
