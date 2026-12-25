"use client";

import { useState } from "react";
import FeuilleDevis from "@/components/FeuilleDevis";
import MonBudget from "@/components/MonBudget";
import type { Article, Choix } from "@/content/prix";

/** On coche, on ajuste, on donne son budget : la liste part avec la demande. */
export default function Composer({ articles, depart }: { articles: Article[]; depart: Choix[] }) {
  const [choix, setChoix] = useState<Choix[]>(depart);

  const basculer = (a: Article) => setChoix((c) => (c.some((x) => x.id === a.id) ? c.filter((x) => x.id !== a.id) : [...c, { id: a.id, quantite: a.depart }]));
  const regler = (a: Article, sens: 1 | -1) =>
    setChoix((c) => c.map((x) => (x.id === a.id ? { ...x, quantite: Math.min(a.plafond, Math.max(a.pas, x.quantite + sens * a.pas)) } : x)));

  const liste = articles.flatMap((a) => choix.filter((c) => c.id === a.id).map((c) => a.nom.toLowerCase() + (a.unite ? ` ${c.quantite} ${a.unite}` : c.quantite > 1 ? ` x ${c.quantite}` : ""))).join(", ");

  return (
    <div className="composer">
      <div>
      <ul className="composer-liste">
        {articles.map((a) => {
          const c = choix.find((x) => x.id === a.id);
          return (
            <li key={a.id} className={c ? "choisi" : undefined}>
              <label>
                <input type="checkbox" checked={!!c} onChange={() => basculer(a)} />
                <span>{a.nom}<em>{a.astuce}</em></span>
              </label>
              {c && (
                <div className="compteur" role="group" aria-label={`Quantité, ${a.nom}`}>
                  <button type="button" aria-label="Moins" onClick={() => regler(a, -1)} disabled={c.quantite <= a.pas}>&minus;</button>
                  <output key={c.quantite}>{`${c.quantite}${a.unite ? ` ${a.unite}` : ""}`}</output>
                  <button type="button" aria-label="Plus" onClick={() => regler(a, 1)} disabled={c.quantite >= a.plafond}>+</button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {choix.length > 0 && <a className="composer-total" href="#budget-compose" aria-hidden="true" tabIndex={-1}><span key={choix.length}>{`${choix.length} ${choix.length > 1 ? "travaux choisis" : "travail choisi"}`}</span><strong>Mon budget</strong></a>}
      </div>
      <div className="composer-feuille" id="budget-compose" aria-live="polite">
        {choix.length ? (
          <FeuilleDevis titre="Votre liste" articles={articles} choix={choix}>
            <MonBudget sujet={liste} bouton="Demander une proposition" />
          </FeuilleDevis>
        ) : (
          <div className="feuille"><p className="feuille-titre">Votre liste</p><p>Cochez un premier travail pour commencer.</p></div>
        )}
      </div>
    </div>
  );
}
