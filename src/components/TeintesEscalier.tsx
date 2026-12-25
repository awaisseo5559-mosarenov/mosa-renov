"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Choix } from "@/components/Reglages";

const bas = [{ id: "#5b7263", nom: "Vert de gris" }, { id: "#8a5a44", nom: "Terre brûlée" }, { id: "#3d4f6b", nom: "Bleu ardoise" }, { id: "#b9a88d", nom: "Pierre" }] as const;
const haut = [{ id: "#f2ead9", nom: "Crème" }, { id: "#e3e7e2", nom: "Gris clair" }, { id: "#efd9c4", nom: "Rosé" }] as const;
const tapis = [{ id: "#8c2b2b", nom: "Rouge sombre" }, { id: "#2f4a3c", nom: "Vert profond" }, { id: "#c9a15a", nom: "Ocre" }, { id: "", nom: "Bois nu" }] as const;
const lumieres = [{ id: "avant", nom: "Une ampoule" }, { id: "apres", nom: "Des appliques" }] as const;
const N = 9, LM = 44, HM = 25, X0 = 150, Y0 = 440;

/** Une volée d'escalier vue de face, avec ses teintes et sa lumière. */
export default function TeintesEscalier() {
  const [b, setB] = useState<(typeof bas)[number]["id"]>("#5b7263");
  const [h, setH] = useState<(typeof haut)[number]["id"]>("#f2ead9");
  const [t, setT] = useState<(typeof tapis)[number]["id"]>("#8c2b2b");
  const [l, setL] = useState<(typeof lumieres)[number]["id"]>("apres");
  const x = (i: number) => X0 + i * LM, y = (i: number) => Y0 - i * HM, H = 112;
  const fin = x(N), yFin = y(N);
  const marches = `M${X0} ${Y0}` + Array.from({ length: N }, (_, i) => `V${y(i + 1)}H${x(i + 1)}`).join("");
  const nom = <T extends { id: string; nom: string }>(a: readonly T[], id: string) => a.find((z) => z.id === id)!.nom.toLowerCase();
  return (
    <div className="planbain teintes">
      <div className="planbain-vue">
        <svg viewBox="0 0 680 500" role="img" aria-label={`Cage d’escalier : bas ${nom(bas, b)}, haut ${nom(haut, h)}, ${t ? "tapis " + nom(tapis, t) : "bois nu"}, ${nom(lumieres, l)}.`}>
          <defs><radialGradient id="halo"><stop offset="0" stopColor="#ffe3a6" stopOpacity="0.95" /><stop offset="1" stopColor="#ffe3a6" stopOpacity="0" /></radialGradient></defs>
          <rect width="680" height="500" fill={h} className="te-teinte" />
          <path className="te-teinte" fill={b} d={`M0 ${Y0}V${Y0 - H}H${X0}L${fin} ${yFin - H}H680V${yFin}H${fin}L${X0} ${Y0}Z`} />
          <path className="te-filet" d={`M0 ${Y0 - H}H${X0}L${fin} ${yFin - H}H680`} />
          <path className="te-porte" d={`M586 ${yFin}V${yFin - 168}H654V${yFin}Z`} /><path className="te-moulure" d={`M594 ${yFin - 10}V${yFin - 76}H646V${yFin - 10}ZM594 ${yFin - 88}V${yFin - 158}H646V${yFin - 88}Z`} /><circle className="te-bouton" cx="594" cy={yFin - 82} r="4" />
          <path className="te-marches" d={`${marches}H680V500H0V${Y0}Z`} /><path className="te-nez" d={marches + "H680"} />
          <path d={marches + "H575"} fill="none" stroke={t || "transparent"} strokeWidth="11" className="te-tapis" transform="translate(5 4)" />
          {Array.from({ length: N * 2 }, (_, i) => <path key={i} className="te-barreau" d={`M${X0 + i * (LM / 2) + 10} ${(Y0 - Math.ceil((i + 1) / 2) * HM).toFixed(0)}v${-(82 + (i % 2 ? 0 : 11) - 4)}`} />)}
          <path className="te-rampe" d={`M${X0 - 6} ${Y0 - 112}L${fin} ${yFin - 92}H580`} /><circle className="te-bouton" cx={X0 - 8} cy={Y0 - 112} r="11" /><path className="te-poteau" d={`M${X0 - 8} ${Y0}V${Y0 - 102}`} />
          <g style={{ opacity: l === "apres" ? 1 : 0 }} className="te-lampes">{[[70, 190], [250, 132], [430, 52]].map(([a, c]) => <g key={a}><circle cx={a} cy={c} r="125" fill="url(#halo)" /><path className="te-applique" d={`M${a - 11} ${c + 13}l5-28h12l5 28Z`} /></g>)}</g>
          <rect className="te-nuit" width="680" height="500" style={{ opacity: l === "avant" ? 1 : 0 }} /><g style={{ opacity: l === "avant" ? 1 : 0 }} className="te-lampes"><circle cx="330" cy="46" r="105" fill="url(#halo)" /><path className="te-fil" d="M330 0V36" /><circle cx="330" cy="46" r="10" fill="#ffe9b8" /></g>
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        <Choix legende="Le bas des murs" options={bas} valeur={b} choisir={setB} />
        <Choix legende="Le haut des murs" options={haut} valeur={h} choisir={setH} />
        <Choix legende="Les marches" options={tapis} valeur={t} choisir={setT} />
        <Choix legende="La lumière" options={lumieres} valeur={l} choisir={setL} />
        <Joindre message={`Cage d’escalier : bas des murs ${nom(bas, b)}, haut ${nom(haut, h)}, ${t ? "tapis " + nom(tapis, t) : "marches en bois nu"}, éclairage par ${l === "apres" ? "appliques" : "ampoule existante"}.`}>Joindre ces teintes à ma demande</Joindre>
      </form>
    </div>
  );
}
