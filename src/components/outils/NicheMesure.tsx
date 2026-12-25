"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const defauts = [{ id: "droit", nom: "Murs droits" }, { id: "penche", nom: "Un mur penche" }, { id: "pente", nom: "Sous une pente" }] as const;
const meubles = [{ id: "std", nom: "Meuble standard" }, { id: "mesure", nom: "Sur mesure" }] as const;
const bas = 120, plat = 0.4;

/** Découpe une longueur multiple de 20 cm en caissons de 40, 60, 80 ou 100. */
const caissons = (n: number): number[] => (n < 40 ? [] : n <= 100 ? [n] : n - 100 === 20 ? [80, 40] : [100, ...caissons(n - 100)]);

export default function NicheMesure() {
  const [l, setL] = useState(235), [h, setH] = useState(265), [d, setD] = useState<"droit" | "penche" | "pente">("penche"), [m, setM] = useState<"std" | "mesure">("std");
  const ciel = (x: number) => (d === "pente" ? (x <= l * plat ? h : h - ((x - l * plat) / (l * (1 - plat))) * (h - bas)) : h);
  const jeu = d === "penche" ? 9 : 2;
  const utile = d === "pente" ? Math.min(l - 2, l * plat + ((h - 203) / (h - bas)) * l * (1 - plat)) : l - jeu;
  const large = Math.floor(Math.max(0, utile) / 20) * 20, liste = caissons(large), pris = liste.reduce((a, b) => a + b, 0), haut = ciel(pris) >= 238 ? 236 : 201;
  const surface = d === "pente" ? l * plat * h + (l * (1 - plat) * (h + bas)) / 2 : l * h;
  const part = m === "std" ? (pris * haut) / surface : 0.97, perdu = surface / 10000 - (pris * haut) / 10000;
  const k = Math.min(350 / h, 560 / l), x0 = 340 - (l * k) / 2, sol = 408, X = (v: number) => x0 + v * k, Y = (v: number) => sol - v * k, biais = d === "penche" ? 8 * k : 0;
  const n = Math.max(2, Math.round(l / 55)), pas = l / n;
  const [titre, texte] = m === "mesure" ? ["Toute la niche travaille", d === "pente" ? "Chaque colonne a sa hauteur. Les plus basses deviennent des tiroirs." : d === "penche" ? "Le dernier montant suit la pente du mur. À l’œil, le mur est redevenu droit." : "Du sol au plafond, sans bande de remplissage ni poussière au-dessus."]
    : pris === 0 ? ["Aucun caisson n’entre", "Un meuble de deux mètres ne passe pas ici. C’est la niche idéale pour un menuisier."]
    : part > 0.84 && d === "droit" ? ["Le standard suffit presque", `Il remplit ${Math.round(part * 100)} % de la place. Faites-le habiller de côtés et d’une corniche : l’effet est proche du sur mesure.`]
    : [`${Math.round(part * 100)} % de la place utilisée`, `Il reste ${fr(perdu, 1)} m² de vide, sur le côté et au-dessus. C’est de la poussière, pas du rangement.`];
  return (
    <Banc dit={`Niche de ${l} centimètres : ${titre}`} titre={titre} texte={texte} message={`Niche à meubler : ${l} cm de large, ${h} cm de haut, ${defauts.find((x) => x.id === d)!.nom.toLowerCase()}.`}
      vue={<>
        <rect x="30" y="36" width="620" height="388" fill="#dfe5e6" /><rect x="30" y={sol} width="620" height="16" fill="#b98f5a" />
        <path className="va" d={`M${X(0)} ${sol}V${Y(h)}H${X(d === "pente" ? l * plat : l) + biais}L${X(l) + biais} ${Y(ciel(l))}L${X(l)} ${sol}Z`} fill="#fff" stroke="#8d9aa1" strokeWidth="3" />
        {m === "std" ? liste.map((c, i) => { const x = liste.slice(0, i).reduce((a, b) => a + b, 1); return <g key={`${i}-${c}`} style={{ animation: `paraitre 0.4s ${i * 0.1}s both` }}><rect x={X(x)} y={Y(haut)} width={c * k - 2} height={haut * k} fill="#e9d9bd" stroke="#8d6738" strokeWidth="2" /><path d={`M${X(x + c / 2) - 1} ${Y(haut) + 6}V${sol - 6}`} stroke="#8d6738" /><path d={`M${X(x + c / 2) - 8} ${sol - 110}v22M${X(x + c / 2) + 6} ${sol - 110}v22`} stroke="#0f1b2d" strokeWidth="3" /><text className="c" x={X(x + c / 2) - 1} y={Y(haut) + 26}>{c}</text></g>; })
          : Array.from({ length: n }, (_, i) => { const a = i * pas, b = a + pas, ha = ciel(a) - 3, hb = ciel(b) - 3, fin = i === n - 1 ? biais : 0, mil = d === "pente" && a > 0 && a < l * plat && b > l * plat; return <g key={i} style={{ animation: `paraitre 0.4s ${i * 0.1}s both` }}><path d={`M${X(a) + 2} ${sol}V${Y(ha)}${mil ? `H${X(l * plat)}` : ""}L${X(b) - 2 + fin} ${Y(hb)}L${X(b) - 2} ${sol}Z`} fill="#c9924e" stroke="#7a5224" strokeWidth="2" />{hb > 170 ? <path d={`M${X(b) - 12} ${sol - 112}v26`} stroke="#fff" strokeWidth="3" /> : [1, 2].map((t) => <path key={t} d={`M${X(a) + 3} ${sol - (hb * k * t) / 3}H${X(b) - 3}`} stroke="#7a5224" strokeWidth="2" />)}</g>; })}
        {m === "std" && pris > 0 && l - pris > 12 && d !== "pente" && <text className="c" x={X((pris + l) / 2)} y={sol - 150} style={{ fill: "#c2452d" }}>{l - pris}{(l - pris) * k > 44 ? " cm" : ""}</text>}
        {m === "std" && pris > 0 && h - haut > 18 && <text className="c" x={X(Math.min(pris, l * (d === "pente" ? plat : 1)) / 2)} y={Y(haut + (h - haut) / 2) + 6} style={{ fill: "#c2452d" }}>{h - haut} cm perdus</text>}
        <path className="va cote" d={`M${X(0)} 438H${X(l)}`} /><text className="c" x="340" y="456">{l} cm</text>
      </>}>
      <Curseur nom="Largeur de la niche" valeur={l} min={90} max={320} pas={5} affiche={`${l} cm`} changer={setL} /><Curseur nom="Hauteur" valeur={h} min={210} max={320} pas={5} affiche={`${h} cm`} changer={setH} /><Choix legende="Son défaut" options={defauts} valeur={d} choisir={setD} /><Choix legende="On y met" options={meubles} valeur={m} choisir={setM} />
    </Banc>
  );
}
