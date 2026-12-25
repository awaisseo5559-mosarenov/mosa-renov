"use client";

import { useState } from "react";

type Point = { id: string; court: string; titre: string; texte: string };

/** Un devis type. On touche une zone, ou un bouton, et l'explication arrive. */
export default function LireDevis({ points }: { points: Point[] }) {
  const [i, setI] = useState(0);
  const zone = (id: string) => {
    const k = points.findIndex((p) => p.id === id);
    return { className: `ld-zone ld-${id}${k === i ? " actif" : ""}`, onClick: () => setI(k) };
  };
  return (
    <div className="lire">
      <div className="lire-feuille" aria-hidden="true">
        <div {...zone("qui")}><b>Entreprise</b><span>12, rue de l’Exemple, Paris</span><span>SIRET, assureur décennal</span></div>
        <div {...zone("quand")}><b>Devis n° 1</b><span>Valable 2 mois</span><span>Début le 2 mars, 10 jours</span></div>
        <div {...zone("avant")}>
          <p><span>Protection des sols et des meubles</span><span>1 ens.</span></p>
          <p><span>Dépose du papier peint</span><span>52 m²</span></p>
          <p><span>Rebouchage, enduit, ponçage</span><span>52 m²</span></p>
        </div>
        <div {...zone("quoi")}>
          <p><span>Peinture mate, deux couches</span><span>52 m²</span></p>
          <p><span>Peinture du plafond</span><span>20 m²</span></p>
          <p><span>Plinthes et porte, satinée</span><span>18 m</span></p>
        </div>
        <div {...zone("dechets")}><p><span>Enlèvement des déchets, dépôt en déchèterie professionnelle</span><span>0,5 m³</span></p></div>
        <div {...zone("tva")}><p><span>Total HT</span><i /></p><p><span>TVA 10 %</span><i /></p><p><b>Total TTC</b><i /></p></div>
        <div {...zone("signer")}><span>Bon pour accord, date et signature</span><svg viewBox="0 0 140 40"><path d="M6 28C20 4 28 6 24 22s-10 14-4 6 22-20 24-12-12 18-2 12 14-16 20-12-6 14 4 10 16-14 24-10 10 8 40 0" /></svg></div>
      </div>
      <div className="lire-texte">
        <div className="coupe-choix" role="group" aria-label="Choisir une partie du devis">
          {points.map((p, k) => <button key={p.id} type="button" aria-current={k === i ? "true" : undefined} onClick={() => setI(k)}>{p.court}</button>)}
        </div>
        <ol className="coulisses-liste">
          {points.map((p, k) => <li key={p.id} className={k === i ? "actif" : undefined}><h3>{p.titre}</h3><p>{p.texte}</p></li>)}
        </ol>
      </div>
    </div>
  );
}
