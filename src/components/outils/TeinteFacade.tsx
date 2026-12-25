"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur } from "@/components/Reglages";

const supports = [{ id: "ciment", nom: "Enduit ciment" }, { id: "chaux", nom: "Chaux ou pierre" }, { id: "beton", nom: "Béton" }, { id: "bois", nom: "Bardage bois" }] as const;
const teintes = [{ id: "pierre", nom: "Ton pierre", c: "#dccbac" }, { id: "blanc", nom: "Blanc cassé", c: "#efebe1" }, { id: "gris", nom: "Gris clair", c: "#c9ccc9" }, { id: "ocre", nom: "Ocre", c: "#d9a663" }, { id: "fonce", nom: "Gris anthracite", c: "#59616a" }] as const;

export default function TeinteFacade() {
  const [s, setS] = useState<(typeof supports)[number]["id"]>("ciment"), [t, setT] = useState<(typeof teintes)[number]["id"]>("pierre"), [temp, setTemp] = useState(18);
  const c = teintes.find((x) => x.id === t)!.c, froid = temp < 5, chaud = temp > 30;
  const peinture = s === "chaux" ? "Une peinture minérale" : s === "bois" ? "Une microporeuse" : s === "beton" ? "Une acrylique ou une siloxane" : temp < 10 ? "Une pliolite" : "Une siloxane";
  const titre = froid ? "Trop froid pour peindre" : chaud ? "Trop chaud pour peindre" : peinture;
  const texte = froid ? "Sous cinq degrés, la peinture ne sèche pas et ne s’accroche pas. On attend le printemps, ou une semaine plus douce." : chaud ? "Le mur brûlant boit la peinture trop vite : elle farine et se fissure. On peint tôt le matin, à l’ombre de la façade."
    : (s === "chaux" ? "Elle fait corps avec la pierre et la chaux, et laisse sortir l’humidité. Une peinture étanche cloquerait au premier hiver." : s === "bois" ? "Elle suit le bois qui gonfle et rétrécit. À refaire tous les huit à dix ans." : s === "beton" ? "Classe I3 si le béton a des microfissures : le film épais les ponte." : temp < 10 ? "Elle s’applique par temps frais et humide, pratique en automne." : "Elle repousse la pluie et laisse respirer le mur. Elle se salit moins vite.")
      + (t === "fonce" ? " Attention, une teinte aussi foncée chauffe au soleil et fait travailler le mur." : t === "ocre" ? " Vérifiez que l’ocre figure dans la palette du plan local d’urbanisme." : "");
  const k = Math.max(0, Math.min(1, (temp + 5) / 40));
  return (
    <Banc dit={`Façade peinte en ${teintes.find((x) => x.id === t)!.nom.toLowerCase()}, ${temp} degrés.`} titre={titre} texte={texte} message={`Peinture de façade sur ${supports.find((x) => x.id === s)!.nom.toLowerCase()}, teinte ${teintes.find((x) => x.id === t)!.nom.toLowerCase()}.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill={froid ? "#dbe5ec" : chaud ? "#f6ead2" : "#e7eef1"} className="va" /><rect x="0" y="404" width="680" height="56" fill="#a9bf8f" />
        <path d="M90 170L250 66L410 170Z" fill="#7f8a93" /><rect x="110" y="170" width="280" height="234" fill="#b3ab9b" />
        <rect x="110" y="170" width={froid || chaud ? 120 : 210} height="234" fill={c} className="va" />
        {s === "bois" && Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${120 + i * 21} 170V404`} stroke="#00000022" strokeWidth="2" />)}
        {s === "chaux" && Array.from({ length: 9 }, (_, i) => <path key={i} d={`M110 ${196 + i * 24}H390`} stroke="#00000018" strokeWidth="1.5" />)}
        {[[140, 210], [290, 210], [140, 300]].map(([x, y], i) => <rect key={i} x={x} y={y} width="62" height="58" fill="#86a9be" stroke="#f5f2ea" strokeWidth="5" />)}<rect x="290" y="300" width="56" height="104" fill="#1c3f94" />
        <g className="va" transform={`translate(${froid || chaud ? 230 : 320} 0)`}><rect x="-6" y="226" width="12" height="70" rx="6" fill={c} stroke="#5b6670" strokeWidth="2" /><path d="M0 296V440" stroke="#5b6670" strokeWidth="4" /><path d="M6 262h20v12" fill="none" stroke="#5b6670" strokeWidth="3" /></g>
        <g transform="translate(520 80)"><rect x="-12" y="0" width="24" height="230" rx="12" fill="#fff" stroke="#1c3f94" strokeWidth="2.5" /><rect x="-5" y={220 - k * 200} width="10" height={k * 200 + 4} rx="5" fill={froid ? "#6db2d8" : chaud ? "#c2452d" : "#3f8f6b"} className="va" /><circle cy="238" r="20" fill={froid ? "#6db2d8" : chaud ? "#c2452d" : "#3f8f6b"} className="va" />
          {[5, 30].map((d) => <g key={d} transform={`translate(0 ${220 - ((d + 5) / 40) * 200})`}><path d="M14 0H34" className="cote" /><text x="40" y="6">{d} °C</text></g>)}<text className="c t" x="0" y="320">{temp} °C</text></g>
        {chaud && <g transform="translate(600 60)"><circle r="20" fill="#f2b43c" />{Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 -30V-40" stroke="#f2b43c" strokeWidth="4" strokeLinecap="round" transform={`rotate(${i * 45})`} />)}</g>}
        {froid && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={30 + ((i * 47) % 430)} cy="10" r="3" fill="#fff" style={{ animation: `neige ${3 + (i % 4)}s -${i * 0.4}s linear infinite` }} />)}
      </>}>
      <Choix legende="Le mur" options={supports} valeur={s} choisir={setS} />
      <Choix legende="La teinte" options={teintes} valeur={t} choisir={setT} />
      <Curseur nom="Le jour des travaux" valeur={temp} min={-4} max={36} affiche={`${temp} °C`} changer={setTemp} />
    </Banc>
  );
}
