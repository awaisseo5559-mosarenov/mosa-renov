"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const couleurs = [{ id: "noir", nom: "Noir", c: "#1b1f24" }, { id: "blanc", nom: "Blanc", c: "#fdfdfb" }, { id: "chene", nom: "Chêne", c: "#b57f3e" }] as const;
const portes = [{ id: "non", nom: "Sans" }, { id: "battante", nom: "Battante" }, { id: "coulissante", nom: "Coulissante" }] as const;

export default function VerriereDessin() {
  const [l, setL] = useState(180), [m, setM] = useState(95), [c, setC] = useState<(typeof couleurs)[number]["id"]>("noir"), [p, setP] = useState<(typeof portes)[number]["id"]>("non");
  const large = p === "non" ? 0 : 83, fixe = l - large, trop = fixe < 40, n = Math.max(1, Math.round((fixe - 4) / 32)), car = (fixe - 3 * (n + 1)) / n, hv = 250 - m;
  const k = 1.38, sol = 412, x0 = 340 - (l * k) / 2, xp = x0 + fixe * k, haut = sol - 250 * k, ym = sol - m * k, col = couleurs.find((x) => x.id === c)!.c, t = c === "chene" ? 6 : 4.2;
  const surface = ((fixe * hv) / 10000) * 0.94 + (large ? (large * 150) / 10000 : 0), kg = Math.round((surface * 21) / 5) * 5;
  const [titre, texte] = trop ? ["Trop étroit pour une porte", "Il ne reste presque rien à côté. Gardez une verrière seule, ou une porte vitrée."] : [`${n} carreau${n > 1 ? "x" : ""} de ${fr(car)} cm`, `${m < 60 ? "Le verre descend bas : il sera feuilleté, et il faudra l’essuyer souvent. " : m > 112 ? "Muret haut : parfait derrière un plan de travail. " : "Bonne proportion, plus haute que large. "}Environ ${kg} kg de verre.${n % 2 === 0 && n > 1 ? " Avec un nombre pair, un trait tombe au milieu." : ""}${p === "coulissante" ? " Il faut un mur libre à droite pour glisser la porte." : ""}`];
  const barres = (x: number, w: number, y: number, h: number, q: number) => <g stroke={col} strokeWidth={t} fill="none"><rect className="va" x={x} y={y} width={w} height={h} strokeWidth={t * 1.5} />{Array.from({ length: q - 1 }, (_, i) => <path key={i} d={`M${x + ((i + 1) * w) / q} ${y}v${h}`} />)}<path d={`M${x} ${y + Math.min(h * 0.28, 70)}h${w}`} /></g>;
  return (
    <Banc dit={`Verrière de ${l} centimètres, ${n} carreaux.`} titre={titre} texte={texte} message={`Verrière de ${l} cm, muret de ${m} cm, couleur ${c === "chene" ? "chêne" : c}, porte : ${portes.find((x) => x.id === p)!.nom.toLowerCase()}.`}
      vue={<>
        <clipPath id="vd-trou"><rect className="va" x={x0} y={haut} width={fixe * k} height={Math.max(0, hv * k)} />{large > 0 && <rect x={xp} y={haut} width={large * k} height={sol - haut} />}</clipPath>
        <rect x="24" y="36" width="632" height={sol - 36} fill="#cfd8d4" /><rect x="24" y={sol} width="632" height="18" fill="#b98f5a" />
        <g clipPath="url(#vd-trou)"><rect x="24" y="36" width="632" height={sol - 36} fill="#f8efdc" /><rect x="24" y="352" width="632" height="60" fill="#d8b37d" />
          <rect x="268" y="84" width="104" height="138" fill="#dcebf4" stroke="#fff" strokeWidth="8" /><path d="M320 84V222" stroke="#fff" strokeWidth="5" /><path d="M368 222L470 352H300L272 222Z" fill="#fff" opacity="0.35" />
          <path d="M150 360V300Q150 284 168 284H262Q280 284 280 300V360Z" fill="#8fa399" /><rect x="138" y="318" width="156" height="46" rx="8" fill="#748a7f" /><path d="M470 364V250M452 364h36" stroke="#33475c" strokeWidth="5" /><path d="M440 252L456 210H484L500 252Z" fill="#c9924e" /><circle cx="428" cy="344" r="22" fill="#b98f5a" /><path d="M428 324Q396 300 404 262Q426 280 428 324Q436 278 458 270Q460 304 428 324" fill="#3f8f6b" /></g>
        {!trop && barres(x0, fixe * k, haut, hv * k, n)}
        {m > 0 && <rect className="va" x={x0 - 4} y={ym} width={fixe * k + 8} height="7" fill={col} stroke="#8d9aa1" strokeWidth="0.8" />}
        {large > 0 && <g style={{ animation: "paraitre 0.5s both" }}>{p === "coulissante" && <path d={`M${xp - 10} ${haut - 6}H${Math.min(650, xp + large * k * 2)}`} stroke={col} strokeWidth="6" />}{barres(xp + 4, large * k - 6, haut + 4, sol - haut - 6, 2)}<rect x={xp + 7} y={sol - 106} width={large * k - 12} height="102" fill={col} stroke="#8d9aa1" strokeWidth="0.8" /><path d={`M${xp + 16} ${sol - 170}v34`} stroke="#c9924e" strokeWidth="5" strokeLinecap="round" /></g>}
        <text className="c" x="340" y="452">{fr(l / 100, 2)} m</text>{m > 24 && <text className="c" x={x0 + (fixe * k) / 2} y={sol - (m * k) / 2 + 8}>{m} cm</text>}
      </>}>
      <Curseur nom="Largeur" valeur={l} min={60} max={320} pas={5} affiche={`${fr(l / 100, 2)} m`} changer={setL} /><Curseur nom="Hauteur du muret" valeur={m} min={0} max={130} pas={5} affiche={m ? `${m} cm` : "Aucun"} changer={setM} /><Choix legende="Couleur" options={couleurs} valeur={c} choisir={setC} /><Choix legende="Une porte" options={portes} valeur={p} choisir={setP} />
    </Banc>
  );
}
