"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Choix, Curseur, fr } from "@/components/Reglages";

const modes = [{ id: "fermee", nom: "Fermée" }, { id: "verriere", nom: "Verrière" }, { id: "semi", nom: "Semi-ouverte" }, { id: "ouverte", nom: "Ouverte" }] as const;
const H = 420, MUR = 250;

/** Plan au centimètre : cuisine à gauche, séjour à droite. */
export default function OuvrirCuisine() {
  const [mode, setMode] = useState<(typeof modes)[number]["id"]>("ouverte");
  const [s, setS] = useState(32);
  const W = Math.round((s * 10000) / H);
  const ilot = mode !== "ouverte" ? "" : s >= 30 ? "central" : s >= 25 ? "presquile" : "table";
  const sejour = Math.round(((W - MUR) * H) / 10000), canape = s >= 22 ? 200 : 160;
  const [titre, texte] = {
    fermee: ["Une porte, deux ambiances", `Il reste ${sejour} m² au séjour. Vous gardez quatre murs de rangement et le silence du lave-vaisselle.`],
    verriere: ["On se voit, on ne se sent pas", "Le jour traverse jusqu’au fond de la cuisine. Les meubles hauts passent sur le mur opposé, et la porte se ferme quand on fait frire."],
    semi: ["Un bar à la place du mur", "Le bas du mur reste et porte un plateau. Deux tabourets côté salon, la vaisselle cachée côté cuisine."],
    ouverte: ilot === "central" ? ["L’îlot central tient", `Un îlot de ${s >= 38 ? "220 × 100" : "180 × 90"} avec le passage qu’il faut autour. On y mange à ${s >= 38 ? "quatre" : "trois"}, on y prépare tout.`] : ilot === "presquile" ? ["Plutôt une presqu’île", "Accrochée au mur d’un côté, elle libère un vrai passage de l’autre. On perd un côté, on gagne un mètre."] : ["Pas d’îlot, une table", "Sous 25 m², un îlot bloque le passage. Une table entre la cuisine et le canapé sert à tout, et elle se pousse."],
  }[mode];
  const il = s >= 38 ? { w: 100, h: 220 } : { w: 90, h: 180 };
  return (
    <div className="planbain ouvrir">
      <div className="planbain-vue">
        <svg viewBox="-20 -20 1112 506" role="img" aria-label={`Plan de ${s} m² : cuisine ${modes.find((m) => m.id === mode)!.nom.toLowerCase()}. ${titre}.`}>
          <g style={{ transform: `translateX(${((1072 - W) / 2).toFixed(0)}px)` }} className="ouvrir-piece">
            <rect className="pb-sol" width={W} height={H} />
            <rect className="ouvrir-carre" width={MUR} height={H} />
            <path className="ouvrir-lames" d={Array.from({ length: Math.floor((W - MUR) / 24) }, (_, i) => `M${MUR + (i + 1) * 24} 0V${H}`).join("")} />
            <g className="ouvrir-meubles"><rect width="60" height={H} /><path d="M0 90H60M0 150H60M0 210H60M0 270H60M0 330H60" /><rect className="ouvrir-evier" x="12" y="98" width="36" height="44" rx="6" /><circle cx="22" cy="290" r="8" /><circle cx="42" cy="290" r="8" /><circle cx="22" cy="312" r="8" /><circle cx="42" cy="312" r="8" /></g>
            <g className="ouvrir-bloc" style={{ opacity: ilot === "central" ? 1 : 0 }}><rect x="165" y={(H - il.h) / 2} width={il.w} height={il.h} />{[0.2, 0.5, 0.8].map((k) => <circle key={k} cx={165 + il.w + 28} cy={(H - il.h) / 2 + il.h * k} r="17" />)}<path className="ouvrir-cote" d="M62 210H163" /><text x="112" y="198">1 m</text></g>
            <g className="ouvrir-bloc" style={{ opacity: ilot === "presquile" ? 1 : 0 }}><rect x="60" y={H - 70} width="190" height="70" />{[110, 165, 220].map((x) => <circle key={x} cx={x} cy={H - 94} r="17" />)}</g>
            <g className="ouvrir-bloc" style={{ opacity: ilot === "table" ? 1 : 0 }}><rect x="190" y="140" width="80" height="140" rx="4" />{[170, 250].map((y) => <g key={y}><circle cx="170" cy={y} r="17" /><circle cx="290" cy={y} r="17" /></g>)}</g>
            <g className="ouvrir-bloc" style={{ opacity: mode === "semi" ? 1 : 0 }}><rect x={MUR - 20} y="120" width="50" height="300" />{[180, 260, 340].map((y) => <circle key={y} cx={MUR + 54} cy={y} r="17" />)}</g>
            <path className="ouvrir-mur" d={`M${MUR} 110V${H}`} style={{ opacity: mode === "fermee" ? 1 : 0 }} /><path className="ouvrir-verre" d={`M${MUR} 110V${H}M${MUR - 8} 187h16M${MUR - 8} 264h16M${MUR - 8} 341h16`} style={{ opacity: mode === "verriere" ? 1 : 0 }} />
            <path className="ouvrir-mur" d={`M${MUR} 0V24`} style={{ opacity: mode === "ouverte" ? 0 : 1 }} /><path className="pb-porte" d={`M${MUR} 24h-86A86 86 0 0 0 ${MUR} 110`} style={{ opacity: mode === "fermee" || mode === "verriere" ? 1 : 0 }} />
            <g className="ouvrir-canape" style={{ transform: `translate(${W - 100}px, ${(H - canape) / 2}px)` }}><rect width="90" height={canape} rx="8" /><rect x="62" width="28" height={canape} rx="8" />{W > 640 && <rect className="ouvrir-basse" x="-80" y={canape / 2 - 50} width="50" height="100" rx="25" />}</g>
            <path className="pb-mur" d={`M0 0H${W}V${H}H0Z`} /><path className="ouvrir-fenetre" d={`M${W} 70V180M${W} 240V350M0 160V250`} />
            <g className="pb-cotes"><text x={W / 2} y={H + 40}>{`${fr(W / 100)} m`}</text></g>
          </g>
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        <Curseur nom="Cuisine et séjour réunis" valeur={s} min={18} max={45} affiche={`${s} m²`} changer={setS} />
        <Choix legende="La cuisine" options={modes} valeur={mode} choisir={setMode} />
        <div className="pb-verdict" aria-live="polite"><strong key={titre}>{titre}</strong><p key={texte}>{texte}</p></div>
        <Joindre surface={s} message={`Cuisine ${modes.find((m) => m.id === mode)!.nom.toLowerCase()}, ${s} m² avec le séjour${ilot === "central" ? ", îlot central" : ilot === "presquile" ? ", presqu’île" : ""}.`}>Joindre ce plan à ma demande</Joindre>
      </form>
    </div>
  );
}
