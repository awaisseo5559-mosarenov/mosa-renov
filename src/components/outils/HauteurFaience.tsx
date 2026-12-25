"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const poses = [{ id: "v", nom: "Verticale" }, { id: "q", nom: "Quinconce" }, { id: "c", nom: "Chevrons" }, { id: "g", nom: "Grands carreaux" }] as const;
const zones = [{ id: "douche", nom: "Dans la douche" }, { id: "tout", nom: "Sur tous les murs" }] as const;

export default function HauteurFaience() {
  const [h, setH] = useState(200), [p, setP] = useState<(typeof poses)[number]["id"]>("v"), [z, setZ] = useState<(typeof zones)[number]["id"]>("douche");
  const e = 1.62, sol = 424, y = sol - h * e, lg = z === "douche" ? 2.7 : 7.4, m2 = lg * (h / 100) - (z === "tout" && h > 110 ? 0.5 : 0), bas = 120;
  const [titre, texte] = h < 120 ? ["Trop bas", "À cette hauteur, la douche mouille la peinture dès le premier matin."] : h < 190 ? ["Juste pour une baignoire", "Suffisant si l’on se douche assis. Pour une douche debout, il manque un bon morceau."] : h < 240 ? ["La bonne hauteur", "L’eau ne monte pas plus haut. Au-dessus, une peinture pour pièce humide suffit."] : ["Jusqu’au plafond", "Aucune ligne, aucun bord où la poussière se pose. Et la pièce paraît plus haute."];
  return (
    <Banc dit={`Faïence à ${h} cm, pose ${poses.find((x) => x.id === p)!.nom.toLowerCase()}.`} titre={titre} texte={`${texte} Environ ${fr(m2, 1)} m² de carreaux${p === "c" ? ", plus vingt pour cent de chutes en chevrons" : ""}.`} message={`Faïence de salle de bain : ${h >= 240 ? "jusqu’au plafond" : `${h} cm de haut`}, ${z === "douche" ? "dans la douche" : "sur tous les murs"}, pose ${poses.find((x) => x.id === p)!.nom.toLowerCase()}, environ ${fr(m2, 1)} m².`}
      vue={<>
        <defs>
          <pattern id="fv" width="14" height="52" patternUnits="userSpaceOnUse"><rect width="14" height="52" fill="#5e8f8b" /><path d="M0 0H14V52H0Z" fill="none" stroke="#dfeae7" strokeWidth="2" /></pattern>
          <pattern id="fq" width="52" height="36" patternUnits="userSpaceOnUse"><rect width="52" height="36" fill="#5e8f8b" /><path d="M0 0H52M0 18H52M0 0V18M26 18V36" stroke="#dfeae7" strokeWidth="2" /></pattern>
          <pattern id="fc" width="52" height="18" patternUnits="userSpaceOnUse"><rect width="52" height="18" fill="#5e8f8b" /><path d="M0 26L26 0L52 26M0 8L8 0M44 0L52 8M26 0V18M0 0V18" fill="none" stroke="#dfeae7" strokeWidth="2" /></pattern>
          <pattern id="fg" width="97" height="97" patternUnits="userSpaceOnUse"><rect width="97" height="97" fill="#5e8f8b" /><path d="M0 0H97V97H0Z" fill="none" stroke="#dfeae7" strokeWidth="2" /></pattern>
        </defs>
        <rect width="680" height={sol} fill="#f4f1e9" /><rect y={sol} width="680" height="36" fill="#b9c1c2" /><rect y={sol - 400} width="680" height="5" fill="#dcd6c8" />
        <rect className="va" x="0" y={y} width={z === "tout" ? 680 : 252} height={h * e} fill={`url(#f${p})`} style={{ transition: "width 0.5s var(--lent)" }} />
        <path d="M252 92V424" stroke="#1c3f94" strokeWidth="4" /><rect x="60" y="92" width="192" height="332" fill="#dcebf4" opacity="0.22" />
        <path d="M120 250V66H168" fill="none" stroke="#0f1b2d" strokeWidth="6" /><path d="M146 66H190L198 78H138Z" fill="#0f1b2d" /><path d="M110 250H132" stroke="#0f1b2d" strokeWidth="9" />
        <rect x="372" y="96" width="126" height="112" fill="#dbe9f0" stroke="#fff" strokeWidth="7" /><rect x="346" y="276" width="178" height="28" fill="#fff" stroke="#c3cbce" /><rect x="356" y="304" width="158" height="72" fill="#c9924e" /><path d="M435 276V254H452" fill="none" stroke="#0f1b2d" strokeWidth="5" />
        <path d="M576 130H652V424H576Z" fill="#fdfcf9" stroke="#cfc8b8" strokeWidth="3" /><circle cx="588" cy="280" r="4" fill="#c9924e" />
        <path className="va" style={{ transform: `translateY(${y}px)` }} d="M0 0H680" stroke="#c2452d" strokeWidth="2" strokeDasharray="7 6" /><g className="va" style={{ transform: `translateY(${Math.max(34, y)}px)` }}><rect x="270" y="-15" width="84" height="30" fill="#c2452d" /><text className="c b" x="312" y="6">{h} cm</text></g>
        <path className="cote" d={`M0 ${sol - bas * e}H40`} />
      </>}>
      <Curseur nom="Hauteur" valeur={h} min={60} max={245} pas={5} affiche={h >= 240 ? "Plafond" : `${h} cm`} changer={setH} /><Choix legende="Où" options={zones} valeur={z} choisir={setZ} /><Choix legende="La pose" options={poses} valeur={p} choisir={setP} />
    </Banc>
  );
}
