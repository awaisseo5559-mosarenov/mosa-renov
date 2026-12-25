"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases, fr } from "@/components/Reglages";

const gestes = [{ id: "toit", nom: "Isoler le toit", p: 28, g: 0.8 }, { id: "murs", nom: "Isoler les murs", p: 23, g: 0.7 }, { id: "fen", nom: "Changer les fenêtres", p: 12, g: 0.5 }, { id: "air", nom: "Boucher et ventiler", p: 22, g: 0.55 }, { id: "sol", nom: "Isoler le plancher bas", p: 8, g: 0.6 }] as const;
type Id = (typeof gestes)[number]["id"];
const ponts = 7;

export default function PertesMaison() {
  const [v, setV] = useState<Id[]>([]);
  const a = (id: Id) => v.includes(id), perte = (id: Id) => { const x = gestes.find((z) => z.id === id)!; return x.p * (a(id) ? 1 - x.g : 1); };
  const total = gestes.reduce((s, x) => s + perte(x.id), ponts), kw = (total / 100) * 18;
  const teinte = (id: Id) => (a(id) ? "#3d78b8" : { toit: "#e0492f", murs: "#ee8a3a", fen: "#f7d25a", air: "#f7d25a", sol: "#d9663c" }[id]);
  const manque = gestes.filter((x) => !a(x.id)).sort((x, y) => y.p - x.p)[0];
  const [titre, texte] = v.length === 0 ? ["Tout part, surtout par le haut", "Cette maison chauffe le ciel. Commencez par le toit : c’est la plus grosse perte, et souvent le chantier le plus simple."]
    : a("fen") && !a("air") ? ["Attention à l’humidité", "Des fenêtres neuves ferment les fuites, et l’air ne se renouvelle plus. Ajoutez la ventilation en même temps."]
    : v.length === 5 ? ["Maintenant, le chauffage", `Un appareil de ${fr(kw)} kW suffirait là où il en fallait 18. Il coûte moins cher, il dure plus longtemps, et il se tait.`]
    : [`${Math.round(100 - total)} % de pertes en moins`, `L’étape suivante : ${manque.nom.toLowerCase()}. Elle représente encore ${manque.p} % des pertes de départ.`];
  const fleche = (id: Id, x: number, y: number, dx: number, dy: number, nx: number, ny: number) => { const q = perte(id); return <g key={id}><path className="va" d={`M${x} ${y}l${dx} ${dy}`} stroke={teinte(id)} strokeWidth={2 + q * 0.85} style={{ transition: "stroke-width 0.5s, stroke 0.5s" }} /><g transform={`translate(${x + dx} ${y + dy}) rotate(${Math.round((Math.atan2(dy, dx) * 180) / Math.PI)})`}><path className="va" d="M0 -1L1 0L0 1Z" fill={teinte(id)} style={{ transform: `scale(${8 + q * 0.95})` }} /></g><text className="c" x={nx} y={ny} style={{ fontSize: 18, fontWeight: 700, fill: "#fff" }}>{Math.round(q)} %</text></g>; };
  const st = { transition: "fill 0.6s" };
  return (
    <Banc dit={`Maison : ${fr(total)} pour cent des pertes d’origine.`} titre={titre} texte={texte} message={`Rénovation énergétique, travaux envisagés : ${v.length ? gestes.filter((x) => a(x.id)).map((x) => x.nom.toLowerCase()).join(", ") : "à définir"}.`}
      vue={<>
        <rect x="24" y="24" width="632" height="366" fill="#16243f" /><rect x="24" y="364" width="632" height="72" fill="#2b2a3a" />
        <path d="M168 186L340 82L512 186Z" fill={teinte("toit")} style={st} /><rect x="420" y="88" width="26" height="58" fill={teinte("toit")} style={st} /><rect x="192" y="186" width="296" height="178" fill={teinte("murs")} style={st} /><rect x="180" y="364" width="320" height="14" fill={teinte("sol")} style={st} />
        {[218, 396].map((x) => <g key={x}><rect x={x} y="218" width="66" height="62" fill={teinte("fen")} stroke={a("fen") ? "#9cc3e6" : "#fff3c4"} strokeWidth="4" style={st} /><path d={`M${x + 33} 218v62`} stroke={a("fen") ? "#9cc3e6" : "#fff3c4"} strokeWidth="3" /></g>)}
        <rect x="312" y="270" width="56" height="94" fill={teinte("air")} style={st} /><path d="M316 364V274H364V364" fill="none" stroke={a("air") ? "#9cc3e6" : "#fff3c4"} strokeWidth="3" />
        {fleche("toit", 340, 84, 0, -18, 400, 54)}{fleche("murs", 488, 316, 50, 0, 600, 322)}{fleche("fen", 466, 246, 72, -32, 596, 212)}{fleche("air", 192, 300, -62, 20, 78, 326)}{fleche("sol", 340, 380, 0, 14, 404, 408)}
        <g fill="#fff"><text className="b" x="430" y="54" style={{ fontSize: 14 }}>Toit</text><text className="b c" x="600" y="346" style={{ fontSize: 14 }}>Murs</text><text className="b c" x="596" y="236" style={{ fontSize: 14 }}>Fenêtres</text><text className="b c" x="78" y="350" style={{ fontSize: 14 }}>Fuites d’air</text><text className="b" x="434" y="408" style={{ fontSize: 14 }}>Sol</text></g>
        <g transform="translate(44 44)"><text className="b" y="12" style={{ fontSize: 14 }}>À chauffer</text><text className="b t" y="48">{fr(kw)} kW</text><rect y="62" width="130" height="8" fill="#3b4a68" /><rect className="va" y="62" width={130 * (total / 100)} height="8" fill={total > 70 ? "#e0492f" : total > 48 ? "#ee8a3a" : "#59b08a"} /></g>
      </>}>
      <Cases legende="On fait quoi ?" options={gestes} valeurs={v} changer={setV} />
    </Banc>
  );
}
