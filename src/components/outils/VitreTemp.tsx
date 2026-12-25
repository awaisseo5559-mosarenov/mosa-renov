"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";
import { hasard } from "@/components/outils/hasard";

const verres = [{ id: "simple", nom: "Simple vitrage", u: 5.8, n: 1, gaz: 0 }, { id: "ancien", nom: "Double des années 1980", u: 2.8, n: 2, gaz: 14 }, { id: "double", nom: "Double récent", u: 1.1, n: 2, gaz: 22 }, { id: "triple", nom: "Triple", u: 0.6, n: 3, gaz: 22 }] as const;

export default function VitreTemp() {
  const [te, setTe] = useState(0), [v, setV] = useState<(typeof verres)[number]["id"]>("simple");
  const g = verres.find((x) => x.id === v)!, ts = 20 - g.u * 0.13 * (20 - te), buee = ts < 9.3, perte = g.u / 5.8;
  const total = g.n * 7 + (g.n - 1) * g.gaz, xv = 300 - total / 2, chaud = Math.min(1, Math.max(0, (ts - 2) / 16)), teinte = `rgb(${Math.round(96 + chaud * 150)} ${Math.round(150 + chaud * 62)} ${Math.round(214 - chaud * 52)})`;
  const [titre, texte] = ts < 9.3 ? ["Froide, et couverte de buée", "Votre corps rayonne vers elle : vous avez froid même avec vingt degrés dans la pièce. L’eau coule sur le bois et l’abîme."]
    : ts < 14 ? ["On recule le fauteuil", "La vitre attire encore la chaleur du corps. Un rideau épais aide le soir, pas la journée."]
    : ts < 17 ? ["Confortable", "On peut lire à côté sans gilet. Le cadre et la pose comptent maintenant autant que le verre."] : ["Presque comme un mur", v === "triple" ? "On ne sent plus la fenêtre. Mais le triple pèse lourd et laisse entrer un peu moins de soleil." : "Le radiateur sous la fenêtre n’a presque plus rien à compenser."];
  return (
    <Banc dit={`Vitre à ${fr(ts)} degrés à l’intérieur.`} titre={titre} texte={texte} message={`Fenêtres à remplacer, vitrage actuel ou envisagé : ${g.nom.toLowerCase()}.`}
      vue={<>
        <rect x="24" y="30" width="276" height="390" fill={te < 3 ? "#c4d4e2" : "#d9e6ea"} style={{ transition: "fill 0.4s" }} /><rect x="300" y="30" width="356" height="390" fill="#f8f1e2" />
        {te <= 2 && Array.from({ length: 26 }, (_, i) => <circle key={i} cx={34 + hasard(i + 5) * 236} cy="40" r={1.8 + hasard(i + 40) * 2.2} fill="#fff" style={{ animation: `neige ${3 + hasard(i + 9) * 3}s -${hasard(i + 70) * 5}s linear infinite` }} />)}
        <rect x="24" y="420" width="632" height="18" fill="#b98f5a" /><rect x="262" y="30" width="76" height="44" fill="#b9ab92" /><rect x="262" y="346" width="76" height="74" fill="#b9ab92" /><rect x="272" y="74" width="56" height="18" fill="#8d6738" /><rect x="272" y="328" width="56" height="18" fill="#8d6738" />
        <rect x="338" y="92" width="130" height="236" fill={teinte} opacity="0.42" style={{ transition: "fill 0.5s" }} />
        <rect x={xv} y="92" width={total} height="236" fill="#eaf3f7" />{Array.from({ length: g.n }, (_, i) => <rect key={i} x={xv + i * (7 + g.gaz)} y="92" width="7" height="236" fill={i === g.n - 1 ? teinte : "#6db2d8"} stroke="#3f7fa6" strokeWidth="0.8" />)}
        {buee && Array.from({ length: 15 }, (_, i) => <ellipse key={i} cx={xv + total + 3 + hasard(i + 2) * 3} cy={104 + i * 15} rx="2.4" ry={3 + hasard(i + 30) * 3} fill="#5d9fc7" />)}
        {[0, 1, 2].map((i) => <path key={i} d={`M${470 - i * 4} ${176 + i * 44}q-12 -9 -24 0t-24 0t-24 0t-24 0`} fill="none" stroke="#c2452d" strokeWidth={1 + perte * 6} opacity={0.35 + perte * 0.5} strokeDasharray="8 4" style={{ animation: `courant ${1.2 + (1 - perte) * 4}s linear infinite`, transition: "stroke-width 0.4s" }} />)}
        <path d="M520 420V318Q520 300 538 300H546V366H612V300H618Q634 300 634 318V420H616V396H538V420Z" fill="#8fa399" /><g fill="#1c3f94"><circle cx="566" cy="216" r="20" /><path d="M540 366V262Q542 242 566 242Q592 242 592 264V332L524 344L520 418H504L508 332Q510 322 520 320L560 310V366Z" /></g><path d="M548 282L508 296V284L486 276V262L512 270L546 262Z" fill="#33475c" /><path d="M488 250l22 10v20l-22 -10zM510 260l20 -12v20l-20 12z" fill="#fff" stroke="#33475c" strokeWidth="1.5" />
        <text className="c t" x="140" y="236">{te} °C</text><text className="c g" x="140" y="262">dehors</text><g transform="translate(398 130)"><rect x="-46" y="-26" width="92" height="36" fill="#fff" stroke="#1c3f94" strokeWidth="2" /><text className="c" y="-2" style={{ fontSize: 20, fontWeight: 700 }}>{fr(ts)} °C</text></g><text className="f" x="640" y="62">La pièce, 20 °C</text>
      </>}>
      <Curseur nom="Dehors, il fait" valeur={te} min={-10} max={14} affiche={`${te} °C`} changer={setTe} /><Choix legende="Le verre" options={verres} valeur={v} choisir={setV} />
    </Banc>
  );
}
