"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";
import { hasard } from "@/components/outils/hasard";

/** e : rigidité en MPa, f : part ajoutée avec les années de charge. */
const bois = [{ id: "mela", nom: "Panneau mélaminé", e: 2400, f: 3, c: "#e8e4da" }, { id: "mdf", nom: "Panneau de fibres", e: 3000, f: 3, c: "#cdb491" }, { id: "ply", nom: "Contreplaqué de bouleau", e: 8000, f: 1.8, c: "#e2c48f" }, { id: "chene", nom: "Chêne massif", e: 11000, f: 1.7, c: "#b9823f" }] as const;
const charges = [{ id: "poche", nom: "Des romans", kg: 25 }, { id: "art", nom: "Des livres d’art", kg: 40 }, { id: "bibelots", nom: "Des objets légers", kg: 8 }] as const;
const teintes = ["#1c3f94", "#c2452d", "#33475c", "#8fa399", "#c9924e", "#7d2f2f", "#e9e4d8", "#5f7f95"];

export default function FlecheEtagere() {
  const [l, setL] = useState(100), [e, setE] = useState(19), [b, setB] = useState<(typeof bois)[number]["id"]>("mela"), [q, setQ] = useState<(typeof charges)[number]["id"]>("poche");
  const m = bois.find((x) => x.id === b)!, ch = charges.find((x) => x.id === q)!, L = l * 10, w = (ch.kg * 9.81) / 1000, inertie = (280 * e ** 3) / 12;
  const fleche = ((5 * w * L ** 4) / (384 * m.e * inertie)) * m.f, rapport = fleche / L;
  const k = 560 / 160, x0 = 340 - (l * k) / 2, x1 = x0 + l * k, y = 270, creux = Math.min(66, fleche * 2.2), ep = Math.max(6, e * 0.62);
  const courbe = (t: number) => y + creux * 3.2 * (t - 2 * t ** 3 + t ** 4), rouge = rapport > 1 / 130, orange = rapport > 1 / 280;
  const n = Math.floor((l * k - 16) / 17), pts = Array.from({ length: 25 }, (_, i) => `${x0 + (i / 24) * l * k} ${courbe(i / 24).toFixed(1)}`);
  const mm = fleche < 1 ? "moins d’un millimètre" : `${fr(fleche)} mm`;
  const [titre, texte] = rouge ? ["Elle va plier", `${mm[0].toUpperCase()}${mm.slice(1)} au milieu. Cela se voit du canapé. Ajoutez un montant, ou passez à une planche plus épaisse.`] : orange ? ["On le verra de près", `${mm[0].toUpperCase()}${mm.slice(1)} au milieu après quelques années. Une bande de bois collée devant suffirait à la raidir.`] : ["Elle restera droite", `${mm[0].toUpperCase()}${mm.slice(1)} au milieu, invisible. Vous pouvez la charger sans y penser.`];
  return (
    <Banc dit={`Étagère de ${l} centimètres : ${mm} de flèche.`} titre={titre} texte={texte} message={`Étagère de ${l} cm en ${m.nom.toLowerCase()} de ${e} mm, pour ${ch.nom.toLowerCase()}.`}
      vue={<>
        <rect x="24" y="30" width="632" height="396" fill="#f3f1ea" />
        <rect x={x0 - 16} y="60" width="16" height="350" fill="#8d6738" /><rect x={x1} y="60" width="16" height="350" fill="#8d6738" />
        {q !== "bibelots" ? Array.from({ length: n }, (_, i) => { const t = (8 + i * 17 + 8) / (l * k), h = (q === "art" ? 128 : 92) + hasard(i + 3) * 34; return <rect key={i} x={x0 + 8 + i * 17} y={courbe(t) - h} width={12 + hasard(i + 60) * 4} height={h} fill={teintes[Math.floor(hasard(i + 21) * 8)]} />; })
          : [0.2, 0.5, 0.8].map((t, i) => <g key={t} transform={`translate(${x0 + t * l * k} ${courbe(t)})`}>{i === 0 ? <path d="M-16 0Q-30 -34 -8 -50V-66H8V-50Q30 -34 16 0Z" fill="#8fa399" /> : i === 1 ? <><rect x="-26" y="-66" width="52" height="66" fill="#fff" stroke="#8d6738" strokeWidth="5" /><circle cy="-34" r="11" fill="#c9924e" /></> : <><path d="M-15 0L-19 -28H19L15 0Z" fill="#c2452d" /><path d="M0 -28Q-26 -44 -22 -72Q-2 -62 0 -28Q4 -64 24 -70Q26 -42 0 -28" fill="#3f8f6b" /></>}</g>)}
        <path d={`M${pts.join("L")}L${x1} ${y + ep}${[...pts].reverse().map((p) => { const [a, c] = p.split(" "); return `L${a} ${+c + ep}`; }).join("")}Z`} fill={m.c} stroke="#7a5224" strokeWidth="1.5" />
        <path className="fine" d={`M${x0} ${y + ep + 1}H${x1}`} strokeDasharray="5 6" style={{ stroke: "#7d8a92" }} />
        <text className="c t" x="340" y="388" style={{ fill: rouge ? "#c2452d" : orange ? "#a8691f" : "#2f7a58" }}>{fleche < 1 ? "< 1 mm" : `${fr(fleche)} mm`}</text>
        <text className="c g" x="340" y="412">{fr((ch.kg * l) / 100)} kg sur la planche</text>
      </>}>
      <Curseur nom="Entre deux appuis" valeur={l} min={40} max={160} pas={5} affiche={`${l} cm`} changer={setL} /><Curseur nom="Épaisseur de la planche" valeur={e} min={16} max={40} affiche={`${e} mm`} changer={setE} /><Choix legende="La matière" options={bois} valeur={b} choisir={setB} /><Choix legende="On y pose" options={charges} valeur={q} choisir={setQ} />
    </Banc>
  );
}
