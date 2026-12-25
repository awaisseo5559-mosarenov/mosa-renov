"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Choix, Curseur } from "@/components/Reglages";

/** La façade de l'hôtel : on ferme un ou deux étages, les autres restent allumés. */
export default function HotelEtages() {
  const [etages, setEtages] = useState(5);
  const [parEtage, setPar] = useState(6);
  const [k, setK] = useState<"1" | "2">("1");
  const [brut, setPas] = useState(1);
  const n = +k, pas = Math.ceil(etages / n), p = Math.min(brut, pas + 1), chambres = etages * parEtage;
  const duree = 4 + Math.ceil(parEtage / 2);
  const haut = etages - (p - 1) * n, ferme = (e: number) => p >= 1 && p <= pas && e <= haut && e > haut - n;
  const faits = (e: number) => p > pas || e > haut;
  const nf = Array.from({ length: etages }, (_, i) => i + 1).filter(ferme).length, ouvertes = chambres - nf * parEtage;
  const adaptees = chambres <= 20 ? 1 : chambres <= 50 ? 2 : 2 + Math.ceil((chambres - 50) / 50);
  const H = 62, W = 500, y0 = 470 - 80 - etages * H, l = W / parEtage;
  const ord = (e: number) => (e === 1 ? "1er" : `${e}e`);
  return (
    <div className="planbain hotel">
      <div className="planbain-vue">
        <svg viewBox="0 0 640 490" role="img" aria-label={`Façade d’un hôtel de ${chambres} chambres. ${ouvertes} chambres ouvertes à cette étape.`}>
          <rect className="ho-ciel" width="640" height="490" />
          <path className="ho-toit" d={`M54 ${y0}L78 ${y0 - 34}H562L586 ${y0}Z`} /><rect className="ho-mur" x="60" y={y0} width="520" height={etages * H + 80} />
          {Array.from({ length: etages }, (_, i) => {
            const e = i + 1, y = 470 - 80 - e * H, f = ferme(e), fait = faits(e);
            return (
              <g key={e} className={f ? "ho-etage ho-etage--ferme" : fait ? "ho-etage ho-etage--fait" : "ho-etage"}>
                {Array.from({ length: parEtage }, (_, j) => <rect key={j} x={70 + j * l + l * 0.22} y={y + 12} width={l * 0.56} height="38" style={{ transitionDelay: `${j * 40}ms` }} />)}
                <path d={`M60 ${y + H - 3}H580`} /><text x="606" y={y + 38}>{ord(e)}</text>
                {f && <path className="ho-filet" d={`M62 ${y + 4}H578V${y + H - 6}H62Z`} />}
              </g>
            );
          })}
          <rect className="ho-porte" x="284" y="408" width="72" height="62" /><path className="ho-auvent" d="M264 408h112l-10-16H274Z" /><rect className="ho-vitrine" x="92" y="410" width="150" height="46" /><rect className="ho-vitrine" x="398" y="410" width="150" height="46" /><path className="ho-sol" d="M0 470H640" />
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        <Curseur nom="Étages de chambres" valeur={etages} min={2} max={6} affiche={`${etages}`} changer={setEtages} />
        <Curseur nom="Chambres par étage" valeur={parEtage} min={2} max={10} affiche={`${parEtage}`} changer={setPar} />
        <Choix legende="Je ferme à la fois" options={[{ id: "1", nom: "Un étage" }, { id: "2", nom: "Deux étages" }]} valeur={k} choisir={setK} />
        <div className="pb-verdict" aria-live="polite">
          <strong key={p > pas ? "fini" : ouvertes}>{p > pas ? "Hôtel rénové" : `${ouvertes} chambres ouvertes`}</strong>
          <p key={`${p}${duree}${k}`}>{p > pas ? `${chambres} chambres neuves en ${pas * duree} semaines environ, sans jamais fermer l’hôtel.` : `Étape ${p} sur ${pas}, ${duree} semaines. Au total, environ ${pas * duree} semaines que l’on peut étaler sur plusieurs saisons.`}</p>
          <p className="verdict-plus" key={adaptees}>{chambres < 10 ? "Moins de dix chambres : une chambre adaptée seulement s’il y en a au rez-de-chaussée." : `${adaptees} chambre${adaptees > 1 ? "s" : ""} adaptée${adaptees > 1 ? "s" : ""} aux fauteuils à prévoir.`}</p>
        </div>
        <div className="hotel-pas"><button type="button" onClick={() => setPas(p - 1)} disabled={p === 1}>Étape précédente</button><button type="button" onClick={() => setPas(p + 1)} disabled={p > pas}>Étape suivante</button></div>
        <Joindre message={`Hôtel de ${chambres} chambres sur ${etages} étages, rénovation ${n === 1 ? "un étage" : "deux étages"} à la fois.`} />
      </form>
    </div>
  );
}
