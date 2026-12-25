"use client";

import { useMemo, useState } from "react";
import { dessinerPlan, PORTE_PLAN, type Appareil } from "@/lib/plan-bain";

const metres = (cm: number) => `${(cm / 100).toFixed(2).replace(".", ",")} m`;

const Interieur = ({ a }: { a: Appareil }) => {
  const m = 5;
  if (a.id === "bain" && a.nom === "Douche") {
    return <><path d={`M0 0L${a.l} ${a.h}M${a.l} 0L0 ${a.h}`} className="fin" /><circle cx={a.l / 2} cy={a.h / 2} r="5" /></>;
  }
  if (a.id === "bain") {
    const vertical = a.h > a.l;
    return <><rect x={m + 2} y={m + 2} width={a.l - 2 * m - 4} height={a.h - 2 * m - 4} rx="26" /><circle cx={vertical ? a.l / 2 : a.l - 24} cy={vertical ? a.h - 24 : a.h / 2} r="3.5" /></>;
  }
  if (a.id === "vasque") {
    const deux = a.nom.startsWith("Deux");
    const r = Math.min(a.l, 46) * 0.32;
    return <>{(deux ? [0.27, 0.73] : [0.5]).map((k) => <ellipse key={k} cx={a.l / 2} cy={a.h * k} rx={r} ry={r * 1.25} />)}</>;
  }
  if (a.id === "wc") return <ellipse cx={a.l * 0.42} cy={a.h / 2} rx={a.l * 0.36} ry={a.h * 0.38} />;
  return <circle cx={a.l / 2} cy={a.h / 2} r="20" />;
};

/** Le visiteur donne ses dimensions, le plan se redessine à l'échelle et dit ce qui passe. */
export default function PlanBain() {
  const [largeur, setLargeur] = useState(170);
  const [longueur, setLongueur] = useState(260);
  const [bain, setBain] = useState<"douche" | "baignoire">("douche");
  const [wc, setWc] = useState(true);
  const [linge, setLinge] = useState(false);
  const plan = useMemo(() => dessinerPlan({ largeur, longueur, bain, wc, linge }), [largeur, longueur, bain, wc, linge]);
  const aire = ((largeur * longueur) / 10000).toFixed(1).replace(".", ",");
  const { largeur: pl, recul } = PORTE_PLAN;

  const envoyer = () => dispatchEvent(new CustomEvent("mosa:message", {
    detail: `Salle de bain de ${metres(largeur)} sur ${metres(longueur)}, avec ${bain}${wc ? ", WC" : ""}${linge ? ", lave-linge" : ""}.`,
  }));

  return (
    <div className="planbain">
      <div className="planbain-vue">
        <svg viewBox="-62 -52 424 504" role="img" aria-label={`Plan d’une salle de bain de ${metres(largeur)} sur ${metres(longueur)}. ${plan.verdict}`}>
          <g style={{ transform: `translate(${(300 - largeur) / 2}px, ${(400 - longueur) / 2}px)` }}>
            <rect className="pb-sol" x="0" y="0" width={largeur} height={longueur} />
            <g className="pb-cotes">
              <path d={`M0 -26H${largeur}M0 -32V-20M${largeur} -32V-20`} />
              <text x={largeur / 2} y="-33">{metres(largeur)}</text>
              <path d={`M-26 0V${longueur}M-32 0H-20M-32 ${longueur}H-20`} />
              <text transform={`translate(-33 ${longueur / 2}) rotate(-90)`}>{metres(longueur)}</text>
            </g>
            {plan.appareils.map((a) => (
              <g key={a.id} className={`pb-appareil pb-${a.id}`} style={{ transform: `translate(${a.x}px, ${a.y}px)` }}>
                <rect width={a.l} height={a.h} />
                <Interieur a={a} />
                <text x={a.l / 2} y={a.h / 2} className={a.l < a.h && a.l < 60 ? "debout" : undefined} style={{ transformOrigin: `${a.l / 2}px ${a.h / 2}px` }}>{a.nom}</text>
              </g>
            ))}
            <path className="pb-mur" d={`M${recul} ${longueur + 4}H-4V-4H${largeur + 4}V${longueur + 4}H${recul + pl}`} />
            {plan.coulissante
              ? <path className="pb-porte" d={`M${recul + 4} ${longueur + 13}H${recul + pl + 4}`} />
              : <path className="pb-porte" d={`M${recul} ${longueur + 4}V${longueur + 4 - pl}A${pl} ${pl} 0 0 1 ${recul + pl} ${longueur + 4}`} />}
          </g>
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        <div className="surface surface--papier">
          <label htmlFor="pb-largeur">Largeur</label>
          <output htmlFor="pb-largeur" key={largeur}>{metres(largeur)}</output>
          <input id="pb-largeur" type="range" min={100} max={300} step={5} value={largeur} onChange={(e) => setLargeur(+e.target.value)} style={{ "--v": (largeur - 100) / 200 } as React.CSSProperties} />
        </div>
        <div className="surface surface--papier">
          <label htmlFor="pb-longueur">Longueur</label>
          <output htmlFor="pb-longueur" key={longueur}>{metres(longueur)}</output>
          <input id="pb-longueur" type="range" min={150} max={400} step={5} value={longueur} onChange={(e) => setLongueur(+e.target.value)} style={{ "--v": (longueur - 150) / 250 } as React.CSSProperties} />
        </div>
        <fieldset>
          <legend>Ce que vous voulez y mettre</legend>
          <div className="pastilles">
            <label><input type="radio" name="pb-bain" checked={bain === "douche"} onChange={() => setBain("douche")} /><span>Douche</span></label>
            <label><input type="radio" name="pb-bain" checked={bain === "baignoire"} onChange={() => setBain("baignoire")} /><span>Baignoire</span></label>
            <label><input type="checkbox" checked={wc} onChange={(e) => setWc(e.target.checked)} /><span>WC</span></label>
            <label><input type="checkbox" checked={linge} onChange={(e) => setLinge(e.target.checked)} /><span>Lave-linge</span></label>
          </div>
        </fieldset>
        <div className={`pb-verdict${plan.tient ? "" : " pb-verdict--non"}`} aria-live="polite">
          <strong key={aire}>{`${aire} m²`}</strong>
          <p key={plan.verdict}>{plan.verdict}</p>
        </div>
        <a className="bouton" href="#devis" onClick={envoyer}>Joindre ce plan à ma demande</a>
      </form>
    </div>
  );
}
