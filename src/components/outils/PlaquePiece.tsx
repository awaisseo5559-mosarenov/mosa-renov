"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix } from "@/components/Reglages";

const plaques = {
  std: { nom: "Standard", c: "#e8e6df", t: "Grise ou ivoire, treize millimètres. Elle convient partout où il ne se passe rien de spécial." },
  eau: { nom: "Hydrofuge", c: "#9cc5b4", t: "Verte, traitée contre l’eau. Dans la douche, elle reçoit en plus une étanchéité avant le carrelage." },
  son: { nom: "Acoustique", c: "#9db4d6", t: "Plus dense, avec une laine souple derrière. Deux épaisseurs si la télévision est de l’autre côté." },
  dur: { nom: "Haute dureté", c: "#e0bd8e", t: "Elle encaisse les coups de valise et porte une étagère sans cheville spéciale." },
  feu: { nom: "Coupe-feu", c: "#dd9a8d", t: "Rose, renforcée de fibres. Entre un garage ou une chaufferie et la maison, ce n’est pas un luxe." },
} as const;
const pieces = [
  { id: "salon", nom: "Salon", p: "son", d: "M230 30H470V230H230Z", x: 350, y: 120 }, { id: "chambre", nom: "Chambre", p: "son", d: "M30 30H230V230H30Z", x: 130, y: 120 },
  { id: "bain", nom: "Salle de bain", p: "eau", d: "M30 290H190V430H30Z", x: 110, y: 360 }, { id: "couloir", nom: "Couloir", p: "dur", d: "M30 230H470V290H30Z", x: 250, y: 266 },
  { id: "cuisine", nom: "Cuisine", p: "eau", d: "M190 290H470V430H190Z", x: 330, y: 360 }, { id: "bureau", nom: "Bureau", p: "std", d: "M470 30H650V230H470Z", x: 560, y: 120 }, { id: "garage", nom: "Garage", p: "feu", d: "M470 230H650V430H470Z", x: 560, y: 330 },
] as const;

export default function PlaquePiece() {
  const [p, setP] = useState<(typeof pieces)[number]["id"]>("bain"), q = pieces.find((x) => x.id === p)!, a = plaques[q.p];
  return (
    <Banc dit={`${q.nom} : plaque ${a.nom.toLowerCase()}.`} titre={`Plaque ${a.nom.toLowerCase()}`} texte={a.t} message={`Placo : travaux dans ${q.nom.toLowerCase()}, plaque ${a.nom.toLowerCase()} à prévoir.`}
      vue={<>
        {pieces.map((x) => <g key={x.id} onClick={() => setP(x.id)} style={{ cursor: "pointer" }}><path d={x.d} fill={plaques[x.p].c} opacity={x.id === p ? 1 : 0.42} style={{ transition: "opacity 0.35s" }} /><text className="c" x={x.x} y={x.y}>{x.nom}</text><text className="c g" x={x.x} y={x.y + 20} style={{ fontSize: 13 }} opacity={x.id === p ? 1 : 0}>{plaques[x.p].nom}</text></g>)}
        <path d="M30 30H650V430H30ZM230 30V100M230 150V230M470 30V110M470 160V230M30 230H60M110 230H300M360 230H520M570 230H650M30 290H90M140 290H260M320 290H470V430M190 290V430M470 230V290" fill="none" stroke="#1c3f94" strokeWidth="7" strokeLinecap="square" pointerEvents="none" />
        <path key={p} d={q.d} fill="none" stroke="#c9924e" strokeWidth="7" style={{ animation: "paraitre 0.4s both" }} pointerEvents="none" />
      </>}>
      <Choix legende="La pièce" options={pieces} valeur={p} choisir={setP} />
    </Banc>
  );
}
