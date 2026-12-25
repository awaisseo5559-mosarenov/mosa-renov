"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix } from "@/components/Reglages";

const murs = [{ id: "fissure", nom: "Fissuré" }, { id: "bosses", nom: "Bosselé" }, { id: "sain", nom: "Sain" }] as const;
const poses = [{ id: "rien", nom: "Peinture seule" }, { id: "chevron", nom: "Toile chevron" }, { id: "maille", nom: "Toile fine" }, { id: "voile", nom: "Voile lisse" }, { id: "enduit", nom: "Enduit" }] as const;
type M = (typeof murs)[number]["id"]; type P = (typeof poses)[number]["id"];
const avis: Record<M, Record<P, [string, string]>> = {
  fissure: {
    rien: ["Les fissures reviennent", "La peinture fait un film de la moitié d’un cheveu. Au premier hiver, la ligne est de retour."],
    chevron: ["Tout est tenu", "Le relief occupe l’œil et la toile bloque les petites fissures. Solide, mais le motif reste visible."],
    maille: ["Solide et discret", "Notre choix pour un logement loué : on oublie la toile à deux mètres."],
    voile: ["Le meilleur accord", "Les fissures sont tenues et le mur paraît lisse. Nous rebouchons avant, sinon le voile creuse."],
    enduit: ["Beau, mais à surveiller", "Si le bâtiment bouge encore, une ligne peut reparaître. On pose alors une bande sur chaque fissure."],
  },
  bosses: {
    rien: ["Chaque bosse reste", "La peinture suit le mur. La lampe du soir montrera tout."],
    chevron: ["Le motif fait diversion", "Les bosses sont toujours là, mais le relief les rend moins lisibles."],
    maille: ["Pas assez épais", "La toile épouse la bosse. Il faut dégrossir à l’enduit avant."],
    voile: ["À éviter seul", "Un voile lisse sur un mur bosselé le montre davantage. Une passe d’enduit d’abord."],
    enduit: ["C’est ce qu’il faut", "Deux passes larges redressent le mur. Au-delà d’un centimètre, une plaque collée va plus vite."],
  },
  sain: {
    rien: ["Rien de plus", "Le mur est bon : une sous-couche et deux couches. Gardez votre budget pour autre chose."],
    chevron: ["Inutile ici", "Sauf dans un couloir où l’on cogne avec des vélos et des valises."],
    maille: ["Pour la résistance", "Utile dans une chambre d’enfant ou une entrée. Ailleurs, on s’en passe."],
    voile: ["Du confort en plus", "Le rendu est très régulier, surtout en grande surface."],
    enduit: ["Pour la lumière rasante", "Une passe fine si le mur est face à une fenêtre ou peint dans une couleur sombre."],
  },
};

/** Le même mur, avec ce que l'on voit encore une fois la peinture sèche. */
export default function ToileSupport() {
  const [m, setM] = useState<M>("fissure"), [p, setP] = useState<P>("rien");
  const [titre, texte] = avis[m][p];
  const reste = { rien: 1, chevron: m === "bosses" ? 0.4 : 0.12, maille: m === "bosses" ? 0.75 : 0.08, voile: m === "bosses" ? 0.9 : 0, enduit: m === "bosses" ? 0.08 : 0.06 }[p];
  return (
    <Banc dit={`Mur ${m}, ${p}. ${titre}.`} titre={titre} texte={texte} message={`Murs : support ${murs.find((x) => x.id === m)!.nom.toLowerCase()}, solution envisagée : ${poses.find((x) => x.id === p)!.nom.toLowerCase()}.`}
      vue={<>
        <defs>
          <pattern id="chev" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M0 13L13 0L26 13M0 26L13 13L26 26" fill="none" stroke="#6f8279" strokeWidth="3" opacity="0.55" /><path d="M0 16L13 3L26 16M0 29L13 16L26 29" fill="none" stroke="#e4ebe3" strokeWidth="2" opacity="0.8" /></pattern>
          <pattern id="mail" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 4.5H9M4.5 0V9" stroke="#75887f" strokeWidth="1.1" opacity="0.4" /></pattern>
          <radialGradient id="bosse" cx="0.36" cy="0.34"><stop offset="0" stopColor="#f4f8f1" stopOpacity="0.95" /><stop offset="0.5" stopColor="#9fb1a6" stopOpacity="0.2" /><stop offset="0.82" stopColor="#4d6157" stopOpacity="0.5" /><stop offset="1" stopColor="#4d6157" stopOpacity="0" /></radialGradient>
          <linearGradient id="lum"><stop stopColor="#fff" stopOpacity="0.35" /><stop offset="1" stopColor="#0f1b2d" stopOpacity="0.14" /></linearGradient>
        </defs>
        <rect width="680" height="410" fill="#a9b9ae" />
        <g style={{ opacity: m === "fissure" ? reste : 0, transition: "opacity 0.5s" }} fill="none" stroke="#2b3833" strokeLinejoin="round"><path strokeWidth="3" d="M120 0L136 46L118 88L150 140L142 190L176 236L168 300L190 410" /><path strokeWidth="2" d="M150 140L214 158L240 196L300 206M176 236L132 262L110 320" /><path strokeWidth="2.6" d="M680 96L606 118L566 104L520 142L470 148L436 190L440 236" /><path strokeWidth="1.8" d="M520 142L512 190L540 236L528 290" /></g>
        <g style={{ opacity: m === "bosses" ? reste : 0, transition: "opacity 0.5s" }}>{[[110, 90, 80, 56], [290, 60, 66, 44], [520, 110, 100, 66], [200, 230, 96, 64], [400, 250, 84, 58], [600, 300, 80, 58], [80, 350, 70, 46], [330, 370, 76, 46]].map(([x, y, a, b]) => <ellipse key={x} cx={x} cy={y} rx={a} ry={b} fill="url(#bosse)" />)}</g>
        <rect className="va" width="680" height="410" fill="url(#chev)" opacity={p === "chevron" ? 1 : 0} /><rect className="va" width="680" height="410" fill="url(#mail)" opacity={p === "maille" ? 1 : 0} />
        <rect width="680" height="410" fill="url(#lum)" /><rect y="406" width="680" height="30" fill="#f8f9f8" /><rect y="434" width="680" height="26" fill="#b98f5b" />
      </>}>
      <Choix legende="Votre mur est" options={murs} valeur={m} choisir={setM} /><Choix legende="On y met" options={poses} valeur={p} choisir={setP} />
    </Banc>
  );
}
