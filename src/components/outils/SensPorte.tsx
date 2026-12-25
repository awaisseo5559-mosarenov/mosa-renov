"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const types = [{ id: "battante", nom: "Battante" }, { id: "rail", nom: "Coulissante sur rail" }, { id: "mur", nom: "Coulissante dans le mur" }] as const;
const gonds = [{ id: "g", nom: "Côté du coin" }, { id: "d", nom: "Côté de la pièce" }] as const;
const sens = [{ id: "in", nom: "Vers la pièce" }, { id: "out", nom: "Vers le couloir" }] as const;

export default function SensPorte() {
  const [t, setT] = useState<(typeof types)[number]["id"]>("battante"), [c, setC] = useState<"g" | "d">("d"), [s, setS] = useState<"in" | "out">("in"), [w, setW] = useState(83);
  const k = 1.5, x0 = 112, y0 = 330, l = w * k, x1 = x0 + l, bat = t === "battante", pivot = c === "g" ? x0 : x1, autre = c === "g" ? x1 : x0, dir = s === "in" ? -1 : 1, bout = y0 + dir * l, aire = (Math.PI * w * w) / 40000, horaire = (c === "g") === (s === "in") ? 1 : 0;
  const bien = bat ? c === "g" && s === "in" : true;
  const inter = bat ? (c === "g" ? x1 + 20 : x0 - 26) : x0 - 26;
  const [titre, texte] = t === "mur" ? ["Un mètre carré libéré", `La porte disparaît. Rien ne gêne, ni devant ni derrière. Il faut ${fr((w * 2 + 10) / 100, 2)} m de mur libre, sans prise ni tuyau.`] : t === "rail" ? ["Rien à casser", `Elle glisse devant le mur. Ce pan de ${w} cm ne reçoit ni meuble ni tableau, et un filet d’air passe autour.`]
    : s === "out" ? ["À garder pour les toilettes", "Dans le couloir, on la prend dans l’épaule. Mais dans une très petite pièce, elle permet de secourir quelqu’un."] : c === "g" ? ["Le bon sens", `Elle se range contre le mur du coin. On entre en voyant toute la pièce, et l’interrupteur est sous la main.`] : ["Elle coupe la pièce", "Il faut la contourner pour entrer, et l’interrupteur se retrouve derrière le battant. Changez les gonds de côté."];
  return (
    <Banc dit={`Plan d’une chambre. ${titre}.`} titre={titre} texte={texte} message={`Porte ${types.find((x) => x.id === t)!.nom.toLowerCase()}, ${w} cm.`}
      vue={<>
        <rect x="80" y="40" width="530" height="290" fill="#f8f1e2" /><rect x="24" y="338" width="632" height="96" fill="#e2e7e8" /><text className="g" x="520" y="394">Couloir</text>
        <path d="M80 330V40H610V330" fill="none" stroke="#0f1b2d" strokeWidth="9" /><path d={`M76 334H${x0}M${x1} 334H614`} stroke="#0f1b2d" strokeWidth="9" /><path d="M300 40H420" stroke="#fff" strokeWidth="9" /><path d="M300 40H420" stroke="#6db2d8" strokeWidth="3" />
        <g><rect x="450" y="92" width="152" height="130" fill="#fff" stroke="#8fa0ab" strokeWidth="2" /><rect x="562" y="102" width="32" height="50" rx="5" fill="#dfe5e6" /><rect x="562" y="162" width="32" height="50" rx="5" fill="#dfe5e6" /><rect x="450" y="92" width="76" height="130" fill="#8fa399" /><rect x="400" y="290" width="200" height="34" fill="#c9924e" /><text className="c" x="500" y="312" style={{ fontSize: 13 }}>Placard</text></g>
        {bat ? <g key={`${c}${s}`} style={{ animation: "paraitre 0.45s both" }}><path d={`M${pivot} ${y0}V${bout}A${l} ${l} 0 0 ${horaire} ${autre} ${y0}Z`} fill={bien ? "#3f8f6b" : "#c2452d"} opacity="0.2" /><path d={`M${pivot} ${bout}A${l} ${l} 0 0 ${horaire} ${autre} ${y0}`} fill="none" stroke={bien ? "#3f8f6b" : "#c2452d"} strokeWidth="2" strokeDasharray="6 5" /><rect x={pivot - 4} y={Math.min(y0, bout)} width="8" height={l} fill="#1c3f94" /></g>
          : <g key={t} style={{ animation: "paraitre 0.45s both" }}><rect x={x1 + 2} y={t === "mur" ? 330 : 316} width={l} height="8" fill={t === "mur" ? "#8fb0ff" : "#1c3f94"} /><path d={`M${x1 - 24} ${300}H${x0 + 28}m10 -8l-10 8l10 8`} fill="none" stroke="#1c3f94" strokeWidth="2.5" /></g>}
        <path d={`M${x0 + l / 2} 416V${s === "in" || !bat ? 356 : 420}`} stroke="#0f1b2d" strokeWidth="3" strokeDasharray="3 6" /><circle cx={x0 + l / 2} cy="418" r="11" fill="#0f1b2d" />
        <g transform={`translate(${inter} 312)`}><circle r="11" fill="#fff" stroke="#c9924e" strokeWidth="3" /><path d="M-1 -6l-4 7h5l-1 6l5 -8h-5z" fill="#c9924e" /></g>
        {bat && <text className="c" x={x0 + l / 2} y={s === "in" ? y0 - l - 14 : y0 + l + 24 > 430 ? 356 : y0 + l + 24}>{fr(aire, 2)} m² balayés</text>}
      </>}>
      <Choix legende="Le type de porte" options={types} valeur={t} choisir={setT} />{bat && <><Choix legende="Les gonds" options={gonds} valeur={c} choisir={setC} /><Choix legende="Elle s’ouvre" options={sens} valeur={s} choisir={setS} /></>}<Curseur nom="Largeur de la porte" valeur={w} min={63} max={93} pas={10} affiche={`${w} cm`} changer={setW} />
    </Banc>
  );
}
