"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const prises = [{ id: "2.3", nom: "Prise classique" }, { id: "3.2", nom: "Prise renforcée" }, { id: "7.4", nom: "Borne 7,4 kW" }, { id: "11", nom: "Borne 11 kW" }] as const;

/** La nuit de 22 h à 6 h : les heures de charge se remplissent une à une. */
export default function NuitDeCharge() {
  const [km, setKm] = useState(45), [k, setK] = useState<(typeof prises)[number]["id"]>("7.4");
  const kwh = km * 0.18 * 1.1, h = kwh / +k, x = (t: number) => 44 + (t / 12) * 592, hm = `${Math.floor(h)} h ${String(Math.round((h % 1) * 60)).padStart(2, "0")}`.replace(/ 60$/, " 59"), part = Math.min(1, km / 250);
  const [titre, texte] = h <= 8 ? [`Chargée en ${hm}`, +k > 3.5 && h < 2 ? `Vous avez de la marge : une prise renforcée ferait le même travail en ${fr(kwh / 3.2, 1)} h, pendant les heures creuses.` : "Tout tient dans la nuit. Vous partez chaque matin avec ce qu’il faut."] : [`Il faut ${hm}`, +k < 3 ? "Trop long, et une prise ordinaire n’est pas faite pour chauffer ainsi chaque nuit. Passez à la prise renforcée." : "La nuit ne suffit pas pour un tel trajet quotidien. Montez en puissance, ou chargez un soir sur deux si vos trajets varient."];
  return (
    <Banc dit={`${km} km par jour, ${k} kW : ${hm} de charge.`} titre={titre} texte={texte} message={`Borne de recharge : ${km} km par jour, ${prises.find((p) => p.id === k)!.nom.toLowerCase()}, environ ${hm} de charge.`}
      vue={<>
        <rect width="680" height="460" fill="#13233c" /><circle cx="590" cy="70" r="26" fill="#f3e6c8" /><circle cx="578" cy="62" r="24" fill="#13233c" />{[[80, 60], [160, 100], [250, 46], [340, 90], [430, 54], [500, 120], [640, 150]].map(([a, b]) => <circle key={a} cx={a} cy={b} r="1.8" fill="#fff" opacity="0.7" />)}
        <path d="M44 300V196L140 130L236 196V300Z" fill="#22385a" stroke="#5b7bb0" strokeWidth="2" /><rect x="76" y="218" width="40" height="36" fill="#ffd98a" /><rect x="186" y="214" width="18" height="34" rx="4" fill="#c9924e" />
        <path d="M204 236C250 290 300 290 330 262" fill="none" stroke="#c9924e" strokeWidth="4" /><path className="ligne" d="M204 236C250 290 300 290 330 262" pathLength="60" style={{ stroke: "#fff", strokeWidth: 2, strokeDasharray: "3 7", animation: "fuir 1s linear infinite" }} />
        <path d="M322 288V258Q324 246 340 242L384 234L414 206Q420 200 432 200H506Q518 200 526 208L552 236L588 244Q602 248 602 262V288Z" fill="#dfe8f2" stroke="#5b7bb0" strokeWidth="2" /><path d="M398 234L424 212H462V234ZM472 212H506L528 234H472Z" fill="#22385a" /><circle cx="384" cy="290" r="24" fill="#0f1b2d" stroke="#8fa7cc" strokeWidth="5" /><circle cx="546" cy="290" r="24" fill="#0f1b2d" stroke="#8fa7cc" strokeWidth="5" />
        <rect x="412" y="246" width="108" height="26" rx="4" fill="#13233c" /><rect className="va" x="415" y="249" width={Math.max(8, part * 102)} height="20" rx="2" fill="#8fc7a4" />
        <path d="M0 316H680" stroke="#5b7bb0" strokeWidth="2" />
        <rect x={x(2)} y="350" width={x(10) - x(2)} height="46" fill="#28456f" /><text className="c b" x={x(6)} y="342" style={{ fontSize: 15 }}>Heures creuses habituelles</text>
        <rect className="va" x={x(2)} y="350" width={Math.min(10, h) / 12 * 592} height="46" fill={h <= 8 ? "#8fc7a4" : "#d98a5a"} opacity="0.92" />
        {[0, 2, 4, 6, 8, 10, 12].map((t) => <g key={t}><path d={`M${x(t)} 396V406`} stroke="#8fa7cc" strokeWidth="2" /><text className="c b" x={x(t)} y="428">{(20 + t) % 24} h</text></g>)}
      </>}>
      <Curseur nom="Vos trajets par jour" valeur={km} min={10} max={250} pas={5} affiche={`${km} km`} changer={setKm} />
      <Choix legende="Vous branchez sur" options={prises} valeur={k} choisir={setK} />
    </Banc>
  );
}
