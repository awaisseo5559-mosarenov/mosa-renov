"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases, Choix, Curseur } from "@/components/Reglages";

const habitudes = [{ id: "bain", nom: "Des bains" }, { id: "matin", nom: "Tous le matin" }] as const;
const types = [{ id: "elec", nom: "Électrique" }, { id: "thermo", nom: "Thermodynamique" }] as const;
const tailles = [75, 100, 150, 200, 250, 300];

export default function TailleBallon() {
  const [n, setN] = useState(3), [h, setH] = useState<(typeof habitudes)[number]["id"][]>([]), [t, setT] = useState<(typeof types)[number]["id"]>("elec");
  const besoin = [0, 75, 100, 150, 200, 250, 300][n] + (h.includes("bain") ? 50 : 0) + (h.includes("matin") && n > 2 ? 25 : 0);
  const cible = t === "thermo" ? Math.max(200, besoin + 25) : besoin, L = tailles.find((x) => x >= cible) ?? 300, trop = cible > 300;
  const douches = Math.round((L * 1.6) / 45), H = 130 + L * 0.72, W = L > 200 ? 170 : 150, y = 420 - H, marche = Math.min(1, (n * 45 + (h.includes("bain") ? 100 : 0)) / (L * 1.6));
  return (
    <Banc dit={`${n} personnes : ballon de ${L} litres.`} titre={trop ? "300 litres, ou deux" : `${L} litres`} texte={<>De quoi prendre {douches} douches de cinq minutes avant la prochaine chauffe. {t === "thermo" ? (n < 3 ? "Pour une ou deux personnes, le thermodynamique met longtemps à se rembourser. À discuter." : "Il chauffe lentement : on prend une taille de plus que pour un modèle électrique.") : L <= 100 ? "Il existe aussi en version plate, pour un placard de trente centimètres." : "Prévoyez un mur solide : plein, il pèse plus que votre réfrigérateur et tout ce qu’il contient."}</>}
      message={`Chauffe-eau : ${n} personne${n > 1 ? "s" : ""}${h.includes("bain") ? ", des bains" : ""}, ballon ${types.find((x) => x.id === t)!.nom.toLowerCase()} d’environ ${L} litres.`}
      vue={<>
        <defs><linearGradient id="chaud" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#d9693c" /><stop offset="0.55" stopColor="#e6a06d" /><stop offset="1" stopColor="#8fb9d6" /></linearGradient></defs>
        <path d="M0 428H680" stroke="#b98f5b" strokeWidth="14" />
        {t === "thermo" && <g style={{ animation: "paraitre 0.4s both" }}><rect className="va" x={190 - W / 2} y={y - 62} width={W} height="58" rx="12" fill="#dfe5e7" stroke="#1c3f94" strokeWidth="2.5" /><circle className="va" cx="190" cy={y - 33} r="20" fill="#fff" stroke="#1c3f94" strokeWidth="2" /><path d={`M190 ${y - 52}V${y - 14}M171 ${y - 33}H209`} stroke="#1c3f94" strokeWidth="5" style={{ transformOrigin: `190px ${y - 33}px`, animation: "roue 1.6s linear infinite" }} /><path d={`M30 ${y - 33}H92`} stroke="#d9693c" strokeWidth="4" strokeDasharray="8 8" style={{ animation: "courant 1.6s linear infinite" }} /><path d={`M288 ${y - 33}H350`} stroke="#4f8fc0" strokeWidth="4" strokeDasharray="8 8" style={{ animation: "courant 1.6s linear infinite" }} /></g>}
        <rect className="va" x={190 - W / 2} y={y} width={W} height={H} rx="34" fill="#fff" stroke="#1c3f94" strokeWidth="3" /><rect className="va" x={190 - W / 2 + 12} y={y + 12} width={W - 24} height={H - 24} rx="24" fill="url(#chaud)" /><text className="c b" x="190" y={y + H / 2 + 8} style={{ fontSize: 26 }}>{L} l</text>
        {Array.from({ length: n }, (_, i) => { const x = 372 + (i % 3) * 92, yy = i < 3 ? 190 : 398; return <g key={i} style={{ animation: `paraitre 0.3s ${i * 0.05}s both` }}><circle cx={x} cy={yy - 88} r="16" fill="#1c3f94" /><path d={`M${x - 22} ${yy - 14}V${yy - 48}Q${x - 22} ${yy - 66} ${x} ${yy - 66}Q${x + 22} ${yy - 66} ${x + 22} ${yy - 48}V${yy - 14}Z`} fill="#1c3f94" />{[-12, 0, 12].map((d) => <path key={d} d={`M${x + d} ${yy - 126}V${yy - 108}`} stroke="#5fa3d4" strokeWidth="3" strokeLinecap="round" />)}</g>; })}
        <rect x="352" y="206" width="0" height="0" /><text x="352" y="250" className="g">Utilisé chaque jour</text><rect x="352" y="262" width="260" height="16" fill="#dfe5e7" /><rect className="va" x="352" y="262" width={260 * marche} height="16" fill="#d9693c" />
      </>}>
      <Curseur nom="À la maison" valeur={n} min={1} max={6} affiche={n === 1 ? "Une personne" : n === 6 ? "6 ou plus" : `${n} personnes`} changer={setN} />
      <Cases legende="Et vos habitudes" options={habitudes} valeurs={h} changer={setH} /><Choix legende="Le type de ballon" options={types} valeur={t} choisir={setT} />
    </Banc>
  );
}
