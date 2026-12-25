"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases, Choix } from "@/components/Reglages";

const orients = [{ id: "nord", nom: "Nord", v: 0.5 }, { id: "est", nom: "Est", v: 2 }, { id: "ouest", nom: "Ouest", v: 3 }, { id: "sud", nom: "Sud", v: 3.5 }] as const;
const toits = [{ id: "vitre", nom: "Tout vitré", v: 3 }, { id: "mixte", nom: "Mixte", v: 1.5 }, { id: "plein", nom: "Plein et isolé", v: 0.3 }] as const;
const options = [{ id: "solaire", nom: "Vitrage à contrôle solaire" }, { id: "stores", nom: "Stores extérieurs" }, { id: "ouvrants", nom: "Ouvrants en haut" }] as const;
type Opt = (typeof options)[number]["id"];

export default function VerandaSoleil() {
  const [o, setO] = useState<(typeof orients)[number]["id"]>("sud"), [t, setT] = useState<(typeof toits)[number]["id"]>("vitre"), [x, setX] = useState<Opt[]>([]);
  const or = orients.find((a) => a.id === o)!, to = toits.find((a) => a.id === t)!;
  const ete = Math.max(0, or.v + to.v - (x.includes("solaire") ? 1.3 : 0) - (x.includes("stores") ? 1.5 : 0) - (x.includes("ouvrants") ? 1 : 0));
  const hiver = (o === "nord" ? 2 : 0.5) + (t === "vitre" ? 1.5 : t === "mixte" ? 0.7 : 0);
  const niveau = ete >= 5 ? 3 : ete >= 3.2 ? 2 : ete >= 1.6 ? 1 : 0, mots = ["Fraîche l’été", "Agréable l’été", "Chaude l’été", "Une serre en juillet"], couleurs = ["#6db2d8", "#3f8f6b", "#c9924e", "#c2452d"];
  const titre = niveau === 0 && hiver >= 2.5 ? "Fraîche, même un peu froide" : mots[niveau];
  const manque = [!x.includes("stores") && "des stores extérieurs", t === "vitre" && "un toit en partie plein", !x.includes("ouvrants") && "des ouvrants en haut", !x.includes("solaire") && o !== "nord" && "un vitrage à contrôle solaire"].filter(Boolean) as string[];
  const texte = niveau >= 2 ? `Orientée ${or.nom.toLowerCase()} avec un toit ${to.nom.toLowerCase()}, le soleil entre plus vite que l’air ne sort. Il manque ${manque.slice(0, 2).join(" et ")}.` : niveau === 1 ? "Un bon équilibre : lumineuse sans étouffer. Un store au besoin les jours de canicule." : hiver >= 2.5 ? "Pas de risque de surchauffe, mais l’hiver elle demandera un chauffage, surtout au nord sous un toit vitré." : "Lumineuse et tempérée. L’hiver, un petit chauffage suffit.";
  const ang = { nord: 18, est: 42, ouest: 52, sud: 64 }[o], sx = Math.round(130 + Math.cos((ang * Math.PI) / 180) * -60), sy = Math.round(200 - Math.sin((ang * Math.PI) / 180) * 160);
  const th = 40 + niveau * 50;
  return (
    <Banc dit={`Véranda orientée ${or.nom.toLowerCase()}, toit ${to.nom.toLowerCase()}. ${titre}.`} titre={titre} texte={texte} message={`Véranda : orientée ${or.nom.toLowerCase()}, toit ${to.nom.toLowerCase()}${x.length ? `, ${x.map((i) => options.find((a) => a.id === i)!.nom.toLowerCase()).join(", ")}` : ""}.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#e7eef1" /><rect x="0" y="400" width="680" height="60" fill="#a9bf8f" />
        <circle cx={sx} cy={sy} r="30" fill="#f2c94c" className="va" />
        {[0, 1, 2].map((i) => <path key={i} d={`M${sx + 20} ${sy + 20 + i * 14}L${360 + i * 40} 300`} stroke="#f2c94c" strokeWidth="3" strokeDasharray="10 8" opacity={t === "plein" && i === 0 ? 0.2 : 0.8} style={{ animation: `courant 1.4s ${i * 0.2}s linear infinite` }} />)}
        <rect x="470" y="120" width="160" height="280" fill="#efe6d4" stroke="#33475c" strokeWidth="2" /><text className="c" x="550" y="160">La maison</text>
        <path d="M300 230L470 170V400H300Z" fill="#dbe9ef" opacity="0.55" />
        <path d="M300 230L470 170" stroke={t === "plein" ? "#6d6f72" : "#fbfbfa"} strokeWidth={t === "plein" ? 14 : 6} className="va" />
        {t === "mixte" && <path d="M400 194L470 170" stroke="#6d6f72" strokeWidth="14" />}
        {x.includes("stores") && <path d="M300 232L400 196" stroke="#c9924e" strokeWidth="5" />}
        {x.includes("solaire") && <path d="M300 230V400" stroke="#3b7fa6" strokeWidth="6" />}
        {[300, 360, 420].map((xx) => <path key={xx} d={`M${xx} ${xx === 300 ? 230 : Math.round(230 - (xx - 300) * 0.35)}V400`} stroke="#fbfbfa" strokeWidth="5" />)}
        {x.includes("ouvrants") && <path d="M318 222l26 -9" stroke="#3f8f6b" strokeWidth="4" markerEnd="url(#vfl)" />}
        <defs><marker id="vfl" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#3f8f6b" /></marker></defs>
        <rect x="56" y="250" width="22" height="160" rx="11" fill="#fff" stroke="#33475c" strokeWidth="2" /><rect x="61" y={400 - th} width="12" height={th} rx="6" fill={couleurs[niveau]} className="va" /><circle cx="67" cy="410" r="16" fill={couleurs[niveau]} className="va" />
        <text x="92" y="270" className="g">Juillet</text>
        <text className="g" x="24" y="446">Indication de confort, pas une étude thermique.</text>
      </>}>
      <Choix legende="Orientation" options={orients} valeur={o} choisir={setO} />
      <Choix legende="Le toit" options={toits} valeur={t} choisir={setT} />
      <Cases legende="Les protections" options={options} valeurs={x} changer={setX} />
    </Banc>
  );
}
