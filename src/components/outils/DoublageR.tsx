"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const isolants = [{ id: "laine", nom: "Laine minérale", l: 0.032, c: "#e6c262", rail: 2 }, { id: "bois", nom: "Fibre de bois", l: 0.038, c: "#b98a52", rail: 2 }, { id: "colle", nom: "Polystyrène collé", l: 0.031, c: "#d7dde2", rail: 0 }] as const;

export default function DoublageR() {
  const [e, setE] = useState(10), [i, setI] = useState<(typeof isolants)[number]["id"]>("laine"), [m, setM] = useState(9);
  const q = isolants.find((x) => x.id === i)!, R = e / 100 / q.l, r0 = 0.55, t = (r: number) => 19 - (0.13 * 19) / (0.17 + r0 + r), T = t(R), moins = Math.round((1 - (0.17 + r0) / (0.17 + r0 + R)) * 100), ep = e + q.rail + 1.3, perdu = (ep / 100) * m;
  const k = 11, X = 170, W = 130, xi = X + W, xp = xi + e * k, xs = xp + (q.rail + 1.3) * k, Y = (c: number) => 372 - c * 14.5, tm = 19 - (19 * (0.13 + R)) / (0.17 + r0 + R);
  return (
    <Banc dit={`${e} cm de ${q.nom.toLowerCase()} : R ${fr(R)}, mur à ${fr(T)} degrés.`} titre={`Un mur à ${fr(T)} °C`} texte={`Sans isolation, il est à ${fr(t(0))} °C. Avec ${e} cm, le mur laisse partir ${moins} % de chaleur en moins (R = ${fr(R)}). Vous perdez ${fr(perdu)} m² sur ${m} m de mur. ${R < 2 ? "Le confort change, la facture un peu moins." : R < 3.5 ? "Un bon équilibre dans un appartement." : "Le niveau d’une vraie rénovation énergétique."}${i === "colle" ? " Attention, il n’aide pas contre le bruit." : ""}`}
      message={`Isolation intérieure : ${m} m de mur, ${e} cm de ${q.nom.toLowerCase()}, R d’environ ${fr(R)}.`}
      vue={<>
        <rect width={X} height="410" fill="#dbe7f0" /><rect x={X} width={680 - X} height="410" fill="#fbf3e8" /><rect y="410" width="680" height="50" fill="#b98f5a" /><text x="24" y="40">Dehors, 0 °C</text><text className="f" x="656" y="40">Dedans, 19 °C</text>
        <rect x={X} width={W} height="410" fill="#cbbfa8" />{Array.from({ length: 8 }, (_, j) => <path key={j} d={`M${X} ${j * 52}h${W}M${X + (j % 2 ? 48 : 84)} ${j * 52}v52`} stroke="#a99b80" strokeWidth="2" />)}
        <rect className="va" x={xi} width={e * k} height="410" fill={q.c} />{i === "laine" && Array.from({ length: 12 }, (_, j) => <path key={j} className="va" d={`M${xi} ${j * 34 + 8}q${(e * k) / 4} -14 ${(e * k) / 2} 0t${(e * k) / 2} 0`} fill="none" stroke="#c79c34" strokeWidth="2.5" />)}
        <rect className="va" x={xp} width={(q.rail + 1.3) * k - 14} height="410" fill="#eef1f2" /><rect className="va" x={xs - 14} width="14" height="410" fill="#fff" stroke="#9aa6ac" />
        <path className="va" d={`M0 ${Y(0)}H${X}L${xi} ${Y(tm)}L${xs} ${Y(T)}Q${xs + 30} ${Y(19)} ${xs + 80} ${Y(19)}H680`} fill="none" stroke="#c2452d" strokeWidth="4" strokeLinejoin="round" />
        <circle className="va" cx={xs} cy={Y(T)} r="8" fill="#c2452d" stroke="#fff" strokeWidth="2.5" /><g className="va" style={{ transform: `translate(${xs + 16}px, ${Y(T) + 34}px)` }}><rect width="92" height="32" y="-10" fill="#c2452d" /><text className="c b" x="46" y="12">{fr(T)} °C</text></g>
        <path className="va" d={`M${xi} 392H${xs}`} stroke="#1c3f94" strokeWidth="3" /><g className="va" style={{ transform: `translateX(${xs + 12}px)` }}><text y="398">{fr(ep)} cm</text></g>
      </>}>
      <Choix legende="L’isolant" options={isolants} valeur={i} choisir={setI} /><Curseur nom="Son épaisseur" valeur={e} min={4} max={16} affiche={`${e} cm`} changer={setE} /><Curseur nom="Longueur du mur froid" valeur={m} min={2} max={25} affiche={`${m} m`} changer={setM} />
    </Banc>
  );
}
