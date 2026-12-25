"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix } from "@/components/Reglages";

const bruits = [{ id: "voix", nom: "Des voix", o: 34, n: "voix" }, { id: "basse", nom: "De la musique", o: 92, n: "basses" }, { id: "pas", nom: "Des pas au-dessus", o: 60, n: "pas" }, { id: "rue", nom: "La rue", o: 46, n: "voitures" }] as const;
type B = (typeof bruits)[number]["id"];
const solutions: { id: string; nom: string; r: Record<B, number>; t: Record<B, string> }[] = [
  { id: "rien", nom: "Rien", r: { voix: 1, basse: 1, pas: 1, rue: 1 }, t: { voix: "On suit la conversation. Un mur fin ou un trou quelque part.", basse: "Les basses font vibrer le mur lui-même.", pas: "Le plancher fait tambour, et tout votre plafond l’entend.", rue: "Le bruit passe par la fenêtre, pas par le mur." } },
  { id: "trous", nom: "Boucher les trous", r: { voix: 0.62, basse: 0.95, pas: 1, rue: 0.6 }, t: { voix: "Prises dos à dos, gaines, porte d’entrée. Une journée, et souvent la moitié de la gêne s’en va.", basse: "Les basses se moquent des petits trous.", pas: "Les pas passent par la structure, pas par les fentes.", rue: "Des joints neufs sur la fenêtre et une entrée d’air acoustique. Un bon début." } },
  { id: "mousse", nom: "Mousse à picots", r: { voix: 0.93, basse: 0.99, pas: 1, rue: 0.98 }, t: { voix: "Elle réduit l’écho dans votre pièce. Le voisin, lui, parle toujours.", basse: "Aucun effet. Elle est trop légère.", pas: "Aucun effet.", rue: "Aucun effet, et elle prend la poussière." } },
  { id: "cloison", nom: "Contre-cloison détachée", r: { voix: 0.14, basse: 0.45, pas: 0.85, rue: 0.8 }, t: { voix: "Rails sur bande souple, laine, deux plaques. Il ne reste qu’un murmure.", basse: "Mieux, sans tout arrêter. Plus c’est lourd et épais, plus cela marche.", pas: "Le bruit vient d’en haut : on a traité la mauvaise paroi.", rue: "Inutile tant que la fenêtre laisse passer." } },
  { id: "plafond", nom: "Plafond suspendu souple", r: { voix: 0.7, basse: 0.6, pas: 0.38, rue: 0.95 }, t: { voix: "Utile si la voix vient d’en haut. Sinon, c’est le mur qu’il faut traiter.", basse: "Une partie seulement : les murs vibrent aussi.", pas: "Les pas deviennent lointains. Pour les faire disparaître, il faut agir sur le sol du voisin.", rue: "Ce n’est pas par là que la rue entre." } },
  { id: "fenetre", nom: "Vitrage acoustique", r: { voix: 1, basse: 0.97, pas: 1, rue: 0.2 }, t: { voix: "Rien à voir avec le voisin de palier.", basse: "Utile seulement si la musique vient de dehors.", pas: "Aucun effet.", rue: "Deux verres d’épaisseurs différentes et un cadre bien posé. La rue s’éloigne de cent mètres." } },
];
const onde = (o: number, a: number, x0: number, x1: number) => { let d = ""; for (let x = x0; x <= x1; x += 2) d += `${d ? "L" : "M"}${x} ${(215 + Math.sin(((x - x0) / o) * 6.283) * a).toFixed(1)}`; return d; };

export default function BruitSolution() {
  const [b, setB] = useState<B>("voix"), [s, setS] = useState("rien"), q = bruits.find((x) => x.id === b)!, z = solutions.find((x) => x.id === s)!, r = z.r[b], bon = r < 0.3, moyen = r < 0.7;
  return (
    <Banc dit={`${q.nom}, ${z.nom} : il reste ${Math.round(r * 100)} pour cent de la gêne.`} titre={s === "rien" ? "Vous entendez tout" : bon ? "Presque plus rien" : moyen ? "Nettement mieux" : "Pas la bonne solution"} texte={z.t[b]} message={`Isolation phonique : ${q.nom.toLowerCase()}. Solution regardée : ${z.nom.toLowerCase()}.`}
      vue={b === "pas" ? <>
        <rect width="680" height="200" fill="#f2e7da" /><rect y="226" width="680" height="234" fill={moyen ? "#e4ebe6" : "#eef1f2"} style={{ transition: "fill 0.5s" }} /><rect y="200" width="680" height="26" fill="#a9b0b1" /><rect y="192" width="680" height="9" fill="#b98f5a" />
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${150 + i * 62} ${182 - (i % 2) * 8})`} style={{ animation: `monte-chaud 1.1s ${i * 0.28}s infinite` }}><path d="M0 8h34q4 0 4 -6q-14 -2 -20 -12h-14q-4 8 -4 18z" fill="#1c3f94" /></g>)}
        {s === "plafond" && <g style={{ animation: "paraitre 0.5s both" }}><rect y="226" width="680" height="32" fill="#f2d98f" />{[80, 210, 340, 470, 600].map((x) => <path key={x} d={`M${x} 226l5 7l-10 7l10 7l-5 11`} fill="none" stroke="#c2452d" strokeWidth="3" />)}<rect y="258" width="680" height="8" fill="#fff" stroke="#9aa6ac" /><rect y="267" width="680" height="8" fill="#fff" stroke="#9aa6ac" /></g>}
        {s === "mousse" && <path d={`M0 226${Array.from({ length: 27 }, (_, i) => `L${i * 25 + 12} 244L${i * 25 + 25} 226`).join("")}Z`} fill="#4c5a66" style={{ animation: "paraitre 0.5s both" }} />}
        {s === "trous" && [120, 360, 560].map((x) => <circle key={x} cx={x} cy="213" r="12" fill="#3f8f6b" stroke="#fff" strokeWidth="3" style={{ animation: "paraitre 0.5s both" }} />)}
        {s === "cloison" && <g style={{ animation: "paraitre 0.5s both" }}><rect x="632" y="226" width="34" height="234" fill="#f2d98f" /><rect x="620" y="226" width="11" height="234" fill="#fff" stroke="#9aa6ac" /></g>}
        {s === "fenetre" && <g style={{ animation: "paraitre 0.5s both" }}><rect x="540" y="270" width="96" height="110" fill="#cfe3ee" stroke="#1c3f94" strokeWidth="4" /><path d="M588 270V380" stroke="#1c3f94" strokeWidth="3" /></g>}
        <g transform={`translate(0 ${s === "plafond" ? 58 : 34})`}>{[0, 1, 2].map((i) => <path key={`${s}${i}`} d={`M${250 - i * 26 * r} ${206 + i * 26}q90 ${34 * r + 6} ${180 + i * 52 * r} 0`} fill="none" stroke={moyen ? "#c9924e" : "#c2452d"} strokeWidth={1.5 + 6 * r} strokeLinecap="round" opacity={1 - i * 0.22} style={{ animation: `paraitre 0.5s ${i * 0.12}s both` }} />)}</g>
        <g transform="translate(340 408)"><circle r="34" fill="#fff" stroke="#1c3f94" strokeWidth="3" /><path d={`M-12 -7v5M12 -7v5M-10 ${moyen ? 13 : 16}${moyen ? "h20" : "q10 -10 20 0"}`} fill="none" stroke="#1c3f94" strokeWidth="3.5" strokeLinecap="round" /></g>
        <text x="24" y="36">Chez eux</text><text x="24" y="436">Chez vous</text>
      </> : <>
        <rect width="330" height="400" fill="#f2e7da" /><rect x="330" width="350" height="400" fill={bon ? "#dfeae4" : "#eef1f2"} style={{ transition: "fill 0.5s" }} /><rect y="400" width="680" height="60" fill="#b98f5a" />
        <rect x="318" width="26" height="400" fill="#a9b0b1" />
        {s === "cloison" && <g style={{ animation: "paraitre 0.5s both" }}><rect x="350" width="34" height="400" fill="#f2d98f" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M350 ${12 + i * 33}q8 -10 17 0t17 0`} fill="none" stroke="#d3aa3e" strokeWidth="3" />)}<rect x="386" width="10" height="400" fill="#fff" stroke="#9aa6ac" /><rect x="397" width="10" height="400" fill="#fff" stroke="#9aa6ac" /></g>}
        {s === "mousse" && <path d={`M344 0${Array.from({ length: 16 }, (_, i) => `L362 ${i * 25 + 12}L344 ${i * 25 + 25}`).join("")}Z`} fill="#4c5a66" style={{ animation: "paraitre 0.5s both" }} />}
        {s === "trous" && [70, 190, 330].map((y) => <circle key={y} cx="331" cy={y} r="13" fill="#3f8f6b" stroke="#fff" strokeWidth="3" style={{ animation: "paraitre 0.5s both" }} />)}
        {s === "plafond" && <g style={{ animation: "paraitre 0.5s both" }}><rect x="344" width="336" height="26" fill="#f2d98f" />{[380, 460, 540, 620].map((x) => <path key={x} d={`M${x} 0l4 6l-8 6l8 6l-4 8`} fill="none" stroke="#c2452d" strokeWidth="2.5" />)}<rect x="344" y="26" width="336" height="10" fill="#fff" stroke="#9aa6ac" /></g>}
        {s === "fenetre" && <g style={{ animation: "paraitre 0.5s both" }}><rect x="312" y="90" width="38" height="210" fill="#eef1f2" stroke="#1c3f94" strokeWidth="3" /><path d="M322 96V294M340 96V294" stroke="#6db2d8" strokeWidth="6" /></g>}
        {s !== "fenetre" && b === "rue" && <rect x="322" y="90" width="18" height="210" fill="#cfe3ee" stroke="#1c3f94" strokeWidth="2" />}
        <path d={onde(q.o, 88, 92, 318)} fill="none" stroke="#c2452d" strokeWidth="4.5" strokeLinejoin="round" strokeDasharray="16 8" style={{ animation: "courant 1s linear infinite reverse" }} />
        <path key={`${b}${s}`} d={onde(q.o, 88 * r, s === "cloison" ? 412 : 366, 560)} fill="none" stroke={bon ? "#3f8f6b" : moyen ? "#c9924e" : "#c2452d"} strokeWidth="4.5" strokeLinejoin="round" style={{ animation: "paraitre 0.5s both" }} />
        <circle cx="52" cy="215" r="30" fill="#1c3f94" /><path d="M42 205v20h9l12 11v-42l-12 11z" fill="#fff" />
        <g transform="translate(612 215)"><circle r="34" fill="#fff" stroke="#1c3f94" strokeWidth="3" />{bon ? <path d="M-15 -4q6 5 12 0M3 -4q6 5 12 0M-9 13q9 7 18 0" fill="none" stroke="#1c3f94" strokeWidth="3" strokeLinecap="round" /> : <path d={`M-12 -7v5M12 -7v5M-10 ${moyen ? 13 : 16}${moyen ? "h20" : "q10 -10 20 0"}`} fill="none" stroke="#1c3f94" strokeWidth="3.5" strokeLinecap="round" />}</g>
        <text className="c b" x="165" y="436">Chez eux</text><text className="c b" x="512" y="436">Chez vous</text>
      </>}>
      <Choix legende="Ce que j’entends" options={bruits} valeur={b} choisir={setB} /><Choix legende="On essaie" options={solutions} valeur={s} choisir={setS} />
    </Banc>
  );
}
