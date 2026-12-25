"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const murs = [{ id: "meuliere", nom: "Meulière ou pierre" }, { id: "brique", nom: "Brique" }, { id: "parpaing", nom: "Parpaing" }] as const;
const etages = [{ id: "bois", nom: "Ossature bois" }, { id: "maconne", nom: "Maçonnerie" }] as const;

export default function HauteurSurelevation() {
  const [plu, setPlu] = useState(10), [mu, setMu] = useState<(typeof murs)[number]["id"]>("meuliere"), [e, setE] = useState<(typeof etages)[number]["id"]>("bois");
  const egout = 6, neuf = egout + 2.8, toit = 2.2, passe = neuf <= plu, lourd = e === "maconne", renfort = lourd && mu !== "meuliere" ? "probable" : lourd ? "possible" : "rare";
  const k = 26, sol = 420, y = (m: number) => Math.round(sol - m * k);
  const titre = !passe ? "Le PLU bloque l’étage" : renfort === "probable" ? "Possible, avec des renforts" : "Votre maison peut monter";
  const texte = !passe ? `Un étage de plus porte l’égout du toit à environ ${fr(neuf, 1)} m, au-dessus des ${fr(plu, 1)} m permis. Reste parfois une surélévation partielle, ou les combles.` : `L’égout passe à environ ${fr(neuf, 1)} m, sous la limite de ${fr(plu, 1)} m. ${lourd ? `Un étage maçonné pèse lourd : un renfort des murs ou des fondations est ${renfort}.` : "L’ossature bois pèse peu : les renforts sont rares, à confirmer par l’étude de structure."}`;
  return (
    <Banc dit={`Hauteur maximale du PLU ${fr(plu, 1)} mètres, murs en ${murs.find((o) => o.id === mu)!.nom.toLowerCase()}, étage en ${etages.find((o) => o.id === e)!.nom.toLowerCase()}. ${titre}.`} titre={titre} texte={texte} message={`Surélévation : murs en ${murs.find((o) => o.id === mu)!.nom.toLowerCase()}, étage en ${etages.find((o) => o.id === e)!.nom.toLowerCase()}, hauteur PLU d’environ ${fr(plu, 1)} m à vérifier.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#e7eef1" /><rect x="0" y={sol} width="680" height="40" fill="#a9bf8f" />
        <rect x="220" y={y(egout)} width="240" height={sol - y(egout)} fill={mu === "meuliere" ? "#c9b48e" : mu === "brique" ? "#b4664a" : "#b7bbba"} stroke="#33475c" strokeWidth="2" />
        {[260, 380].map((x) => <rect key={x} x={x} y={y(4.6)} width="40" height="52" fill="#1c3f94" opacity="0.8" />)}<rect x="320" y={y(2.3)} width="40" height={Math.round(2.3 * k)} fill="#33475c" />
        <g className="va">
          <rect x="220" y={y(neuf)} width="240" height={Math.round(2.8 * k)} fill={e === "bois" ? "#d2a46a" : "#d8d4cc"} stroke={passe ? "#1c3f94" : "#c2452d"} strokeWidth="2.5" />
          {e === "bois" && Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${234 + i * 26} ${y(neuf)}V${y(egout)}`} stroke="#b9864b" strokeWidth="3" />)}
          {[260, 380].map((x) => <rect key={x} x={x} y={y(neuf - 0.5)} width="40" height="44" fill="#1c3f94" opacity="0.8" />)}
          <path d={`M206 ${y(neuf) + 4}L340 ${y(neuf + toit)}L474 ${y(neuf) + 4}Z`} fill="#a9512f" stroke="#5a2a17" strokeWidth="3" />
        </g>
        <path d={`M120 ${y(plu)}H600`} stroke={passe ? "#3f8f6b" : "#c2452d"} strokeWidth="2.5" strokeDasharray="10 6" className="va" />
        <text x="490" y={y(plu) - 8} style={{ fill: passe ? "#3f8f6b" : "#c2452d" }}>Limite du PLU, {fr(plu, 1)} m</text>
        <path className="cote" d={`M180 ${sol}V${y(neuf)}`} /><text className="f" x="172" y={y(neuf) + 6}>{fr(neuf, 1)} m</text><text className="f g" x="172" y={y(egout) + 6}>{fr(egout, 0)} m</text>
        <text className="g" x="24" y="446">Hauteur mesurée à l’égout du toit, maison à un étage.</text>
      </>}>
      <Curseur nom="Hauteur maximale du PLU" valeur={plu} min={7} max={15} pas={0.5} affiche={`${fr(plu, 1)} m`} changer={setPlu} />
      <Choix legende="Les murs existants" options={murs} valeur={mu} choisir={setMu} />
      <Choix legende="Le nouvel étage" options={etages} valeur={e} choisir={setE} />
    </Banc>
  );
}
