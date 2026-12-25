"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const formats = [{ id: "20", nom: "20 × 20", a: 20, b: 20 }, { id: "30", nom: "60 × 30", a: 60, b: 30 }, { id: "60", nom: "60 × 60", a: 60, b: 60 }, { id: "120", nom: "120 × 60", a: 120, b: 60 }] as const;
const departs = [{ id: "angle", nom: "Depuis l’angle" }, { id: "joint", nom: "Un joint au milieu" }, { id: "carreau", nom: "Un carreau au milieu" }] as const;
type D = (typeof departs)[number]["id"];
/** Les positions des joints sur une longueur, et les deux bords. */
const coupe = (L: number, t: number, d: D) => { const z = d === "angle" ? 0 : d === "joint" ? (L / 2) % t : (((L / 2 - t / 2) % t) + t) % t; const p: [number, number][] = []; if (z > 0.5) p.push([0, z]); for (let x = z > 0.5 ? z : 0; x < L - 0.5; x += t) p.push([x, Math.min(t, L - x)]); return { p, bord: Math.min(p[0][1], p[p.length - 1][1]) }; };

export default function Calepinage() {
  const [L, setL] = useState(325), [W, setW] = useState(245), [f, setF] = useState<(typeof formats)[number]["id"]>("60"), [d, setD] = useState<D>("angle");
  const q = formats.find((x) => x.id === f)!, A = coupe(L, q.a, d), B = coupe(W, q.b, d), e = Math.min(600 / L, 380 / W), X = 340 - (L * e) / 2, Y = 222 - (W * e) / 2;
  const note = (k: D) => Math.min(coupe(L, q.a, k).bord / q.a, coupe(W, q.b, k).bord / q.b), mieux = departs.reduce((m, x) => (note(x.id) > note(m.id) + 0.01 ? x : m), departs.find((x) => x.id === d)!);
  const petit = Math.min(A.bord, B.bord), min = Math.round(petit), mal = note(d) < 0.33 && petit < 15, n = A.p.length * B.p.length, coupes = A.p.flatMap(([, w]) => B.p.map(([, h]) => w < q.a - 0.5 || h < q.b - 0.5)).filter(Boolean).length;
  return (
    <Banc dit={`Pièce de ${fr(L / 100, 2)} sur ${fr(W / 100, 2)} m en ${q.nom} : bord le plus étroit ${min} cm.`} titre={mal ? `Une bande de ${min} cm` : `Bords de ${min} cm au moins`}
      texte={`${mal ? "Trop fine : elle se casse à la coupe et l’œil ne voit qu’elle. " : "Les coupes sont assez larges pour passer inaperçues. "}${mieux.id !== d ? `Essayez « ${mieux.nom.toLowerCase()} », c’est mieux. ` : "C’est le meilleur départ pour cette pièce. "}${n} carreaux, dont ${coupes} à couper.`}
      message={`Carrelage : pièce de ${fr(L / 100, 2)} × ${fr(W / 100, 2)} m en ${q.nom}, départ « ${mieux.nom.toLowerCase()} », environ ${n} carreaux.`}
      vue={<>
        <rect x={X} y={Y} width={L * e} height={W * e} fill="#aeb9be" />
        <g key={`${f}${d}`}>{A.p.map(([x, w], i) => B.p.map(([y, h], j) => { const c = w < q.a - 0.5 || h < q.b - 0.5, r = w / q.a < 0.33 && w < 15 || h / q.b < 0.33 && h < 15; return <rect key={`${i}/${j}`} x={X + x * e + 1} y={Y + y * e + 1} width={Math.max(0.5, w * e - 2)} height={Math.max(0.5, h * e - 2)} fill={r ? "#e0866f" : c ? "#c9d9e4" : (i + j) % 2 ? "#fbfbf9" : "#f1f2ef"} style={{ animation: `paraitre 0.3s ${Math.min(0.8, (i + j) * 0.025)}s both` }} />; }))}</g>
        <rect x={X - 3} y={Y - 3} width={L * e + 6} height={W * e + 6} fill="none" stroke="#1c3f94" strokeWidth="5" />
        <path d={`M${X + 20} ${Y + W * e + 3}h${Math.min(80 * e, L * e - 40)}`} stroke="#fff" strokeWidth="7" /><path d={`M${X + 20} ${Y + W * e}v${-Math.min(80 * e, W * e - 10)}a${Math.min(80 * e, W * e - 10)} ${Math.min(80 * e, W * e - 10)} 0 0 1 ${Math.min(80 * e, W * e - 10)} ${Math.min(80 * e, W * e - 10)}`} fill="none" stroke="#1c3f94" strokeWidth="1.6" opacity="0.6" />
        <rect x="40" y="432" width="16" height="16" fill="#f1f2ef" stroke="#9aa6ac" /><text x="64" y="446" className="g">Entier</text><rect x="150" y="432" width="16" height="16" fill="#c9d9e4" /><text x="174" y="446" className="g">Coupé</text><rect x="262" y="432" width="16" height="16" fill="#e0866f" /><text x="286" y="446" className="g">Trop fin</text>
      </>}>
      <Curseur nom="Longueur" valeur={L} min={120} max={600} pas={5} affiche={`${fr(L / 100, 2)} m`} changer={setL} /><Curseur nom="Largeur" valeur={W} min={90} max={450} pas={5} affiche={`${fr(W / 100, 2)} m`} changer={setW} />
      <Choix legende="Le carreau, en centimètres" options={formats} valeur={f} choisir={setF} /><Choix legende="On commence" options={departs} valeur={d} choisir={setD} />
    </Banc>
  );
}
