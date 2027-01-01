"use client";

import { useState } from "react";
import { familles, type Famille } from "@/content/chantiers";

/** Le tri de la galerie. Les photos sont rendues par la page : ici, on ne fait que masquer les autres familles. */
export default function Galerie({ photos }: { photos: { famille: Famille; large: boolean; cle: string; vue: React.ReactNode }[] }) {
  const [choix, setChoix] = useState<Famille | "tout">("tout");
  return (
    <>
      <div className="galerie-tri" role="group" aria-label="Choisir un type de travaux">
        {[{ id: "tout" as const, nom: "Toutes les photos" }, ...familles].map((f) => (
          <button key={f.id} type="button" aria-pressed={choix === f.id} onClick={() => setChoix(f.id)}>{f.nom}</button>
        ))}
      </div>
      <ul className="galerie" key={choix}>
        {photos.filter((p) => choix === "tout" || p.famille === choix).map((p) => <li key={p.cle} className={p.large ? "large" : undefined}>{p.vue}</li>)}
      </ul>
    </>
  );
}
