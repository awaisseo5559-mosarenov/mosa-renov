"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix } from "@/components/Reglages";

const teintes = [{ id: "sauge", nom: "Sauge", f: "#5d7a6b", m: "#93a894", c: "#dfe5da" }, { id: "nuit", nom: "Bleu nuit", f: "#22365a", m: "#7288ab", c: "#dde3ec" }, { id: "brique", nom: "Brique", f: "#8d4a37", m: "#c08a74", c: "#f0e0d6" }, { id: "gris", nom: "Gris perle", f: "#62666a", m: "#a3a6a5", c: "#e6e6e2" }] as const;
const B = "#f8f7f2";
/** mur, moulure du haut, panneau du bas, moulure du bas, porte, plinthe */
const schemas = [
  { id: "blanc", nom: "Moulures blanches", titre: "Le contraste classique", texte: "Le mur prend la couleur, le dessin ressort en blanc. Il faut des moulures en bon état, car on ne voit qu’elles.", c: (t: T) => [t.m, B, B, B, B, B] },
  { id: "ton", nom: "Tout pareil", titre: "Calme et actuel", texte: "Mur, moulures, porte, plinthe : une seule teinte. Seules les ombres dessinent. C’est aussi la version la plus rapide à peindre.", c: (t: T) => [t.m, t.m, t.m, t.m, t.m, t.m] },
  { id: "bas", nom: "Le bas foncé", titre: "Pratique et élégant", texte: "Le soubassement encaisse les chaises et les mains. Le haut reste clair et garde la lumière.", c: (t: T) => [t.c, t.c, t.f, t.f, t.f, t.f] },
  { id: "rechampi", nom: "Moulures soulignées", titre: "Le goût du détail", texte: "Un mur clair, les moulures un ton au-dessus. On disait rechampir. C’est long, à faire sur un seul mur ou une seule pièce.", c: (t: T) => [t.c, t.m, t.c, t.m, t.c, B] },
  { id: "fonce", nom: "Tout foncé", titre: "Le cocon", texte: "Un bureau, une salle à manger, une chambre. Le mur doit être parfait, car le foncé ne pardonne rien.", c: (t: T) => [t.f, t.f, t.f, t.f, t.f, t.f] },
] as const;
type T = (typeof teintes)[number];

const Cadre = ({ x, y, l, h, c }: { x: number; y: number; l: number; h: number; c: string }) => <g><rect x={x} y={y} width={l} height={h} fill="none" stroke="rgb(0 0 0 / 0.3)" strokeWidth="9" /><rect className="va" x={x} y={y} width={l} height={h} fill="none" stroke={c} strokeWidth="6" style={{ transition: "stroke 0.35s" }} /><path d={`M${x - 4} ${y + h + 4}V${y - 4}H${x + l + 4}`} fill="none" stroke="#fff" strokeWidth="1.6" opacity="0.55" /></g>;

export default function CouleursBoiseries() {
  const [t, setT] = useState<T["id"]>("sauge"), [s, setS] = useState<(typeof schemas)[number]["id"]>("blanc");
  const te = teintes.find((x) => x.id === t)!, sc = schemas.find((x) => x.id === s)!, [mur, mh, bas, mb, porte, pl] = sc.c(te);
  return (
    <Banc dit={`Mur mouluré en ${te.nom.toLowerCase()}, ${sc.nom.toLowerCase()}.`} titre={sc.titre} texte={sc.texte} message={`Boiseries : teinte ${te.nom.toLowerCase()}, mise en couleur « ${sc.nom.toLowerCase()} ».`}
      vue={<>
        <rect className="va" width="680" height="400" fill={mur} /><rect width="680" height="30" fill={B} /><path d="M0 30H680M0 38H680" stroke="rgb(0 0 0 / 0.18)" strokeWidth="2" /><rect className="va" y="30" width="680" height="8" fill={mh} />
        <rect className="va" y="268" width="680" height="140" fill={bas} /><rect className="va" y="258" width="680" height="13" fill={mb} /><path d="M0 271H680" stroke="rgb(0 0 0 / 0.28)" strokeWidth="2.5" /><path d="M0 258H680" stroke="#fff" strokeWidth="1.5" opacity="0.6" />
        <Cadre x={34} y={70} l={150} h={160} c={mh} /><Cadre x={222} y={70} l={150} h={160} c={mh} /><Cadre x={34} y={296} l={150} h={78} c={mb} /><Cadre x={222} y={296} l={150} h={78} c={mb} /><Cadre x={616} y={70} l={90} h={160} c={mh} /><Cadre x={616} y={296} l={90} h={78} c={mb} />
        <rect className="va" y="404" width="680" height="26" fill={pl} /><path d="M0 404H680" stroke="rgb(0 0 0 / 0.28)" strokeWidth="2" />
        <rect x="408" y="72" width="172" height="358" fill="rgb(0 0 0 / 0.3)" /><rect className="va" x="412" y="76" width="164" height="354" fill={pl} /><rect x="426" y="90" width="136" height="340" fill="rgb(0 0 0 / 0.35)" /><rect className="va" x="428" y="92" width="132" height="338" fill={porte} />
        <Cadre x={448} y={112} l={92} h={130} c={porte} /><Cadre x={448} y={272} l={92} h={136} c={porte} /><circle cx="440" cy="258" r="6" fill="#c9924e" />
        <rect y="430" width="680" height="30" fill="#b98f5b" /><path d="M90 430L70 460M220 430L206 460M350 430L344 460M480 430L484 460M610 430L624 460" stroke="#94703f" strokeWidth="1.5" />
      </>}>
      <Choix legende="La teinte" options={teintes} valeur={t} choisir={setT} /><Choix legende="La mise en couleur" options={schemas} valeur={s} choisir={setS} />
    </Banc>
  );
}
