"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases, Choix, Curseur, fr } from "@/components/Reglages";

const teintes = [{ id: "vert", nom: "Vert de Seine", c: "#5f7f70" }, { id: "bleu", nom: "Bleu d’encre", c: "#33507a" }, { id: "terre", nom: "Terre claire", c: "#c79a78" }] as const;
const plus = [{ id: "plafond", nom: "Le plafond" }, { id: "sous", nom: "Une sous-couche" }] as const;

/** La pièce dépliée à plat : quatre murs côte à côte, le plafond au-dessus, et les pots alignés. */
export default function LitresPeinture() {
  const [s, setS] = useState(18), [h, setH] = useState(26), [t, setT] = useState<(typeof teintes)[number]["id"]>("vert"), [o, setO] = useState<(typeof plus)[number]["id"][]>(["plafond"]);
  const b = Math.sqrt(s / 1.35), a = s / b, hm = h / 10, murs = 2 * (a + b) * hm - 4.5, plaf = o.includes("plafond") ? s : 0;
  const lm = murs / 5, lp = plaf / 5, ls = o.includes("sous") ? (murs + plaf) / 10 : 0, total = lm + lp + ls;
  const e = Math.min(430 / (a + b), 158 / hm, 188 / b), H = hm * e, c = teintes.find((x) => x.id === t)!;
  const murs4 = [a, b, a, b].map((x, i) => ({ l: x * e, x: i % 2 ? 24 + a * e : 24, y: i < 2 ? 22 : 34 + H }));
  const pots: { l: number; c: string }[] = [];
  for (const [litres, teinte] of [[lm, c.c], [lp, "#fff"], [ls, "#dfe5e7"]] as const) { let r = Math.ceil(litres / 2.5) * 2.5; while (r >= 10) { pots.push({ l: 10, c: teinte }); r -= 10; } while (r > 0) { pots.push({ l: 2.5, c: teinte }); r -= 2.5; } }
  let px = 20;
  return (
    <Banc dit={`Pièce dépliée : ${fr(murs, 0)} m² de murs, ${fr(total, 0)} litres.`} titre={`${fr(Math.ceil(total), 0)} litres`} texte={<>Pour {fr(murs, 0)} m² de murs{plaf > 0 && <> et {s} m² de plafond</>}, en deux couches. {total > 25 ? "À cette taille, mieux vaut tout commander d’un coup : deux fabrications n’ont pas exactement la même teinte." : "Gardez le fond du dernier pot pour les retouches."}</>}
      message={`Peinture : pièce de ${s} m², plafond à ${fr(hm)} m, environ ${fr(murs, 0)} m² de murs${plaf ? ", plafond compris" : ""}. Teinte ${c.nom}.`}
      vue={<>
        {murs4.map(({ l, x, y }, i) => <g key={i}>
          <rect className="va" x={x} y={y} width={l} height={H} fill={c.c} stroke="#1c3f94" strokeWidth="1.5" />
          {i % 2 === 0 ? <rect className="va" x={x + l * 0.3} y={y + H * 0.18} width={l * 0.4} height={H * 0.45} fill="#e9f0f6" stroke="#fff" strokeWidth="5" /> : i === 1 ? <rect className="va" x={x + l * 0.4} y={y + H * 0.2} width={l * 0.24} height={H * 0.8} fill="#f6f3ec" /> : null}
        </g>)}
        <rect className="va" x={44 + (a + b) * e} y="22" width={a * e * 0.72} height={b * e * 0.72 * 1.35} fill={plaf ? "#fff" : "#e6eaec"} stroke="#1c3f94" strokeWidth="1.5" />
        <text className="g" x={54 + (a + b) * e} y="46">{plaf ? "Plafond" : "Plafond gardé"}</text>
        {pots.slice(0, 14).map((p, i) => { const g = p.l === 10, w = g ? 50 : 32, hh = g ? 56 : 36, x = px; px += w + 12; return <g key={i}><rect x={x} y={440 - hh} width={w} height={hh} rx="3" fill="#dfe5e7" stroke="#1c3f94" strokeWidth="1.5" /><rect x={x} y={440 - hh + (g ? 16 : 10)} width={w} height={g ? 24 : 15} fill={p.c} /><ellipse cx={x + w / 2} cy={440 - hh} rx={w / 2} ry={g ? 6 : 4} fill={p.c} stroke="#1c3f94" strokeWidth="1.5" /></g>; })}
      </>}>
      <Curseur nom="Surface au sol" valeur={s} min={6} max={45} affiche={`${s} m²`} changer={setS} />
      <Curseur nom="Hauteur sous plafond" valeur={h} min={23} max={36} affiche={`${fr(hm)} m`} changer={setH} />
      <Cases legende="Et aussi" options={plus} valeurs={o} changer={setO} />
      <Choix legende="Une teinte" options={teintes} valeur={t} choisir={setT} />
    </Banc>
  );
}
