"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const sorties = [{ id: "sol", nom: "Plancher chauffant", t: 35 }, { id: "grand", nom: "Radiateurs larges", t: 45 }, { id: "fonte", nom: "Fonte d’origine", t: 55 }, { id: "petit", nom: "Petits radiateurs", t: 65 }] as const;

export default function RendementPac() {
  const [te, setTe] = useState(5), [s, setS] = useState<(typeof sorties)[number]["id"]>("fonte");
  const so = sorties.find((x) => x.id === s)!, cop = Math.round(Math.max(1.2, Math.min(6, 0.43 * ((so.t + 273) / (so.t - te + 4)))) * 10) / 10, air = cop - 1;
  const [titre, dit] = cop >= 4 ? ["Excellent", "La machine tourne doucement et consomme peu."] : cop >= 3 ? ["Très bien", "C’est le régime normal d’une maison bien réglée."] : cop >= 2.2 ? ["Correct", "Par un jour froid, c’est attendu. Baisser l’eau de cinq degrés améliorerait déjà le résultat."] : ["Elle peine", "Eau trop chaude, air trop froid. On change un ou deux radiateurs, ou l’on isole d’abord."];
  const froid = Math.max(0, (7 - te) / 14);
  return (
    <Banc dit={`${te} °C dehors, eau à ${so.t} °C : rendement de ${fr(cop, 1)}.`} titre={`${titre} : ${fr(cop, 1)} pour 1`} texte={<>Avec une eau à {so.t} °C, chaque part d’électricité donne {fr(cop, 1)} parts de chaleur. {dit}</>}
      message={`Pompe à chaleur : émetteurs « ${so.nom.toLowerCase()} », eau à ${so.t} °C.`}
      vue={<>
        <rect width="680" height="340" fill="#e3eef6" /><rect className="va" width="680" height="340" fill="#7fa6c8" opacity={froid * 0.55} />{froid > 0.35 && Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(i * 97) % 330} cy={(i * 61) % 300 + 12} r={2 + (i % 3)} fill="#fff" />)}
        <path d="M330 340V150L490 54L650 150V340Z" fill="#f8f5ee" stroke="#1c3f94" strokeWidth="3" /><path d="M318 158L490 52L662 158" fill="none" stroke="#1c3f94" strokeWidth="6" strokeLinejoin="round" /><path d="M0 344H680" stroke="#8fa58a" strokeWidth="12" />
        <rect x="150" y="226" width="118" height="104" rx="6" fill="#fff" stroke="#1c3f94" strokeWidth="3" /><circle cx="198" cy="278" r="38" fill="#eef3f6" stroke="#1c3f94" strokeWidth="2.5" /><g style={{ transformOrigin: "198px 278px", animation: `roue ${0.6 + cop * 0.4}s linear infinite` }}>{[0, 120, 240].map((a) => <path key={a} d="M198 278Q212 256 198 244Q184 256 198 278Z" fill="#1c3f94" transform={`rotate(${a} 198 278)`} />)}</g>
        {[0, 1, 2].map((i) => <path key={i} d={`M20 ${250 + i * 28}H140`} stroke="#4f8fc0" strokeWidth="4" strokeDasharray="14 10" style={{ animation: `courant ${2.4 - i * 0.2}s linear infinite` }} />)}
        <path d="M268 262H366M268 304H366" stroke="#8fa0ad" strokeWidth="8" /><path d="M268 262H366" stroke="#d9693c" strokeWidth="5" strokeDasharray="12 6" style={{ animation: "courant 1.6s linear infinite" }} /><path d="M268 304H366" stroke="#7fb0d4" strokeWidth="5" />
        {s === "sol" ? <path d="M366 318H620M366 328H620" stroke="#d9693c" strokeWidth="6" strokeDasharray="2 14" strokeLinecap="round" /> : Array.from({ length: s === "grand" ? 14 : s === "fonte" ? 10 : 6 }, (_, i) => <rect key={`${s}${i}`} x={372 + i * (s === "fonte" ? 20 : 15)} y={s === "petit" ? 268 : 228} width={s === "fonte" ? 16 : 12} height={s === "petit" ? 60 : 100} rx={s === "fonte" ? 8 : 3} fill="#fff" stroke="#d9693c" strokeWidth="2.5" />)}
        <text className="c" x="76" y="60" style={{ fontSize: 34, fontWeight: 400 }}>{te} °C</text>
        <text x="20" y="386" className="g">Payé</text><text x="134" y="386" className="g">Pris dans l’air</text>
        <rect x="20" y="398" width="104" height="44" fill="#c9924e" />{Array.from({ length: Math.ceil(air) }, (_, i) => <rect key={i} className="va" x={134 + i * 106} y="398" width={Math.min(1, air - i) * 104} height="44" fill="#4f8fc0" />)}
      </>}>
      <Curseur nom="Température dehors" valeur={te} min={-7} max={15} affiche={`${te} °C`} changer={setTe} /><Choix legende="Chez vous, la chaleur sort par" options={sorties} valeur={s} choisir={setS} />
    </Banc>
  );
}
