"use client";

import { useId, useState } from "react";

/** Le visiteur donne son budget : il part dans la demande de devis, aucun prix n'est affiché. */
export default function MonBudget({ sujet, surface, children, bouton = "Construire mon devis autour" }: { sujet: string; surface?: number; children?: React.ReactNode; bouton?: string }) {
  const id = useId();
  const [somme, setSomme] = useState("");
  const propre = somme.replace(/\D/g, "").slice(0, 7);
  const lisible = propre.replace(/\B(?=(\d{3})+$)/g, "\u202f");
  const envoyer = (e: React.FormEvent) => {
    e.preventDefault();
    dispatchEvent(new CustomEvent("mosa:message", { detail: `Budget (${sujet}) : ${propre ? `environ ${lisible} €` : "à définir ensemble"}.` }));
    if (surface) dispatchEvent(new CustomEvent("mosa:surface", { detail: surface }));
    document.getElementById("devis")?.scrollIntoView();
  };
  return (
    <form className="monbudget" onSubmit={envoyer}>
      {children}
      <label htmlFor={id}>Mon budget, même approximatif</label>
      <div className="monbudget-champ">
        <input id={id} type="text" inputMode="numeric" autoComplete="off" value={lisible} onChange={(e) => setSomme(e.target.value)} placeholder="Votre montant" />
        <span aria-hidden="true">€</span>
      </div>
      <button type="submit" className="bouton bouton--clair">{bouton}</button>
    </form>
  );
}
