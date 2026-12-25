"use client";

/** Envoie le résultat d'un outil dans le formulaire. */
export default function Joindre({ message, surface, children = "Joindre ce résultat à ma demande" }: { message: string; surface?: number; children?: React.ReactNode }) {
  const envoyer = () => {
    dispatchEvent(new CustomEvent("mosa:message", { detail: message }));
    if (surface) dispatchEvent(new CustomEvent("mosa:surface", { detail: surface }));
  };
  return <a className="bouton" href="#devis" onClick={envoyer}>{children}</a>;
}
