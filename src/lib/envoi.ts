"use client";

import { useRef, useState } from "react";

export type Etat = "pret" | "envoi" | "envoye" | "erreur";

/** Envoi d'un formulaire vers /api/devis/, commun à la barre du haut et au formulaire complet. */
export function useEnvoi() {
  const [etat, setEtat] = useState<Etat>("pret");
  const [message, setMessage] = useState("");
  const retour = useRef<HTMLParagraphElement>(null);

  async function envoyer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    // Plusieurs travaux cochés partent dans une seule ligne.
    const donnees = { ...Object.fromEntries([...new Set(f.keys())].map((k) => [k, f.getAll(k).join(", ")])), page: location.pathname };
    setEtat("envoi");
    try {
      const r = await fetch("/api/devis/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(donnees) });
      const corps = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(corps.erreur);
      setEtat("envoye");
      requestAnimationFrame(() => retour.current?.focus({ preventScroll: true }));
    } catch (x) {
      setMessage((x instanceof Error && x.message) || "La demande n’est pas partie. Vérifiez votre connexion et réessayez.");
      setEtat("erreur");
    }
  }
  return { etat, message, retour, envoyer };
}
