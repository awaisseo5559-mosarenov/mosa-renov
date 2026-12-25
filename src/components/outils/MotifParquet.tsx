"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur } from "@/components/Reglages";
import { hasard } from "./hasard";

const motifs = [
  { id: "hongrie", nom: "Point de Hongrie", perte: 15, t: "Une ligne nette guide le regard vers la fenêtre. Très élégant dans une pièce longue ou une enfilade." },
  { id: "rompu", nom: "Bâtons rompus", perte: 12, t: "Les bouts se croisent en escalier. Plus simple à poser, il remplit la pièce sans imposer de direction." },
  { id: "versailles", nom: "Versailles", perte: 10, t: "Des panneaux d’un mètre, assemblés à l’avance. Il demande une grande pièce et un support parfait." },
  { id: "anglaise", nom: "À l’anglaise", perte: 5, t: "Des lames droites à joints décalés. Le plus calme, et le moins de chutes." },
] as const;
const chenes = [{ id: "clair", nom: "Chêne clair", c: "#d9b585" }, { id: "miel", nom: "Chêne miel", c: "#bf8a4e" }, { id: "fume", nom: "Chêne fumé", c: "#6e4c33" }] as const;
const R = Math.SQRT1_2;

export default function MotifParquet() {
  const [m, setM] = useState<(typeof motifs)[number]["id"]>("hongrie"), [c, setC] = useState<(typeof chenes)[number]["id"]>("clair"), [l, setL] = useState(9);
  const q = motifs.find((x) => x.id === m)!, b = chenes.find((x) => x.id === c)!, w = l * 2.1, teinte = (i: number) => ({ filter: `brightness(${(0.88 + hasard(i) * 0.22).toFixed(3)})` });
  const pieces: React.ReactNode[] = [];
  if (m === "hongrie") { const C = Math.round(w * 4.4), v = w * 1.414; for (let j = 0; j * C < 680; j++) for (let i = -Math.ceil(C / v) - 1; i * v < 470; i++) { const a = j % 2 ? 0 : C, z = j % 2 ? C : 0, x = j * C, y = i * v; pieces.push(<path key={`${j}/${i}`} d={`M${x} ${y + a}L${x + C} ${y + z}v${v}L${x} ${y + a + v}Z`} style={teinte(j * 53 + i + 90)} />); } }
  if (m === "rompu") { const n = 5, N = Math.ceil(620 / w); for (let k = -N; k <= N; k++) for (let i = -6; i <= 6; i++) { for (const [x, y, a, d] of [[k + 2 * n * i, k, n, 1], [k, k - 2 * n + 1 + 2 * n * i, 1, n]]) { const cx = (x + a / 2) * w, cy = (y + d / 2) * w, X = (cx - cy) * R, Y = (cx + cy) * R; if (Math.abs(X) < 340 + n * w && Math.abs(Y) < 230 + n * w) pieces.push(<rect key={`${a}/${k}/${i}`} x={x * w} y={y * w} width={a * w} height={d * w} style={teinte(k * 31 + i * 7 + d * 400 + 900)} />); } } }
  if (m === "versailles") { const P = 226, f = w * 0.95, s = (P - 2 * f) / 4; for (let X = 0; X < 3; X++) for (let Y = 0; Y < 3; Y++) { const x = 1 + X * P, y = 2 + Y * P, k = X * 40 + Y * 90; pieces.push(<g key={`${X}/${Y}`}><svg x={x + f} y={y + f} width={P - 2 * f} height={P - 2 * f} viewBox={`0 0 ${P - 2 * f} ${P - 2 * f}`}><rect width={P} height={P} /><g transform={`rotate(45 ${(P - 2 * f) / 2} ${(P - 2 * f) / 2})`}>{Array.from({ length: 9 }, (_, i) => Array.from({ length: 9 }, (_, j) => { const g = s * 1.414 * 0.75, a = (i - 2.7) * g, o = (j - 2.7) * g; return (i + j) % 2 ? <g key={`${i}${j}`}><rect x={a} y={o} width={g} height={g / 2} style={teinte(i * 9 + j + k)} /><rect x={a} y={o + g / 2} width={g} height={g / 2} style={teinte(i * 9 + j + k + 200)} /></g> : <g key={`${i}${j}`}><rect x={a} y={o} width={g / 2} height={g} style={teinte(i * 11 + j + k)} /><rect x={a + g / 2} y={o} width={g / 2} height={g} style={teinte(i * 11 + j + k + 300)} /></g>; }))}</g></svg><path d={`M${x} ${y}h${P - f}v${f}h-${P - f}z`} style={teinte(k + 1)} /><path d={`M${x + P - f} ${y}h${f}v${P - f}h-${f}z`} style={teinte(k + 2)} /><path d={`M${x + f} ${y + P - f}h${P - f}v${f}h-${P - f}z`} style={teinte(k + 3)} /><path d={`M${x} ${y + f}h${f}v${P - f}h-${f}z`} style={teinte(k + 4)} /></g>); } }
  if (m === "anglaise") for (let i = 0; i * w < 460; i++) for (let j = -1; j < 4; j++) pieces.push(<rect key={`${i}/${j}`} x={j * 250 + hasard(i + 40) * 240} y={i * w} width="250" height={w} style={teinte(i * 5 + j + 300)} />);
  return (
    <Banc dit={`${q.nom} en ${b.nom.toLowerCase()}, lames de ${l} cm.`} titre={`${q.perte} % de chutes`} texte={<>{q.t} {l > 13 && m !== "anglaise" ? "Avec des lames si larges, gardez ce motif pour une pièce de plus de 30 m²." : l < 8 ? "Des lames fines donnent un sol plus animé, comme dans les appartements anciens." : ""}</>}
      message={`Parquet ${q.nom.toLowerCase()}, ${b.nom.toLowerCase()}, lames d’environ ${l} cm.`}
      vue={<g key={`${m}${l}`} fill={b.c} stroke="#3b2716" strokeOpacity="0.45" strokeWidth="1.1" style={{ animation: "paraitre 0.5s both" }}><rect width="680" height="460" stroke="none" />{m === "rompu" ? <g transform="translate(340 230) rotate(45)">{pieces}</g> : pieces}</g>}>
      <Choix legende="Le motif" options={motifs} valeur={m} choisir={setM} /><Choix legende="Le bois" options={chenes} valeur={c} choisir={setC} /><Curseur nom="Largeur des lames" valeur={l} min={6} max={16} affiche={`${l} cm`} changer={setL} />
    </Banc>
  );
}
