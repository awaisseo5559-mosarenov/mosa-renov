"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix } from "@/components/Reglages";
import { hasard } from "@/components/outils/hasard";

const murs = [{ id: "pierre", nom: "Pierre ou meulière" }, { id: "brique", nom: "Brique ancienne" }, { id: "parpaing", nom: "Parpaing ou brique creuse" }] as const;
const finitions = [{ id: "gratte", nom: "Gratté" }, { id: "taloche", nom: "Taloché" }, { id: "ecrase", nom: "Écrasé" }, { id: "lisse", nom: "Lissé" }] as const;

export default function CoucheEnduit() {
  const [m, setM] = useState<(typeof murs)[number]["id"]>("pierre"), [f, setF] = useState<(typeof finitions)[number]["id"]>("gratte");
  const chaux = m !== "parpaing";
  const couches = chaux ? [["Gobetis", 5, "#cfc6b4"], ["Corps d’enduit", 15, "#ddd4c2"], ["Finition", 5, "#ece5d6"]] as const : [["Monocouche", 15, "#e9e2d3"]] as const;
  const total = couches.reduce((a, c) => a + c[1], 0);
  const titre = chaux ? "Trois couches de chaux" : "Un monocouche";
  const texte = (chaux ? `Sur ${m === "pierre" ? "la pierre et la meulière" : "la brique ancienne"}, la chaux laisse ressortir l’humidité. Le ciment l’enfermerait dans le mur. Une couche par semaine, en gros.` : "Une passe épaisse, teintée dans la masse, sur un mur récent. Pas de peinture à prévoir.")
    + { gratte: " Le gratté cache les petits défauts et vieillit bien.", taloche: " Le taloché est fin et élégant, mais il montre les reprises.", ecrase: " L’écrasé garde un relief doux, typique des années 1970.", lisse: " Le lissé est très moderne, et se salit plus vite sous les fenêtres." }[f];
  const k = 7;
  return (
    <Banc dit={`Coupe d’un mur en ${murs.find((x) => x.id === m)!.nom.toLowerCase()} avec ${couches.length} couche${couches.length > 1 ? "s" : ""}, finition ${f}.`} titre={titre} texte={texte} message={`Enduit de façade sur ${murs.find((x) => x.id === m)!.nom.toLowerCase()}, finition ${finitions.find((x) => x.id === f)!.nom.toLowerCase()}.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#eef1f2" />
        <g>{m === "parpaing" ? [0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x="40" y={40 + i * 64} width="120" height="60" fill="#a7a59f" /><rect x="60" y={52 + i * 64} width="30" height="36" fill="#8c8a84" /><rect x="110" y={52 + i * 64} width="30" height="36" fill="#8c8a84" /></g>)
          : m === "brique" ? Array.from({ length: 16 }, (_, i) => <rect key={i} x={40 + (i % 2) * 14} y={40 + i * 24} width="106" height="20" fill={["#a9553a", "#b8613f", "#9c4b33"][i % 3]} />)
          : [[40, 40, 120, 70], [40, 114, 80, 80], [124, 114, 36, 80], [40, 198, 120, 60], [40, 262, 70, 78], [114, 262, 46, 78], [40, 344, 120, 76]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx="10" fill={m === "pierre" ? ["#c9b48a", "#b59c6f", "#a88f63"][i % 3] : "#999"} />)}</g>
        {couches.map(([, e, c], i) => <rect key={`${m}${i}`} x={160 + couches.slice(0, i).reduce((a, q) => a + q[1], 0) * k} y="40" width={e * k} height="380" fill={c} stroke="#00000014" style={{ animation: `tombe-couche 0.5s ${i * 0.18}s both` }} />)}
        {couches.map(([nom, e], i) => <g key={i} transform={`translate(${160 + total * k + 30} ${66 + i * 50})`}><rect width="16" height="16" y="-12" fill={couches[i][2]} stroke="#00000030" /><text x="26">{nom}</text><text className="g" x="26" y="22">{e === 5 ? "environ 5 mm" : "environ 15 mm"}</text></g>)}
        <g transform="translate(400 250)"><rect width="250" height="170" fill={chaux ? "#ece5d6" : "#e9e2d3"} />
          {f === "gratte" && Array.from({ length: 260 }, (_, i) => <circle key={i} cx={hasard(i) * 250} cy={hasard(i + 400) * 170} r={0.8 + hasard(i + 900) * 1.6} fill={i % 3 ? "#cfc5b2" : "#fffaf0"} />)}
          {f === "taloche" && Array.from({ length: 70 }, (_, i) => <path key={i} d={`M${hasard(i) * 240} ${hasard(i + 300) * 160}a12 9 0 1 1 18 6`} fill="none" stroke="#cdc2ae" strokeWidth="1.4" />)}
          {f === "ecrase" && Array.from({ length: 46 }, (_, i) => <ellipse key={i} cx={hasard(i) * 250} cy={hasard(i + 300) * 170} rx={9 + hasard(i + 50) * 12} ry={5 + hasard(i + 90) * 6} fill="#f6f0e3" stroke="#d3c9b6" strokeWidth="1.2" />)}
          {f === "lisse" && <rect width="250" height="170" fill="url(#reflet)" />}<defs><linearGradient id="reflet" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.06" /></linearGradient></defs>
          <rect width="250" height="170" fill="none" stroke="#1c3f94" strokeWidth="2" /></g>
        <text className="g" x="400" y="238">La finition, de près</text>
        <text className="c g" x={160 + (total * k) / 2} y="446">{chaux ? "2,5 cm" : "1,5 cm"}</text>
      </>}>
      <Choix legende="Le mur" options={murs} valeur={m} choisir={setM} />
      <Choix legende="La finition" options={finitions} valeur={f} choisir={setF} />
    </Banc>
  );
}
