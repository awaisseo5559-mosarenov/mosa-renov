"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases } from "@/components/Reglages";

const signes = [
  { id: "cassees", nom: "Quelques tuiles cassées", p: 1 },
  { id: "mousse", nom: "Beaucoup de mousse", p: 1 },
  { id: "faitage", nom: "Un faîtage qui se descelle", p: 1 },
  { id: "tache", nom: "Une tache au plafond", p: 2 },
  { id: "poreuses", nom: "Des tuiles qui s’effritent", p: 3 },
  { id: "glissent", nom: "Des tuiles qui glissent", p: 3 },
  { id: "ondule", nom: "Un toit qui ondule", p: 5 },
  { id: "froid", nom: "Des combles froids", p: 0 },
] as const;
type Id = (typeof signes)[number]["id"];

export default function DiagnosticToit() {
  const [v, setV] = useState<Id[]>(["mousse", "tache"]);
  const a = (id: Id) => v.includes(id), score = signes.filter((s) => a(s.id)).reduce((t, s) => t + s.p, 0);
  const niveau = a("ondule") || score >= 6 ? 2 : score >= 3 ? 1 : 0;
  const [titre, texte] = score === 0 && !a("froid") ? ["Un toit en bonne santé", "Un coup d’œil après chaque hiver, et les gouttières nettoyées à l’automne."]
    : niveau === 0 ? [score ? "Une réparation suffit" : "Isoler, sans refaire le toit", score ? "Une journée de couvreur : tuiles changées, faîtage rejointoyé, mousse brossée et traitée." : "On isole par le plancher des combles, ou entre les chevrons si les combles sont aménagés."]
    : niveau === 1 ? ["Une révision complète", "On remplace les tuiles fatiguées, on refait les raccords, on vérifie les liteaux. Le toit repart pour des années."]
    : ["Il est temps de refaire", `${a("ondule") ? "Un toit qui ondule cache une charpente qui fléchit : diagnostic avant tout. " : ""}On dépose, on contrôle la charpente, on pose un écran et des liteaux neufs${a("froid") ? ", et l’on isole en même temps" : ""}.`];
  const ondule = a("ondule");
  return (
    <Banc dit={`Toit avec ${v.length} signes d’usure. Verdict : ${titre}.`} titre={titre} texte={texte} message={`Rénovation de toiture. Signes observés : ${signes.filter((s) => a(s.id)).map((s) => s.nom.toLowerCase()).join(", ") || "aucun"}.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#e7eef1" />
        <rect x="120" y="300" width="440" height="130" fill="#efe6d4" /><rect x="120" y="300" width="440" height="10" fill="#cbbfa8" />
        <path d="M120 300L340 140L560 300Z" fill={a("froid") ? "#d7e6f2" : "#f5efe2"} className="va" /><path d="M200 300V250M340 300V160M480 300V250" stroke="#b08a5a" strokeWidth="6" />
        {a("froid") && <text className="c" x="340" y="270" style={{ fill: "#3f7fa6" }}>Combles froids</text>}
        {a("tache") && <><ellipse cx="420" cy="318" rx="30" ry="8" fill="#a68a5c" opacity="0.6" /><circle cx="420" cy="330" r="4" fill="#6db2d8" style={{ animation: "goutte-tombe 1s ease-in infinite" }} /></>}
        <path d={ondule ? "M100 300Q160 252 220 228T340 120Q400 172 460 228T580 300" : "M100 300L340 120L580 300"} fill="none" stroke={a("poreuses") ? "#c98a6a" : "#b1583a"} strokeWidth="34" strokeLinejoin="round" className="va" />
        {!ondule && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => <g key={i}><path d={`M${120 + i * 26} ${287 - i * 19.5}l18 13`} stroke="#8c3f22" strokeWidth="2" /><path d={`M${560 - i * 26} ${287 - i * 19.5}l-18 13`} stroke="#8c3f22" strokeWidth="2" /></g>)}
        {a("cassees") && <><path d="M188 224l16 -12l10 14l-14 10z" fill="#e7eef1" /><path d="M462 214l14 10l-8 14l-14 -10z" fill="#e7eef1" /></>}
        {a("mousse") && [[170, 262], [240, 214], [450, 220], [520, 268], [300, 168]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="18" ry="7" fill="#6f8f45" transform={`rotate(${x < 340 ? -37 : 37} ${x} ${y})`} />)}
        {a("faitage") && <><rect x="318" y="104" width="22" height="12" fill="#e7eef1" /><path d="M326 98l6 -10l6 8" fill="none" stroke="#7c4329" strokeWidth="3" /></>}
        {a("glissent") && <rect x="268" y="236" width="26" height="14" fill="#b1583a" stroke="#8c3f22" transform="rotate(-37 280 240)" style={{ animation: "goutte-tombe 2.4s ease-in infinite" }} />}
        {a("poreuses") && Array.from({ length: 10 }, (_, i) => <circle key={i} cx={210 + i * 26} cy={i < 5 ? 228 - i * 19 : 128 + (i - 5) * 19} r="2" fill="#7c4329" />)}
        <g transform="translate(140 400)"><rect width="400" height="10" rx="5" fill="#dfe4e7" /><rect width="400" height="10" rx="5" fill="url(#jauge)" /><defs><linearGradient id="jauge"><stop offset="0" stopColor="#3f8f6b" /><stop offset="0.5" stopColor="#c9924e" /><stop offset="1" stopColor="#c2452d" /></linearGradient></defs>
          <circle className="va" cx={[40, 200, 360][niveau]} cy="5" r="12" fill="#fff" stroke="#0f1b2d" strokeWidth="3" />{["Réparer", "Réviser", "Refaire"].map((t, i) => <text key={t} className="c" x={[40, 200, 360][i]} y="40" style={{ fontWeight: i === niveau ? 700 : 500 }}>{t}</text>)}</g>
      </>}>
      <Cases legende="Ce que vous voyez" options={signes} valeurs={v} changer={setV} />
    </Banc>
  );
}
