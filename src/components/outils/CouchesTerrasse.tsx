"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix } from "@/components/Reglages";
import { hasard } from "@/components/outils/hasard";

const usages = [{ id: "inaccessible", nom: "On n’y va jamais" }, { id: "accessible", nom: "Terrasse où l’on vit" }, { id: "jardin", nom: "Toit-jardin" }] as const;
const membranes = [{ id: "bitume", nom: "Bitume" }, { id: "epdm", nom: "Membrane EPDM" }, { id: "resine", nom: "Résine liquide" }] as const;
type C = [string, number, string];

export default function CouchesTerrasse() {
  const [u, setU] = useState<(typeof usages)[number]["id"]>("accessible"), [m, setM] = useState<(typeof membranes)[number]["id"]>("bitume");
  const etanch: C[] = m === "bitume" ? [["Bitume, 2 couches", 12, "#1f2326"]] : m === "epdm" ? [["Membrane EPDM", 8, "#3a3f44"]] : [["Résine armée", 6, "#4d5f74"]];
  const prot: C[] = u === "inaccessible" ? [["Gravillons", 26, "#b9b2a5"]] : u === "accessible" ? [["Plots et dalles", 46, "#e7eef1"]] : [["Drainage", 16, "#6c757d"], ["Terre", 46, "#7b5a3c"]];
  const couches: C[] = [["Dalle béton", 46, "#a9aaa6"], ["Pare-vapeur", 5, "#6d8fb0"], ["Isolant", 52, "#e5dcb5"], ...etanch, ...prot];
  const tot = couches.reduce((a, c) => a + c[1], 0), sol = 420;
  const pos = couches.map((_, i) => sol - couches.slice(0, i + 1).reduce((a, c) => a + c[1], 0));
  const haut = pos[pos.length - 1], releve = haut - 45;
  const ty = pos.map((p, i) => p + couches[i][1] / 2 + 6).reduce<number[]>((t, y, i) => [...t, i ? Math.min(y, t[i - 1] - 24) : Math.min(y, sol - 2)], []);
  const mauvais = m === "resine" && u === "jardin";
  const titre = mauvais ? "Pas de résine sous la terre" : { inaccessible: "Une étanchéité protégée", accessible: "Des dalles sur plots", jardin: "Un toit qui porte un jardin" }[u];
  const texte = mauvais ? "Les racines la traversent. Sous un jardin, on pose un bitume ou une membrane qui résistent aux racines." : (u === "inaccessible" ? "Les gravillons protègent la membrane du soleil et la lestent contre le vent." : u === "accessible" ? "Les plots posent les dalles sans toucher la membrane, rattrapent la pente et laissent l’eau couler dessous." : "Une couche drainante sous la terre, et une membrane qui résiste aux racines. Le toit doit porter le poids de la terre mouillée.") + ` Les relevés remontent d’une quinzaine de centimètres au-dessus de la protection.${m === "resine" && u !== "jardin" ? " La résine épouse tous les angles : idéale autour des seuils et des évacuations." : ""}`;
  return (
    <Banc dit={`Coupe d’un toit-terrasse : ${couches.map((c) => c[0].toLowerCase()).join(", ")}.`} titre={titre} texte={texte} message={`Étanchéité de toit-terrasse : ${usages.find((x) => x.id === u)!.nom.toLowerCase()}, ${membranes.find((x) => x.id === m)!.nom.toLowerCase()} envisagé.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#e7eef1" />
        <rect x="40" y="40" width="60" height={sol - 40} fill="#d9d4ca" /><rect x="40" y={sol} width="440" height="30" fill="#a9aaa6" />
        {couches.map(([, e, c], i) => <rect key={`${u}${m}${i}`} x="100" y={pos[i]} width="380" height={e} fill={c} style={{ animation: `tombe-couche 0.45s ${i * 0.12}s both` }} />)}
        <path d={`M100 ${pos[couches.length - prot.length - 1] + 2}V${releve}h10`} fill="none" stroke={etanch[0][2]} strokeWidth="8" className="va" />
        <path className="cote" d={`M84 ${haut}V${releve}`} /><text className="f" x="80" y={(haut + releve) / 2 + 6}>15 cm</text>
        {u === "inaccessible" && Array.from({ length: 70 }, (_, i) => <circle key={`${m}${i}`} cx={104 + hasard(i) * 372} cy={haut + 4 + hasard(i + 99) * 20} r={3 + hasard(i + 7) * 3} fill={i % 2 ? "#a39b8c" : "#cdc6b8"} style={{ animation: `paraitre 0.4s ${0.6 + (i % 7) * 0.03}s both` }} />)}
        {u === "accessible" && <>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={126 + i * 74} y={haut + 14} width="22" height="32" fill="#5b6670" />)}{[0, 1, 2, 3, 4].map((i) => <rect key={`d${i}`} x={102 + i * 76} y={haut} width="72" height="14" fill="#cfc6b6" stroke="#a89f8f" />)}</>}
        {u === "jardin" && [0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${130 + i * 62} ${haut})`}><path d="M0 0V-34" stroke="#3f6f3a" strokeWidth="3" /><ellipse cx="-8" cy="-26" rx="10" ry="5" fill="#5f8f45" transform="rotate(-30 -8 -26)" /><ellipse cx="8" cy="-34" rx="10" ry="5" fill="#6f9f4f" transform="rotate(30 8 -34)" /></g>)}
        {couches.map(([nom], i) => <g key={`t${i}`}><path d={`M482 ${pos[i] + couches[i][1] / 2}L496 ${ty[i] - 6}`} className="fine" /><text x="500" y={ty[i]}>{nom}</text></g>)}
        <text className="g" x="110" y="452">Pente de 1 à 2 % vers l’évacuation, sous l’isolant</text>
        {mauvais && <path d={`M240 ${haut - 30}v${tot}`} stroke="#c2452d" strokeWidth="3" strokeDasharray="4 5" />}
      </>}>
      <Choix legende="La terrasse" options={usages} valeur={u} choisir={setU} />
      <Choix legende="L’étanchéité" options={membranes} valeur={m} choisir={setM} />
    </Banc>
  );
}
