"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases, Choix, fr } from "@/components/Reglages";

const points = [{ id: "douche", nom: "Douche", q: 12 }, { id: "evier", nom: "Évier", q: 10 }, { id: "wc", nom: "Chasse d’eau", q: 7 }, { id: "linge", nom: "Lave-linge", q: 10 }, { id: "lavabo", nom: "Lavabo", q: 8 }] as const;
const tuyaux = [{ id: "10", nom: "10 mm" }, { id: "13", nom: "13 mm" }, { id: "16", nom: "16 mm" }, { id: "20", nom: "20 mm" }] as const;

/** Le tuyau principal limite le débit total ; chaque jet reçoit sa part. */
export default function DebitEau() {
  const [o, setO] = useState<(typeof points)[number]["id"][]>(["douche", "linge"]), [d, setD] = useState<(typeof tuyaux)[number]["id"]>("13");
  const dispo = (Math.PI * (+d / 2000) ** 2 * 2 * 60000), besoin = points.filter((p) => o.includes(p.id)).reduce((s, p) => s + p.q, 0), k = besoin ? Math.min(1, dispo / besoin) : 1, douche = 12 * k;
  const [titre, texte] = !besoin ? ["Tout est fermé", "Ouvrez un ou deux points d’eau pour voir ce que devient la douche."] : k >= 0.95 ? ["Tout le monde est servi", `Le tuyau laisse passer ${fr(dispo, 0)} litres par minute, il en faut ${besoin}. Personne ne remarquera rien.`] : k > 0.65 ? ["La douche faiblit", `Il faudrait ${besoin} litres par minute, il en passe ${fr(dispo, 0)}. ${o.includes("douche") ? `La douche descend à ${fr(douche, 0)} litres.` : ""} C’est supportable, mais la taille au-dessus réglerait la question.`] : ["Un filet d’eau", `${fr(dispo, 0)} litres pour ${besoin} demandés. Ici, c’est le tuyau d’arrivée qu’il faut changer, pas le pommeau.`];
  const r = +d * 1.15;
  return (
    <Banc dit={`Tuyau de ${d} mm, ${o.length} points ouverts. ${titre}.`} titre={titre} texte={texte} message={`Plomberie : arrivée de ${d} mm intérieur, ${o.length} points d’eau ouverts ensemble, ${titre.toLowerCase()}.`}
      vue={<>
        <rect y="0" width="680" height="460" fill="#f6f3ec" /><path d="M0 418H680" stroke="#b98f5b" strokeWidth="14" />
        <path className="va" d="M20 70H650" stroke="#8fa0ad" strokeWidth={r + 7} fill="none" /><path className="va" d="M20 70H650" stroke="#4f8fc0" strokeWidth={r} fill="none" />{besoin > 0 && <path d="M20 70H650" stroke="#cfe6f5" strokeWidth={Math.max(2, r * 0.2)} strokeDasharray="22 26" fill="none" style={{ animation: `courant ${2.2 - k}s linear infinite` }} />}
        {points.map((p, i) => { const x = 92 + i * 124, on = o.includes(p.id), l = on ? k : 0, w = (p.q / 12) * 16 * l; return <g key={p.id}>
          <path d={`M${x} 70V190`} stroke="#8fa0ad" strokeWidth="15" /><path d={`M${x} 70V190`} stroke={on ? "#4f8fc0" : "#c9d5dc"} strokeWidth="10" />
          <circle cx={x} cy="150" r="13" fill="#fff" stroke="#1c3f94" strokeWidth="2.5" /><path className="va" d={`M${x - 11} 150H${x + 11}`} stroke="#1c3f94" strokeWidth="5" style={{ transform: on ? "rotate(90deg)" : "none", transformOrigin: `${x}px 150px` }} />
          {p.id === "douche" ? <path d={`M${x - 32} 190H${x + 32}L${x + 22} 206H${x - 22}Z`} fill="#1c3f94" /> : <path d={`M${x - 12} 186H${x + 12}V210H${x - 12}Z`} fill="#1c3f94" />}
          {p.id === "douche" ? [-20, -10, 0, 10, 20].map((dx) => <path key={dx} className="va" d={`M${x + dx} 208L${x + dx * (0.6 + l)} ${208 + 190 * l}`} stroke="#5fa3d4" strokeWidth={3.4 * l} strokeDasharray="10 5" opacity={l ? 0.9 : 0} />) : <rect className="va" x={x - w / 2} y="210" width={Math.max(0.1, w)} height={on ? 176 : 0} rx={w / 2} fill="#5fa3d4" opacity="0.85" />}
          <rect x={x - 46} y="384" width="92" height="30" rx="4" fill="#fff" stroke="#1c3f94" strokeWidth="2" /><rect className="va" x={x - 43} y={411 - 24 * l} width="86" height={24 * l} fill="#9cc9e6" />
          <text className="c g" x={x} y="448" style={{ fontSize: 15 }}>{p.nom.split(" ")[0]}</text>
        </g>; })}
      </>}>
      <Cases legende="J’ouvre" options={points} valeurs={o} changer={setO} /><Choix legende="Intérieur du tuyau d’arrivée" options={tuyaux} valeur={d} choisir={setD} />
    </Banc>
  );
}
