"use client";

import { useState } from "react";

const CM = 8, METRE = 112, SOL = 232, BONDE = 150, TUYAU = 7;
const fr = (n: number, d = 1) => n.toFixed(d).replace(".", ",").replace(/,0+$/, "");
const demi = (n: number) => Math.round(n * 2) / 2;

/** Hauteur nécessaire sous le carrelage : bonde 7 cm, carrelage 1,5 cm, évacuation à 1,5 %. */
const besoin = (distance: number) => 7 + 1.5 + 1.5 * distance;

function conclure(sol: string, marche: number): { titre: string; texte: string; ok: boolean } {
  const bois = sol === "bois" ? " Sur le bois, on ajoute une natte qui absorbe les mouvements, et le tuyau passe entre les solives, jamais en travers." : "";
  if (sol === "terre") return { ok: true, titre: "De plain-pied", texte: "C’est le cas le plus simple : on ouvre une tranchée dans la dalle jusqu’à l’évacuation, puis on la referme. Il faut seulement retrouver le réseau et refaire la barrière contre l’humidité du sol." };
  if (marche <= 2) return { ok: true, titre: "De plain-pied", texte: `La bonde et la pente tiennent dans l’épaisseur du sol. Une vraie douche à l’italienne est possible.${bois}` };
  if (marche <= 8) return { ok: false, titre: `Il manque ${fr(marche)} cm`, texte: `Deux solutions : un receveur extra-plat avec une bonde basse et une petite marche, ou le sol de toute la pièce relevé d’autant. Dans ce cas, la marche passe à la porte et la douche reste à fleur.${bois}` };
  return { ok: false, titre: `Il manque ${fr(marche)} cm`, texte: `C’est beaucoup pour une marche. Le bon réflexe est de rapprocher la douche de l’évacuation : chaque mètre en moins rend un centimètre et demi.${bois}` };
}

/** Le visiteur décrit son sol : la coupe montre si la bonde et la pente tiennent dedans. */
export default function SolDouche({ sols }: { sols: { id: string; nom: string }[] }) {
  const [sol, setSol] = useState(sols[0].id);
  const [distance, setDistance] = useState(1.5);
  const [creux, setCreux] = useState(6);
  const faut = besoin(distance);
  const place = sol === "terre" ? Math.ceil(faut) : creux;
  const marche = demi(Math.max(0, faut - place));
  const v = conclure(sol, marche);
  const haut = marche <= 2 ? 0 : marche;
  const colonne = BONDE + distance * METRE;
  const y0 = SOL - haut * CM + 5 * CM, y1 = y0 + distance * 1.5 * CM;
  const fond = SOL + place * CM;
  const envoyer = () => dispatchEvent(new CustomEvent("mosa:message", { detail: `Douche à l’italienne : ${sols.find((s) => s.id === sol)!.nom.toLowerCase()}, évacuation à ${fr(distance, 2)} m${sol === "terre" ? "" : `, environ ${creux} cm disponibles sous le sol`}.` }));

  return (
    <div className="planbain sold">
      <div className="planbain-vue">
        <svg viewBox="0 -56 660 496" role="img" aria-label={`Coupe du sol de la douche. ${v.titre}. ${v.texte}`}>
          <rect className="sold-mur" x="40" y="-44" width="610" height={SOL + 44} />
          {/* Structure */}
          <g className={`sold-structure sold-structure--${sol}`} style={{ transform: `translateY(${fond}px)` }}>
            <rect x="40" y="0" width="610" height="260" />
            {sol === "bois"
              ? <path d={[18, 40, 62].map((y) => `M40 ${y}q150 -7 305 0t305 0`).join("") + "M40 84H650"} />
              : <path d={Array.from({ length: 36 }, (_, i) => `M${56 + i * 16.6} ${14 + ((i * 29) % 70)}h${sol === "terre" ? 7 : 4}`).join("")} />}
          </g>
          {/* Ce dont on dispose sous le carrelage */}
          <rect className="sold-chape" x="40" y={SOL} width="610" style={{ height: `${place * CM}px` } as React.CSSProperties} />
          <path className="sold-carrelage" d={`M40 ${SOL}H650V${SOL + 10}H40Z`} />
          <path className="sold-joints" d={Array.from({ length: 15 }, (_, i) => `M${40 + i * 42} ${SOL}v10`).join("")} />
          {/* Sol à relever */}
          <g style={{ opacity: haut ? 1 : 0 }}><path className="sold-releve" d={`M244 ${SOL - haut * CM}H650`} /></g>
          {/* La douche, qui monte quand la hauteur manque */}
          <g className="sold-bouge" style={{ transform: `translateY(${-haut * CM}px)` }}>
            <rect className="sold-socle" x="40" y={SOL} width="204" style={{ height: `${haut * CM}px` } as React.CSSProperties} />
            <path className="sold-douche" d={`M40 ${SOL - 3}L${BONDE - 12} ${SOL + 5}H${BONDE + 12}L244 ${SOL - 3}V${SOL + 10}H40Z`} />
          </g>
          {/* Bonde, tuyau en pente, colonne */}
          <g className="sold-bouge" style={{ transform: `translateY(${-haut * CM}px)` }}>
            <path className="sold-bonde" d={`M${BONDE - 22} ${SOL + 6}H${BONDE + 22}V${SOL + 11}H${BONDE + 14}V${SOL + 56}H${BONDE - 14}V${SOL + 11}H${BONDE - 22}Z`} />
          </g>
          <g className="sold-bouge" style={{ transform: `translate(${BONDE + 12}px, ${y0}px) rotate(${((Math.atan2(y1 - y0, distance * METRE - 12) * 180) / Math.PI).toFixed(2)}deg) scaleX(${((distance * METRE - 12) / 100).toFixed(3)})` }}>
            <rect className="sold-tuyau" x="0" y={-TUYAU} width="100" height={TUYAU * 2} vectorEffect="non-scaling-stroke" /><path className="sold-flux" d="M0 2H100" vectorEffect="non-scaling-stroke" />
          </g>
          <g className="sold-bouge" style={{ transform: `translateX(${colonne}px)` }}><path className="sold-colonne" d="M0 -44H26V436H0Z" /></g>
          {/* Au-dessus : paroi, pomme, eau */}
          <g className="sold-bouge" style={{ transform: `translateY(${-haut * CM}px)` }}>
            <path className="sold-robinet" d="M44 150V52H132" /><path className="sold-pomme" d="M104 52H160L166 62H98Z" />
            <path className="sold-eau" d={Array.from({ length: 7 }, (_, i) => `M${106 + i * 9} ${66 + (i % 2) * 5}V${SOL - 1}`).join("")} />
            <rect className="sold-verre" x="240" y="34" width="5" height={SOL - 36} />
          </g>
          {/* Cotes */}
          <g className="sold-cote">
            <path d={`M28 ${SOL}V${fond}M22 ${SOL}h12M22 ${fond}h12`} />
            <text x="60" y={fond - 9}>{place > 2 ? `${fr(place, 0)} cm` : ""}</text>
            <text className="sold-cote-grande" x={(BONDE + colonne) / 2} y="424" textAnchor="middle">{`${fr(distance, 2)} m`}</text>
            <path d={`M${BONDE} 402H${colonne}M${BONDE} 396v12M${colonne} 396v12`} />
            {haut > 0 && <><path d={`M262 ${SOL}v${-haut * CM}M256 ${SOL}h12M256 ${SOL - haut * CM}h12`} /><text className="sold-manque" x="276" y={SOL - 8}>{`+ ${fr(haut)} cm`}</text></>}
          </g>
        </svg>
      </div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        <fieldset className="sold-sols">
          <legend>Votre sol</legend>
          <div className="pastilles">{sols.map((s) => <label key={s.id}><input type="radio" name="sold-sol" checked={sol === s.id} onChange={() => setSol(s.id)} /><span>{s.nom}</span></label>)}</div>
        </fieldset>
        <div className="surface surface--papier">
          <label htmlFor="sold-distance">Distance jusqu’à l’évacuation</label>
          <output htmlFor="sold-distance" key={distance}>{`${fr(distance, 2)} m`}</output>
          <input id="sold-distance" type="range" min={0.5} max={4} step={0.25} value={distance} onChange={(e) => setDistance(+e.target.value)} style={{ "--v": (distance - 0.5) / 3.5 } as React.CSSProperties} />
        </div>
        <div className={`surface surface--papier${sol === "terre" ? " sold-inutile" : ""}`}>
          <label htmlFor="sold-creux">Hauteur que l’on peut prendre dans le sol</label>
          <output htmlFor="sold-creux" key={sol === "terre" ? "t" : creux}>{sol === "terre" ? "Libre" : `${creux} cm`}</output>
          <input id="sold-creux" type="range" min={0} max={16} step={1} value={creux} disabled={sol === "terre"} onChange={(e) => setCreux(+e.target.value)} style={{ "--v": creux / 16 } as React.CSSProperties} />
        </div>
        <div className={`pb-verdict${v.ok ? "" : " sold-non"}`} aria-live="polite">
          <strong key={v.titre}>{v.titre}</strong>
          <p key={v.texte}>{v.texte}</p>
        </div>
        <a className="bouton" href="#devis" onClick={envoyer}>Joindre ce résultat à ma demande</a>
      </form>
    </div>
  );
}
