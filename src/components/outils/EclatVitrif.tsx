"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur } from "@/components/Reglages";

const eclats = [
  { id: "mat", nom: "Mat", o: 0.1, f: 16, t: "On croit le bois nu. Il cache les petites rayures et la poussière." },
  { id: "satin", nom: "Satiné", o: 0.34, f: 7, t: "Une lumière douce. Le plus facile à nettoyer, donc le choix des familles." },
  { id: "brillant", nom: "Brillant", o: 0.78, f: 0.6, t: "La fenêtre se reflète comme dans l’eau. Chaque rayure aussi." },
] as const;
const temps = [0, 6, 12, 24, 48, 72, 168, 336] as const, noms = ["À l’instant", "6 heures", "12 heures", "1 jour", "2 jours", "3 jours", "1 semaine", "2 semaines"];
const droits = [{ n: "Chaussettes", a: 24 }, { n: "Chaussures", a: 48 }, { n: "Meubles", a: 72 }, { n: "Tapis", a: 336 }];

export default function EclatVitrif() {
  const [e, setE] = useState<(typeof eclats)[number]["id"]>("mat"), [i, setI] = useState(3);
  const v = eclats.find((x) => x.id === e)!, h = temps[i], titre = h < 24 ? "On n’entre pas" : h < 48 ? "En chaussettes" : h < 72 ? "En chaussures propres" : h < 336 ? "Les meubles reviennent" : "Tout est permis";
  const suite = h < 24 ? "Porte fermée, chat compris. La poussière est l’ennemie des premières heures." : h < 72 ? "Le film est sec, pas encore dur. Rien de lourd, rien qui roule." : h < 336 ? "Portez-les, ne les traînez pas. Pas de tapis : le film a encore besoin d’air." : "Le film a pris toute sa dureté. Le premier lavage peut se faire, avec un linge bien essoré.";
  return (
    <Banc dit={`Vitrification ${v.nom.toLowerCase()}, ${noms[i].toLowerCase()} après la dernière couche : ${titre}.`} titre={titre} texte={<>{suite} <br />{v.nom} : {v.t.charAt(0).toLowerCase() + v.t.slice(1)}</>} message={`Vitrification de parquet : finition ${v.nom.toLowerCase()} souhaitée.`}
      vue={<>
        <defs><clipPath id="solv"><path d="M0 330L150 196H530L680 330Z" /></clipPath><linearGradient id="solg" x2="0" y2="1"><stop stopColor="#b98a52" /><stop offset="1" stopColor="#d2a468" /></linearGradient></defs>
        <rect width="680" height="330" fill="#f3efe6" /><path d="M0 0L150 0V196L0 330Z" fill="#e7e1d3" /><path d="M680 0H530V196L680 330Z" fill="#ddd6c6" />
        <path d="M262 22H418V166H262Z" fill="#dcebf4" stroke="#fff" strokeWidth="9" /><path d="M340 22V166M262 92H418" stroke="#fff" strokeWidth="5" />
        <path d="M0 330L150 196H530L680 330Z" fill="url(#solg)" />
        <g clipPath="url(#solv)"><g className="va" style={{ filter: `blur(${v.f}px)`, opacity: v.o, transition: "filter 0.5s, opacity 0.5s" }}><path d="M256 196H424L446 330H234Z" fill="#f4faff" /><path d="M340 196V330M248 252H432" stroke="#c39a66" strokeWidth="8" /></g>{[-3, -2, -1, 0, 1, 2, 3, 4].map((j) => <path key={j} d={`M${316 + j * 47.5} 196L${292 + j * 85} 330`} stroke="#8c6434" strokeWidth="1.3" opacity="0.65" />)}</g>
        <path d="M0 330L150 196H530L680 330" fill="none" stroke="#fff" strokeWidth="5" />
        {h >= 72 && <g style={{ animation: "paraitre 0.5s both" }}><path d="M62 290V236Q62 222 78 222H150Q166 222 166 236V290Z" fill="#7f968b" /><path d="M50 296V258H76V276H152V258H178V296Z" fill="#6a8177" /></g>}
        {h >= 336 && <ellipse cx="356" cy="292" rx="120" ry="24" fill="#b9573b" style={{ animation: "paraitre 0.5s both" }} />}
        {h >= 24 && h < 72 && <g fill="#1c3f94" style={{ animation: "paraitre 0.5s both" }}>{[0, 1, 2, 3].map((j) => <ellipse key={j} cx={300 + j * 34} cy={308 - j * 24 - (j % 2) * 6} rx={10 - j} ry={4.5 - j * 0.4} opacity="0.75" />)}</g>}
        <rect y="330" width="680" height="130" fill="#fff" />
        <path d="M86 372H594" stroke="#d5dce0" strokeWidth="5" /><path className="va" d={`M86 372H${Math.min(594, h < 24 ? 86 + h * 0.8 : h < 48 ? 150 : h < 72 ? 290 : h < 336 ? 450 : 594)}`} stroke="#3f8f6b" strokeWidth="5" />
        {droits.map((d, j) => <g key={d.n}><circle className="va" cx={86 + j * 169} cy="372" r="17" fill={h >= d.a ? "#3f8f6b" : "#e4e9ec"} />{h >= d.a && <path d={`M${79 + j * 169} 372l5 6 10 -12`} fill="none" stroke="#fff" strokeWidth="3" />}<text className="c" x={86 + j * 169} y="416" style={{ fontSize: 15 }}>{d.n}</text><text className="c g" x={86 + j * 169} y="438" style={{ fontSize: 14 }}>{["1 jour", "2 jours", "3 jours", "2 semaines"][j]}</text></g>)}
      </>}>
      <Choix legende="La finition" options={eclats} valeur={e} choisir={setE} /><Curseur nom="Après la dernière couche" valeur={i} min={0} max={7} affiche={noms[i]} changer={setI} />
    </Banc>
  );
}
