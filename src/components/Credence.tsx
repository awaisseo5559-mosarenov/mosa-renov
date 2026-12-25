"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Choix, Curseur, fr } from "@/components/Reglages";

const formats = [
  { id: "metro", nom: "Métro 7,5 × 15", l: 15, h: 7.5, j: 0.3 }, { id: "zellige", nom: "Zellige 10 × 10", l: 10, h: 10, j: 0.15 },
  { id: "ciment", nom: "Carreau 20 × 20", l: 20, h: 20, j: 0.2 }, { id: "fin", nom: "Fin 5 × 25", l: 25, h: 5, j: 0.25 }, { id: "grand", nom: "Grand 30 × 60", l: 60, h: 30, j: 0.2 },
] as const;
const poses = [{ id: "droite", nom: "Droite" }, { id: "decalee", nom: "Décalée" }, { id: "verticale", nom: "Debout" }, { id: "diagonale", nom: "En diagonale" }] as const;
const teintes = [{ id: "#f3f1ea", nom: "Blanc" }, { id: "#47705a", nom: "Vert" }, { id: "#c57a56", nom: "Terre cuite" }, { id: "#2d4a73", nom: "Bleu nuit" }, { id: "#d8b98a", nom: "Miel" }] as const;
const joints = [{ id: "#dcd9d0", nom: "Clair" }, { id: "#9a9890", nom: "Gris" }, { id: "#2b2d30", nom: "Foncé" }] as const;
const E = 3.6, OMBRES = [0, 0.07, 0.02, 0.12, 0.05, 0.1, 0.03, 0.14, 0.08, 0.01, 0.11, 0.04, 0.13, 0.06, 0.09, 0.02];

/** Le mur de crédence, à l'échelle (1 cm = 3,6). Le motif est un bloc de 4 × 4 carreaux. */
export default function Credence() {
  const [f, setF] = useState<(typeof formats)[number]["id"]>("zellige");
  const [p, setP] = useState<(typeof poses)[number]["id"]>("droite");
  const [t, setT] = useState<(typeof teintes)[number]["id"]>("#47705a");
  const [j, setJ] = useState<(typeof joints)[number]["id"]>("#dcd9d0");
  const [m, setM] = useState(30);
  const c = formats.find((x) => x.id === f)!;
  const debout = p === "verticale", l = (debout ? c.h : c.l) * E, h = (debout ? c.l : c.h) * E, g = c.j * E;
  const surface = (m / 10) * 0.6, perte = p === "diagonale" ? 1.15 : 1.1;
  const nombre = Math.ceil((surface * 10000 * perte) / (c.l * c.h));
  const vif = f === "zellige" ? 1.6 : f === "grand" ? 0.25 : 0.7;
  const nomPose = poses.find((x) => x.id === p)!.nom.toLowerCase(), nomTeinte = teintes.find((x) => x.id === t)!.nom.toLowerCase();
  return (
    <div className="planbain credence">
      <div className="planbain-vue">
        <svg viewBox="0 0 660 470" role="img" aria-label={`Crédence : ${c.nom}, pose ${nomPose}, ${nomTeinte}.`}>
          <defs>
            <pattern id="cred" width={l * 4} height={h * 4} patternUnits="userSpaceOnUse" patternTransform={`translate(0 326)${p === "diagonale" ? " rotate(45)" : ""}`}>
              <rect width={l * 4} height={h * 4} fill={j} />
              {OMBRES.map((o, i) => {
                const r = Math.floor(i / 4), d = p === "decalee" && r % 2 ? l / 2 : 0, x = (i % 4) * l + d;
                return [x, ...(d && i % 4 === 3 ? [x - l * 4] : [])].map((X) => <g key={`${i}${X}`} transform={`translate(${X + g / 2} ${r * h + g / 2})`}><rect width={l - g} height={h - g} fill={t} rx={f === "zellige" ? 1.5 : 0.5} /><rect width={l - g} height={h - g} fill={i % 3 ? "#000" : "#fff"} opacity={o * vif} /></g>);
              })}
            </pattern>
          </defs>
          <rect className="cr-mur" width="660" height="470" /><rect className="cr-motif" y="110" width="660" height="216" fill="url(#cred)" />
          <path className="cr-meuble" d="M0 0H230V110H0ZM430 0H660V110H430ZM115 0V110M545 0V110" /><path className="cr-hotte" d="M278 0h104v74H278ZM246 74h168l10 22H236Z" />
          <rect className="cr-plan" y="326" width="660" height="16" /><path className="cr-meuble" d="M0 342H660V470H0ZM165 342V470M330 342V470M495 342V470" /><path className="cr-trait" d="M70 372h26M235 372h26M400 372h26M565 372h26" />
          <rect className="cr-plaque" x="255" y="320" width="150" height="7" /><path className="cr-casserole" d="M286 320v-38h66v38ZM352 290h44M284 282h70" />
          <path className="cr-plante" d="M570 326l-6-40h44l-6 40ZM586 286c-4-30-26-34-30-52 22 4 30 20 32 34 2-24 14-40 34-44-2 26-20 34-30 62" />
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        <Choix legende="Le carreau" options={formats} valeur={f} choisir={setF} />
        <Choix legende="La pose" options={poses} valeur={p} choisir={setP} />
        <Choix legende="La couleur" options={teintes} valeur={t} choisir={setT} />
        <Choix legende="Le joint" options={joints} valeur={j} choisir={setJ} />
        <Curseur nom="Longueur du mur" valeur={m} min={10} max={70} affiche={`${fr(m / 10)} m`} changer={setM} />
        <div className="pb-verdict" aria-live="polite"><strong key={nombre}>{`${nombre} carreaux à prévoir`}</strong><p key={surface}>{`Pour ${fr(surface, 1)} m² de mur, coupes comprises.`}</p></div>
        <Joindre message={`Crédence : ${c.nom} cm, pose ${nomPose}, ${nomTeinte}, ${fr(m / 10)} m de long, environ ${nombre} carreaux.`}>Joindre ce mur à ma demande</Joindre>
      </form>
    </div>
  );
}
