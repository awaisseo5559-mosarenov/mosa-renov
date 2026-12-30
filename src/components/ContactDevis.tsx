"use client";

import { useState } from "react";
import Devis, { basculer } from "@/components/Devis";
import Immeuble from "@/components/Immeuble";
import type { travaux } from "@/content/demande";

/** Ce que chaque choix colore dans le dessin. Un clic sur la pièce coche le même choix. */
const pieces: Partial<Record<(typeof travaux)[number], string[]>> = {
  "la salle de bain": ["bain"],
  "la cuisine": ["cuisine"],
  "les peintures et les sols": ["studio"],
  "une extension": ["maison"],
  "la façade ou la toiture": ["toiture", "facade"],
  "des locaux professionnels": ["bureaux", "boutique"],
  "les parties communes": ["communs"],
  // En dernier : un clic sur la cuisine doit cocher la cuisine, pas la rénovation complète.
  "la rénovation complète": ["appartement", "bain", "cuisine", "studio"],
};
const reseaux = "l’électricité ou la plomberie";

/** Le formulaire de contact et l'immeuble du site : les pièces choisies prennent leurs couleurs. */
export default function ContactDevis({ children }: { children: React.ReactNode }) {
  const [choisis, choisir] = useState<string[]>([]);
  const peints = choisis.flatMap((t) => pieces[t as keyof typeof pieces] ?? []);
  const toucher = (id: string) => {
    const t = Object.entries(pieces).find(([, l]) => l.includes(id))?.[0];
    if (t) choisir(basculer(t));
  };
  return (
    <section className="rdv" id="devis">
      <div className="rdv-gauche">
        <div className="rdv-tete">{children}</div>
        <figure>
          <svg viewBox="60 30 1120 870" role="img" aria-label="Coupe d’un immeuble et d’une maison. Les pièces choisies dans le formulaire se colorent.">
            <Immeuble actif={null} peints={peints} choisir={toucher} />
            <g className={`rdv-reseaux${choisis.includes(reseaux) ? " actif" : ""}`} aria-hidden="true">
              <path d="M306 880V262M306 330H214M306 452H232M306 560H180M306 700H190" />
              <path d="M314 880V262M314 300H420M314 410H440M314 540H470M314 690H450" />
            </g>
          </svg>
          <figcaption>Touchez une pièce du dessin, elle s’ajoute à votre demande.</figcaption>
        </figure>
      </div>
      <div className="rdv-form">
        <h2>Votre demande de devis</h2>
        <Devis selection={[choisis, choisir]} />
      </div>
    </section>
  );
}
