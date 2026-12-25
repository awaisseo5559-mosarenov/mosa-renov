"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Choix, Curseur } from "@/components/Reglages";

const modes = [{ id: "seuls", nom: "Bureaux fermés", m: 10 }, { id: "partages", nom: "Bureaux partagés", m: 11 }, { id: "telephone", nom: "Beaucoup d’appels", m: 15 }] as const;
const presences = [{ id: "5", nom: "Tous les jours", k: 1 }, { id: "4", nom: "4 jours sur 5", k: 0.85 }, { id: "3", nom: "3 jours sur 5", k: 0.7 }] as const;

/** Un plateau vu du dessus : les postes se placent à mesure, les salles communes suivent. */
export default function PlateauBureaux() {
  const [n, setN] = useState(18);
  const [mode, setMode] = useState<(typeof modes)[number]["id"]>("partages");
  const [pres, setPres] = useState<(typeof presences)[number]["id"]>("4");
  const m = modes.find((x) => x.id === mode)!, k = presences.find((x) => x.id === pres)!.k;
  const postes = Math.max(2, Math.ceil(n * k)), m2 = Math.round((postes * m.m * 1.25) / 5) * 5, salles = Math.max(1, Math.round(n / 12));
  const col = 8, L = 78, H = 62, bas = 30 + Math.ceil(postes / col) * H, total = bas + 120, dy = Math.round((520 - total) / 2);
  return (
    <div className="planbain plateau">
      <div className="planbain-vue">
        <svg viewBox="-14 -14 708 548" role="img" aria-label={`Plateau de ${m2} m² environ avec ${postes} postes et ${salles} salle${salles > 1 ? "s" : ""} de réunion.`}>
          <g className="plateau-tout" style={{ transform: `translateY(${dy}px)` }}>
          <rect className="pb-sol" width="680" height={total} />
          {Array.from({ length: 48 }, (_, i) => {
            const x = 28 + (i % col) * L, y = 18 + Math.floor(i / col) * H, haut = Math.floor(i / col) % 2 === 0;
            return (
              <g key={i} className="poste" style={{ opacity: i < postes ? 1 : 0, transitionDelay: `${(i % col) * 18}ms` }}>
                {mode === "seuls" && <rect className="poste-box" x={x - 5} y={y - 3} width={L - 4} height={H - 5} />}
                <rect className="poste-table" x={x + 6} y={haut ? y + 24 : y + 4} width="52" height="26" /><rect className="poste-ecran" x={x + 20} y={haut ? y + 42 : y + 8} width="24" height="4" /><circle cx={x + 32} cy={haut ? y + 14 : y + 42} r="9" />
                {mode === "telephone" && <path className="poste-son" d={`M${x + 2} ${haut ? y + 4 : y + 52}V${haut ? y + 52 : y + 2}M${x + 62} ${haut ? y + 4 : y + 52}V${haut ? y + 52 : y + 2}`} />}
              </g>
            );
          })}
          <path className="plateau-verre" d={`M0 ${bas}H680`} />
          <g className="plateau-tout" style={{ transform: `translateY(${bas - 400}px)` }}>
          {[0, 1, 2, 3].map((i) => <g key={i} className="plateau-salle" style={{ opacity: i < salles ? 1 : 0 }}><rect x={i * 130} y="400" width="130" height="120" /><rect className="plateau-table" x={i * 130 + 35} y="436" width="60" height="48" rx="6" />{[45, 65, 85].map((d) => <g key={d}><circle cx={i * 130 + d} cy="424" r="7" /><circle cx={i * 130 + d} cy="496" r="7" /></g>)}</g>)}
          <g className="plateau-cafe"><rect x="520" y="400" width="160" height="120" /><circle cx="570" cy="450" r="20" /><circle cx="634" cy="470" r="20" /><text x="600" y="508">Café</text></g></g>
          <path className="pb-mur" d={`M0 0H680V${total}H0Z`} /><path className="plateau-fenetre" d="M60 0H200M270 0H410M480 0H620" /></g>
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        <Curseur nom="Personnes dans l’équipe" valeur={n} min={3} max={48} affiche={`${n}`} changer={setN} />
        <Choix legende="Façon de travailler" options={modes} valeur={mode} choisir={setMode} />
        <Choix legende="Présence au bureau" options={presences} valeur={pres} choisir={setPres} />
        <div className="pb-verdict" aria-live="polite"><strong key={m2}>{`Environ ${m2} m²`}</strong><p key={`${postes}${salles}`}>{`${postes} postes, ${salles} salle${salles > 1 ? "s" : ""} de réunion et un coin café. ${k < 1 ? `Le télétravail vous fait gagner ${n - postes} poste${n - postes > 1 ? "s" : ""}.` : "Chacun garde sa place attitrée."}`}</p></div>
        <Joindre surface={m2} message={`Bureaux : ${n} personnes, ${m.nom.toLowerCase()}, ${postes} postes, environ ${m2} m².`} />
      </form>
    </div>
  );
}
