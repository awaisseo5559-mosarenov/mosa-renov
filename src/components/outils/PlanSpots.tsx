"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const pieces = [
  { id: "cuisine", nom: "Cuisine", lm: 300, t: "Ajoutez une réglette sous les meubles hauts, sinon votre ombre tombe sur la planche à découper." },
  { id: "salon", nom: "Salon", lm: 150, t: "Sur variateur, avec deux ou trois lampes posées. Le soir, vous baisserez presque tout." },
  { id: "bain", nom: "Salle de bain", lm: 220, t: "Indice IP65 au-dessus de la douche. Et deux appliques au miroir, pour ne pas s’éclairer le front." },
  { id: "chambre", nom: "Chambre", lm: 120, t: "Pas de spot au-dessus de l’oreiller. Mettez-les du côté du placard et gardez une liseuse." },
  { id: "couloir", nom: "Couloir", lm: 120, t: "Une seule ligne, un peu décalée vers le mur où vous accrochez des cadres." },
] as const;

export default function PlanSpots() {
  const [p, setP] = useState<(typeof pieces)[number]["id"]>("cuisine"), [l, setL] = useState(40), [w, setW] = useState(30);
  const L = l / 10, W = w / 10, q = pieces.find((x) => x.id === p)!, n = Math.max(2, Math.ceil((L * W * q.lm) / 450));
  let best = { c: n, r: 1, e: 99 };
  for (let r = 1; r <= 5; r++) { const c = Math.ceil(n / r), dx = L / c, dy = W / r, e = Math.abs(Math.log(dx / dy)) + (c * r - n) * 0.12; if (e < best.e) best = { c, r, e }; }
  const { c, r } = best, dx = L / c, dy = W / r, e = Math.min(620 / L, 390 / W), X = 340 - (L * e) / 2, Y = 230 - (W * e) / 2, R = Math.max(dx, dy) * e * 0.72;
  return (
    <Banc dit={`${q.nom} de ${fr(L)} sur ${fr(W)} m, ${c * r} spots.`} titre={`${c * r} spots`} texte={<>{r > 1 ? `${r} lignes de ${c}` : `Une ligne de ${c}`}, espacés de {fr(dx, 1)} m, le premier à {fr(dx / 2, 1)} m du mur. {q.t}</>}
      message={`Éclairage : ${q.nom.toLowerCase()} de ${fr(L)} × ${fr(W)} m, environ ${c * r} spots.`}
      vue={<>
        <defs><radialGradient id="halo"><stop offset="0" stopColor="#ffedc2" stopOpacity="0.95" /><stop offset="0.45" stopColor="#ffdf9e" stopOpacity="0.45" /><stop offset="1" stopColor="#ffdf9e" stopOpacity="0" /></radialGradient><clipPath id="plansp"><rect className="va" x={X} y={Y} width={L * e} height={W * e} /></clipPath></defs>
        <rect className="va" x={X} y={Y} width={L * e} height={W * e} fill="#34435c" />
        <g clipPath="url(#plansp)">{Array.from({ length: c * r }, (_, i) => <circle key={`${i}-${c}-${r}`} cx={X + (i % c + 0.5) * dx * e} cy={Y + (Math.floor(i / c) + 0.5) * dy * e} r={R} fill="url(#halo)" style={{ animation: `paraitre 0.5s ${i * 0.05}s both`, mixBlendMode: "screen" }} />)}
          {p === "cuisine" && <path d={`M${X} ${Y}H${X + L * e}V${Y + 0.6 * e}H${X + 0.6 * e}V${Y + W * e}H${X}Z`} fill="#fff" opacity="0.22" />}
        </g>
        {Array.from({ length: c * r }, (_, i) => <circle key={i} className="va" cx={X + (i % c + 0.5) * dx * e} cy={Y + (Math.floor(i / c) + 0.5) * dy * e} r="6" fill="#fff" stroke="#c9924e" strokeWidth="2.5" />)}
        <rect className="va" x={X} y={Y} width={L * e} height={W * e} fill="none" stroke="#1c3f94" strokeWidth="4" />
        {c > 1 && <><path d={`M${X + 0.5 * dx * e} ${Y + 0.5 * dy * e + 22}H${X + 1.5 * dx * e}`} stroke="#fff" strokeWidth="2" /><text className="c b" x={X + dx * e} y={Y + 0.5 * dy * e + 42}>{fr(dx, 1)} m</text></>}
      </>}>
      <Choix legende="La pièce" options={pieces} valeur={p} choisir={(x) => { setP(x); if (x === "couloir") { setL(55); setW(12); } else if (w < 18) setW(30); }} />
      <Curseur nom="Longueur" valeur={l} min={15} max={80} affiche={`${fr(L)} m`} changer={setL} /><Curseur nom="Largeur" valeur={w} min={10} max={60} affiche={`${fr(W)} m`} changer={setW} />
    </Banc>
  );
}
