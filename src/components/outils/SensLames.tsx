"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { hasard as hz } from "./hasard";
import { Choix, Curseur, fr } from "@/components/Reglages";

const cotes = [{ id: "bout", nom: "Au bout de la pièce" }, { id: "long", nom: "Sur le grand côté" }] as const;
const sens = [{ id: "h", nom: "Dans la longueur" }, { id: "v", nom: "Dans la largeur" }] as const;

export default function SensLames() {
  const [L, setL] = useState(52), [W, setW] = useState(34), [c, setC] = useState<"bout" | "long">("bout"), [s, setS] = useState<"h" | "v">("h");
  const lo = Math.max(L, W) / 10, la = Math.min(L, W) / 10, e = Math.min(560 / lo, 350 / la), X = 350 - (lo * e) / 2, Y = 232 - (la * e) / 2, w = lo * e, h = la * e;
  const lumiere = (c === "bout") === (s === "h"), etroit = lo / la > 2.3, p = 0.18 * e, n = Math.ceil((s === "h" ? h : w) / p), long = s === "h" ? w : h, u = 1.4 * e;
  const [titre, texte] = s === "v" && etroit ? ["Un effet d’échelle", "Dans une pièce si étroite, des lames en travers font penser à des barreaux. Elles l’élargissent un peu, mais fatiguent l’œil."]
    : lumiere ? ["Le bon sens", `La lumière glisse le long des joints et les efface.${s === "h" ? " La pièce paraît plus longue." : " La pièce paraît plus large."}`]
    : etroit ? ["La longueur d’abord", "La lumière marque un peu les joints, mais dans un couloir la règle est claire : on suit la marche."]
    : ["Les joints se voient", "La lumière arrive en travers et chaque joint projette une petite ombre. À garder seulement si le plancher dessous l’impose."];
  return (
    <Banc dit={`Pièce de ${fr(lo)} sur ${fr(la)} m, lames ${s === "h" ? "dans la longueur" : "dans la largeur"} : ${titre}.`} titre={titre} texte={texte} message={`Pose de parquet : pièce de ${fr(lo)} × ${fr(la)} m, lames ${s === "h" ? "dans la longueur" : "dans la largeur"}, soit environ ${Math.ceil(lo * la * 1.06)} m² à commander.`}
      vue={<>
        <defs><linearGradient id="jour" x2={c === "bout" ? "1" : "0"} y2={c === "bout" ? "0" : "1"}><stop stopColor="#fff8e2" stopOpacity="0.85" /><stop offset="0.65" stopColor="#fff8e2" stopOpacity="0" /></linearGradient><clipPath id="sol5"><rect className="va" x={X} y={Y} width={w} height={h} /></clipPath></defs>
        <g clipPath="url(#sol5)">
          <rect x={X} y={Y} width={w} height={h} fill="#c99b62" />
          {Array.from({ length: n }, (_, i) => { const d = hz(i) * u; return <g key={`${s}${i}`} style={{ animation: `paraitre 0.35s ${i * 0.02}s both` }}>{Array.from({ length: Math.ceil(long / u) + 1 }, (_, j) => { const a = j * u - d; return s === "h" ? <rect key={j} x={X + a} y={Y + i * p} width={u} height={p} fill="#c99b62" stroke={lumiere ? "#b58750" : "#7a5527"} strokeWidth={lumiere ? 0.8 : 1.8} style={{ filter: `brightness(${0.93 + hz(i * 13 + j) * 0.16})` }} /> : <rect key={j} x={X + i * p} y={Y + a} width={p} height={u} fill="#c99b62" stroke={lumiere ? "#b58750" : "#7a5527"} strokeWidth={lumiere ? 0.8 : 1.8} style={{ filter: `brightness(${0.93 + hz(i * 13 + j) * 0.16})` }} />; })}</g>; })}
          <rect x={X} y={Y} width={w} height={h} fill="url(#jour)" />
        </g>
        <rect className="va" x={X} y={Y} width={w} height={h} fill="none" stroke="#1c3f94" strokeWidth="6" />
        {c === "bout" ? <><path className="va" d={`M${X} ${Y + h * 0.22}V${Y + h * 0.78}`} stroke="#fff" strokeWidth="9" /><path className="va" d={`M${X} ${Y + h * 0.22}V${Y + h * 0.78}`} stroke="#6db2d8" strokeWidth="4" />{[0.3, 0.5, 0.7].map((k) => <path key={k} className="va" d={`M${X - 34} ${Y + h * k}h22m-7 -6l7 6l-7 6`} fill="none" stroke="#c9924e" strokeWidth="3" />)}</>
          : <><path className="va" d={`M${X + w * 0.25} ${Y}H${X + w * 0.75}`} stroke="#fff" strokeWidth="9" /><path className="va" d={`M${X + w * 0.25} ${Y}H${X + w * 0.75}`} stroke="#6db2d8" strokeWidth="4" />{[0.35, 0.5, 0.65].map((k) => <path key={k} className="va" d={`M${X + w * k} ${Y - 34}v22m-6 -7l6 7l6 -7`} fill="none" stroke="#c9924e" strokeWidth="3" />)}</>}
        <text className="c" x="350" y={Math.min(452, Y + h + 30)}>{fr(lo)} m</text>
      </>}>
      <Curseur nom="Longueur" valeur={L} min={20} max={90} affiche={`${fr(L / 10)} m`} changer={(v) => { setL(v); if (v < W) setW(v); }} /><Curseur nom="Largeur" valeur={W} min={10} max={60} affiche={`${fr(W / 10)} m`} changer={(v) => { setW(v); if (v > L) setL(v); }} />
      <Choix legende="La fenêtre" options={cotes} valeur={c} choisir={setC} /><Choix legende="Les lames" options={sens} valeur={s} choisir={setS} />
    </Banc>
  );
}
