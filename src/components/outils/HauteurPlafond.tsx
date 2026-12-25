"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases, Curseur, fr } from "@/components/Reglages";

const quoi = [{ id: "spots", nom: "Des spots", e: 3 }, { id: "laine", nom: "Une isolation", e: 6 }, { id: "gaine", nom: "Une gaine d’air", e: 11 }, { id: "bruit", nom: "Le bruit du dessus", e: 9 }] as const;

export default function HauteurPlafond() {
  const [h, setH] = useState(285), [v, setV] = useState<(typeof quoi)[number]["id"][]>(["spots"]);
  const d = Math.min(24, 6 + quoi.filter((x) => v.includes(x.id)).reduce((m, x) => m + x.e, 0)), r = h - d, k = 400 / 350, sol = 436, y0 = sol - h * k, y1 = sol - r * k, a = (i: (typeof quoi)[number]["id"]) => v.includes(i);
  const [titre, texte] = r < 220 ? ["Trop bas", "On passe sous la limite d’une pièce à vivre. Mieux vaut un coffre sur les bords, ou seulement le couloir."] : r < 240 ? ["Juste, mais possible", "On le sentira en levant les bras. Gardez le milieu de la pièce plus haut et ne baissez que les bords."] : r < 260 ? ["Une hauteur confortable", "La hauteur d’un appartement récent. Personne ne remarquera ce que le plafond cache."] : ["Il reste beaucoup d’air", "Vous avez de la marge. C’est le moment d’ajouter la laine : le plafond est déjà ouvert."];
  return (
    <Banc dit={`Plafond à ${h} cm, faux plafond de ${d} cm, reste ${r} cm.`} titre={titre} texte={`Le plafond descend de ${d} cm, il reste ${fr(r / 100, 2)} m. ${texte}`} message={`Faux plafond : hauteur actuelle ${fr(h / 100, 2)} m, environ ${d} cm à prévoir${v.length ? ` pour ${quoi.filter((x) => a(x.id)).map((x) => x.nom.toLowerCase()).join(", ")}` : ""}.`}
      vue={<>
        <rect className="va" x="50" y={y0} width="580" height={h * k} fill="#f8f5ee" /><rect className="va" x="30" y={y0 - 20} width="620" height="20" fill="#a9b0b1" /><rect x="30" y={sol} width="620" height="24" fill="#b98f5a" />
        <rect className="va" x="50" y={y0} width="580" height={d * k} fill="#e6eaec" />
        {a("laine") && Array.from({ length: 29 }, (_, i) => <path key={i} className="va" style={{ transform: `translateY(${y1 - 9}px)` }} d={`M${52 + i * 20} 0q5 -9 10 0t10 0`} fill="none" stroke="#e0b64c" strokeWidth="5" />)}
        {a("gaine") && <g className="va" style={{ transform: `translateY(${y0 + 11}px)` }}><rect x="60" y="-8" width="560" height="15" rx="7" fill="#c3cdd3" stroke="#8fa0ab" /></g>}
        {Array.from({ length: 6 }, (_, i) => <path key={i} className="va" d={`M${96 + i * 98} ${y0}V${y1}`} stroke={a("bruit") ? "#c2452d" : "#7f8b92"} strokeWidth={a("bruit") ? 4 : 2} strokeDasharray={a("bruit") ? "3 3" : "none"} />)}
        <rect className="va" x="50" y={y1 - 4} width="580" height="6" fill="#fff" stroke="#9aa6ac" strokeWidth="1" />
        {a("spots") && [150, 280, 410, 540].map((x) => <g key={x} className="va" style={{ transform: `translateY(${y1}px)` }}><path d={`M${x - 8} 2L${x - 62} 190H${x + 62}L${x + 8} 2Z`} fill="#ffdf9e" opacity="0.3" /><rect x={x - 10} y="-4" width="20" height="7" fill="#c9924e" /></g>)}
        <g fill="#1c3f94"><circle cx="340" cy={sol - 175 * k + 13} r="13" /><path d={`M318 ${sol - 142 * k}Q340 ${sol - 152 * k} 362 ${sol - 142 * k}L357 ${sol - 78 * k}H352L350 ${sol}H342L340 ${sol - 70 * k}L338 ${sol}H330L328 ${sol - 78 * k}H323Z`} /></g><text className="g" x="374" y={sol - 130}>1,75 m</text>
        <path className="cote va" d={`M596 ${y1 + 4}V${sol}`} style={{ stroke: "#1c3f94" }} /><rect x="556" y={sol - 190} width="80" height="32" fill={r < 220 ? "#c2452d" : r < 240 ? "#b5762c" : "#3f8f6b"} style={{ transition: "fill 0.3s" }} /><text className="c b" x="596" y={sol - 168}>{fr(r / 100, 2)} m</text>
      </>}>
      <Curseur nom="Hauteur actuelle" valeur={h} min={225} max={350} affiche={`${fr(h / 100, 2)} m`} changer={setH} /><Cases legende="Là-haut, je veux cacher" options={quoi} valeurs={v} changer={setV} />
    </Banc>
  );
}
