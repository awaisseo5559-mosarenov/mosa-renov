"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Choix } from "@/components/Reglages";

const sols = [{ id: "hongrie", nom: "Point de Hongrie" }, { id: "versailles", nom: "Parquet Versailles" }, { id: "marbre", nom: "Marbre à cabochons" }] as const;
const murs = [{ id: "craie", nom: "Blanc de craie" }, { id: "vert", nom: "Vert profond" }, { id: "ocre", nom: "Terre rosée" }, { id: "nuit", nom: "Bleu nuit" }] as const;
const metaux = [{ id: "laiton", nom: "Laiton" }, { id: "noir", nom: "Acier noir" }, { id: "nickel", nom: "Nickel" }] as const;
const teintes = { craie: ["#eeebe2", "#fffdf8", "#cfc8b8"], vert: ["#2f4a40", "#3d5c50", "#1f352d"], ocre: ["#cfa08a", "#dcb3a0", "#a97a65"], nuit: ["#24344f", "#31456a", "#162238"] };
const metal = { laiton: "#c39a4e", noir: "#23272b", nickel: "#a9b0b5" };
const conseils: Record<string, string> = {
  craie: "Le choix qui vieillit le mieux. Il laisse parler les moulures et supporte n’importe quel meuble.",
  vert: "Une couleur qui tient la lumière du nord. On peint aussi les moulures, sans blanc, pour que le mur fasse un bloc.",
  ocre: "Douce le matin, chaude le soir. Elle aime le laiton et les bois clairs.",
  nuit: "Pour une bibliothèque ou une salle à manger. Le soir, les murs disparaissent et la table reste.",
};
const solsTexte: Record<string, string> = {
  hongrie: "Le point de Hongrie allonge la pièce dans le sens des pointes.",
  versailles: "Le panneau Versailles demande une grande pièce, quatre mètres de large au moins.",
  marbre: "Le marbre à cabochons convient à une entrée ou à une salle de bain, sur une dalle qui ne bouge pas.",
};

/** Un coin de salon qui change de matières. */
export default function Ambiance() {
  const [sol, setSol] = useState<(typeof sols)[number]["id"]>("hongrie");
  const [mur, setMur] = useState<(typeof murs)[number]["id"]>("vert");
  const [met, setMet] = useState<(typeof metaux)[number]["id"]>("laiton");
  const [fond, clair, ombre] = teintes[mur];
  const nom = (l: readonly { id: string; nom: string }[], id: string) => l.find((x) => x.id === id)!.nom;
  const v = { "--mur": fond, "--mur-clair": clair, "--mur-ombre": ombre, "--metal": metal[met] } as React.CSSProperties;
  return (
    <div className="planbain ambiance" style={v}>
      <div className="planbain-vue">
        <svg viewBox="0 0 680 500" role="img" aria-label={`Salon dessiné : ${nom(sols, sol)}, murs ${nom(murs, mur).toLowerCase()}, détails ${nom(metaux, met).toLowerCase()}.`}>
          <rect className="amb-mur" width="680" height="372" />
          <path className="amb-corniche" d="M0 0h680v16H0zM0 22h680v5H0z" />
          {[28, 474].map((x) => <g key={x}><rect className="amb-panneau" x={x} y="54" width="178" height="196" /><rect className="amb-panneau" x={x + 9} y="63" width="160" height="178" /><rect className="amb-panneau" x={x} y="282" width="178" height="62" /></g>)}
          <rect className="amb-panneau" x="226" y="54" width="228" height="290" />
          <path className="amb-cimaise" d="M0 264h232M448 264h232" />
          {/* Miroir et cheminée */}
          <g className="amb-metal"><path d="M262 226V92q78 -50 156 0V226Z" /></g><path className="amb-glace" d="M269 220V96q71 -44 142 0V220Z" /><path className="amb-reflet" d="M284 214L356 78M304 214L376 80" />
          <path className="amb-marbre" d="M236 234h208v13h-12v125h-34v-82H282v82h-34V247h-12Z" /><path className="amb-veines" d="M250 262q10 14 4 34t8 40M404 258q14 20 6 44t14 50M262 240q40 -8 90 2t80 -4" /><path className="amb-foyer" d="M282 372v-82h116v82Z" />
          {/* Appliques */}
          {[226, 454].map((x) => <g key={x}><path className="amb-tige" d={`M${x} 168v-34M${x - 13} 148h26M${x - 13} 148v-8M${x + 13} 148v-8`} /><path className="amb-abat" d={`M${x - 21} 140h16l-3 -20h-10ZM${x + 5} 140h16l-3 -20h-10Z`} /></g>)}
          {/* Sol */}
          <g className="amb-sol" key={sol}>
            <rect className={`amb-${sol}`} y="372" width="680" height="128" />
            {sol === "hongrie" && <path d={Array.from({ length: 12 }, (_, i) => Array.from({ length: 7 }, (_, j) => `M${i * 60 - 20} ${372 + j * 24}l30 -22l30 22`).join("")).join("") + Array.from({ length: 24 }, (_, i) => `M${i * 30 - 20} 372v128`).join("")} />}
            {sol === "versailles" && <path d={[0, 1, 2, 3, 4, 5].flatMap((i) => [0, 1].map((j) => { const x = i * 128 - 30, y = 376 + j * 128; return `M${x} ${y}h122v122h-122ZM${x + 12} ${y + 12}h98v98h-98ZM${x + 12} ${y + 61}l49 -49l49 49l-49 49ZM${x + 36} ${y + 36}l50 50M${x + 86} ${y + 36}l-50 50M${x + 12} ${y + 12}l98 98M${x + 110} ${y + 12}l-98 98`; })).join("")} />}
            {sol === "marbre" && <><path d={[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `M${i * 84 - 20} 372v128`).join("") + "M0 414h680M0 498h680"} /><g className="amb-cabochons">{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <path key={i} d={`M${i * 84 - 20} 400l14 14l-14 14l-14 -14Z`} />)}</g></>}
          </g>
          <path className="amb-plinthe" d="M0 356h236M444 356h236V372H444M0 372h236" />
          {/* Fauteuil et guéridon */}
          <g className="amb-fauteuil"><path d="M54 440V366q0 -30 34 -30h60q34 0 34 30v74Z" /><path d="M42 448v-44q0 -14 16 -14t16 14v10h88v-10q0 -14 16 -14t16 14v44Z" /></g><path className="amb-pieds" d="M58 448v22M180 448v22" />
          <g className="amb-metal"><path d="M520 398h92v7h-92zM562 405h8v62h-8zM540 467h52v5h-52z" /></g><path className="amb-vase" d="M552 398q-16 -22 4 -40h20q20 18 4 40Z" /><path className="amb-feuille" d="M564 358q-30 -40 -14 -74q20 30 14 74q4 -48 34 -62q2 40 -34 62" />
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        <Choix legende="Le sol" options={sols} valeur={sol} choisir={setSol} />
        <Choix legende="Les murs" options={murs} valeur={mur} choisir={setMur} />
        <Choix legende="Le métal" options={metaux} valeur={met} choisir={setMet} />
        <div className="pb-verdict" aria-live="polite"><p key={mur}>{conseils[mur]}</p><p key={sol}>{solsTexte[sol]}</p></div>
        <Joindre message={`Ambiance : ${nom(sols, sol).toLowerCase()}, murs ${nom(murs, mur).toLowerCase()}, ${nom(metaux, met).toLowerCase()}.`}>Joindre cette ambiance à ma demande</Joindre>
      </form>
    </div>
  );
}
