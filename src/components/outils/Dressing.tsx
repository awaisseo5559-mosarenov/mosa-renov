"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Curseur, fr } from "@/components/Reglages";
import { hasard } from "@/components/outils/hasard";

const teintes = ["#1c3f94", "#8fa399", "#c9924e", "#33475c", "#c2452d", "#d8cdb9", "#5f7f95", "#e9e4d8"];

export default function Dressing() {
  const [l, setL] = useState(240), [r, setR] = useState(12), [c, setC] = useState(40), [p, setP] = useState(24), [s, setS] = useState(10);
  const besoins = [{ t: "long", w: r ? Math.max(40, r * 4) : 0 }, { t: "double", w: c ? Math.max(40, c * 1.25) : 0 }, { t: "pulls", w: p ? Math.max(40, (p / 40) * 50) : 0 }, { t: "paires", w: s ? Math.max(40, (s / 24) * 60) : 0 }].filter((x) => x.w);
  const total = besoins.reduce((a, b) => a + b.w, 0), reste = l - total, serre = reste < 0 ? l / total : 1, libre = reste >= 35;
  const cols = [...besoins.map((b) => ({ ...b, w: b.w * serre + (reste >= 0 && !libre && besoins.length ? reste / besoins.length : 0) })), ...(libre ? [{ t: "libre", w: reste }] : [])];
  const k = Math.min(2, 580 / l), x0 = 340 - (l * k) / 2, ht = 52, sol = 420, tab = 112;
  const [titre, texte] = total === 0 ? ["Un dressing de moine", "Ajoutez quelques vêtements pour voir le meuble se remplir."] : reste < -15 ? [`Il manque ${fr(-reste)} cm`, "Vos vêtements seront serrés. Passez les manteaux d’été ailleurs, utilisez la hauteur, ou trouvez un deuxième mur."]
    : libre ? [`Il reste ${fr(reste)} cm`, "De quoi ajouter des tiroirs, un miroir ou une petite coiffeuse. Gardez-en un peu vide : une garde-robe grandit."] : ["Tout rentre, juste bien", "Chaque chose a sa colonne. Les valises et les couettes vont tout en haut."];
  return (
    <Banc dit={`Dressing de ${l} centimètres. ${titre}.`} titre={titre} texte={texte} message={`Dressing de ${l} cm : ${r} robes et manteaux, ${c} chemises et vestes, ${p} pulls, ${s} paires de chaussures.`}
      vue={<>
        <rect x="24" y="30" width="632" height="390" fill="#e8ecec" /><rect x="24" y={sol} width="632" height="16" fill="#b98f5a" /><rect x={x0 - 6} y={ht - 6} width={l * k + 12} height={sol - ht + 6} fill="#8d6738" />
        {cols.map((col, i) => { const x = x0 + cols.slice(0, i).reduce((a, b) => a + b.w, 0) * k, w = col.w * k, g = w - 6;
          const habits = (y: number, n: number, long: number, base: number) => { const q = Math.min(Math.max(1, Math.round(n)), 34), e = (g - 10) / q; return <g><path d={`M${x + 3} ${y}h${g}`} stroke="#7d8a92" strokeWidth="4" />{Array.from({ length: q }, (_, j) => <rect key={j} x={x + 8 + j * e} y={y + 4} width={Math.max(2, Math.min(e - 1.2, 13))} height={long - hasard(base + j) * long * 0.22} rx="1.5" fill={teintes[Math.floor(hasard(base + j * 7) * 8)]} />)}</g>; };
          return <g key={col.t} style={{ animation: "paraitre 0.4s both" }}><rect x={x + 3} y={ht} width={g} height={sol - ht} fill="#f5ead6" /><path d={`M${x + 3} ${tab}h${g}`} stroke="#8d6738" strokeWidth="5" />
            {col.t !== "libre" && g > 46 && <rect x={x + 12} y={tab - 38} width={Math.min(g - 20, 72)} height="35" rx="3" fill={i % 2 ? "#33475c" : "#a9b8b0"} />}
            {col.t === "long" && <>{habits(tab + 16, r, 212, 11)}</>}
            {col.t === "double" && <>{habits(tab + 14, c / 2, 112, 53)}<path d={`M${x + 3} 266h${g}`} stroke="#8d6738" strokeWidth="3" />{habits(280, c / 2, 112, 97)}</>}
            {col.t === "pulls" && [0, 1, 2, 3, 4].map((e) => <g key={e}><path d={`M${x + 3} ${174 + e * 61}h${g}`} stroke="#8d6738" strokeWidth="4" />{Array.from({ length: Math.min(5, Math.max(0, Math.ceil((p - e * 8 * Math.max(1, Math.floor(col.w / 45))) / 2 / Math.max(1, Math.floor(col.w / 45))))) }, (_, j) => <rect key={j} x={x + 10} y={164 + e * 61 - j * 8.6} width={g - 14} height="7.6" rx="3" fill={teintes[Math.floor(hasard(200 + e * 9 + j) * 8)]} />)}</g>)}
            {col.t === "paires" && [0, 1, 2, 3, 4, 5, 6, 7].map((e) => { const parr = Math.max(1, Math.floor(col.w / 22)), q = Math.min(parr, Math.max(0, s - e * parr)), larg = g / parr; return <g key={e}><path d={`M${x + 3} ${150 + e * 38}h${g}`} stroke="#8d6738" strokeWidth="3" />{Array.from({ length: q }, (_, j) => <path key={j} transform={`translate(${x + 7 + j * larg} ${148 + e * 38})`} d={`M0 0V-14h8q3 7 ${Math.min(larg - 12, 20)} 9v5z`} fill={teintes[Math.floor(hasard(300 + e * 5 + j) * 5)]} />)}</g>; })}
            {col.t === "libre" && <>{g > 90 && <rect x={x + 14} y={tab + 18} width={g - 22} height="130" fill="#dcebf4" stroke="#8fa0ab" />}{[0, 1, 2].map((e) => <g key={e}><rect x={x + 6} y={288 + e * 44} width={g - 6} height="40" fill="#e0bd8a" stroke="#8d6738" /><circle cx={x + 3 + g / 2} cy={308 + e * 44} r="3.5" fill="#0f1b2d" /></g>)}</>}</g>; })}
        <path className="cote" d={`M${x0} 446H${x0 + l * k}`} /><text x={x0 + l * k + (l > 260 ? -2 : 10)} y={l > 260 ? 40 : 451} className={l > 260 ? "f" : ""}>{fr(l / 100, 2)} m</text>
      </>}>
      <Curseur nom="Largeur du mur" valeur={l} min={100} max={400} pas={10} affiche={`${fr(l / 100, 2)} m`} changer={setL} /><Curseur nom="Robes et manteaux" valeur={r} min={0} max={40} affiche={`${r}`} changer={setR} /><Curseur nom="Chemises et vestes" valeur={c} min={0} max={100} pas={2} affiche={`${c}`} changer={setC} /><Curseur nom="Pulls et t-shirts" valeur={p} min={0} max={80} pas={2} affiche={`${p}`} changer={setP} /><Curseur nom="Paires de chaussures" valeur={s} min={0} max={48} affiche={`${s}`} changer={setS} />
    </Banc>
  );
}
