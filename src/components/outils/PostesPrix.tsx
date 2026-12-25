"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases, Choix, Curseur, fr } from "@/components/Reglages";
import { tousPostes, type Option, type Postes } from "@/content/postes";

function poids(c: Postes, s: number, a: string, b: string, x: string[]) {
  const choisis: Option[] = [c.a[1].find((v) => v.id === a)!, c.b[1].find((v) => v.id === b)!, ...c.x.filter((v) => x.includes(v.id))];
  return c.postes.map(([nom, fixe, parUnite]) => {
    const f = choisis.reduce((t, v) => t * (v.fois?.[nom] ?? 1), 1), plus = choisis.reduce((t, v) => t + (v.plus?.[nom] ? v.plus[nom][0] + v.plus[nom][1] * s : 0), 0);
    return [nom, (fixe + parUnite * s) * f + plus] as [string, number];
  }).filter(([, v]) => v > 0.05);
}

/** Les postes d'un devis en poids relatifs, sans chiffre inventé. */
export default function PostesPrix({ sorte }: { sorte: string }) {
  const c = tousPostes[sorte];
  const [qn, u, min, max, def, pas] = c.quantite;
  const [s, setS] = useState<number>(def), [a, setA] = useState<string>(c.a[1][0].id), [b, setB] = useState<string>(c.b[1][0].id), [x, setX] = useState<string[]>([]);
  const ps = poids(c, s, a, b, x), total = ps.reduce((t, p) => t + p[1], 0);
  const ref = poids(c, def, c.a[1][0].id, c.b[1][0].id, []).reduce((t, p) => t + p[1], 0) / def, parU = total / s / ref;
  const niveau = Math.max(1, Math.min(5, Math.round(1 + (parU - 0.8) * 5))), lourd = [...ps].sort((p, q) => q[1] - p[1])[0];
  const fixe = c.postes.reduce((t, p) => t + p[1], 0), partFixe = Math.round((fixe / total) * 100), petit = s <= min + (max - min) * 0.2;
  const titre = `${lourd[0]} : le poste le plus lourd`;
  const texte = `${petit && partFixe >= 20 ? `Sur une petite quantité, les postes qui ne dépendent pas des ${u} pèsent environ ${partFixe} % du total : chaque ${u} revient plus cher.` : `À cette échelle, les postes fixes se répartissent bien.`} ${niveau >= 4 ? "Vos choix rendent chaque " + u + " exigeant : nous vous dirons ce qu’on peut alléger." : niveau <= 2 ? "Vos choix restent simples : un bon point pour le budget." : "Un projet équilibré."} Le chiffrage réel se fait sur place, à partir de votre budget.`;
  const nomA = c.a[1].find((v) => v.id === a)!.nom, nomB = c.b[1].find((v) => v.id === b)!.nom, mots = ["Très simple", "Simple", "Moyen", "Exigeant", "Très exigeant"];
  const pasY = Math.min(46, 330 / ps.length), qte = `${fr(s, pas && pas < 1 ? 1 : 0)} ${u}`;
  return (
    <Banc dit={`${qte}, ${nomA.toLowerCase()}, ${nomB.toLowerCase()}. ${titre}. Effort par ${u} : ${mots[niveau - 1].toLowerCase()}.`} titre={titre} texte={texte} message={`${c.objet} : environ ${qte}, ${nomA.toLowerCase()}, ${nomB.toLowerCase()}${x.length ? `, ${x.map((i) => c.x.find((v) => v.id === i)!.nom.toLowerCase()).join(", ")}` : ""}. Mon budget : `}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#e7eef1" />
        {ps.map(([nom, v], i) => { const y = Math.round(30 + i * pasY), w = Math.round((v / total) * 600), pct = Math.round((v / total) * 100); return (<g key={nom}>
          <text x="40" y={y + 4}>{nom}</text>
          <rect x="40" y={y + 12} width="600" height="12" rx="6" fill="#d5dde1" />
          <rect x="40" y={y + 12} width={Math.max(8, Math.min(600, w * 2))} height="12" rx="6" fill={nom === lourd[0] ? "#c9924e" : "#1c3f94"} className="va" />
          <text className="f g" x="640" y={y + 4}>{pct} %</text>
        </g>); })}
        <text className="g" x="40" y="396">Effort par {u}</text>
        {mots.map((m, i) => <rect key={m} x={170 + i * 94} y="382" width="86" height="20" rx="4" fill={i < niveau ? ["#3f8f6b", "#3f8f6b", "#c9924e", "#c2452d", "#c2452d"][niveau - 1] : "#d5dde1"} className="va" />)}
        <text className="c" x={170 + (niveau - 1) * 94 + 43} y="428">{mots[niveau - 1]}</text>
        <text className="g" x="40" y="452">Poids relatifs, sans chiffre inventé.</text>
      </>}>
      <Curseur nom={qn} valeur={s} min={min} max={max} pas={pas} affiche={qte} changer={setS} />
      <Choix legende={c.a[0]} options={c.a[1]} valeur={a} choisir={setA} />
      <Choix legende={c.b[0]} options={c.b[1]} valeur={b} choisir={setB} />
      <Cases legende="Votre projet" options={c.x} valeurs={x} changer={setX} />
    </Banc>
  );
}
