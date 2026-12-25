"use client";

import Link from "next/link";
import { animationsActives } from "@/lib/anim";

/** Place le curseur dans la barre de devis si elle est à l'écran, sinon mène au formulaire complet de la page. */
export default function LienDevis({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <Link
      href="/#devis"
      className={className}
      onClick={(e) => {
        const barre = document.getElementById("devis-rapide");
        const r = barre?.getBoundingClientRect();
        const visible = r && r.top < innerHeight * 0.85 && r.bottom > 120;
        const cible = visible ? barre : (document.getElementById("devis") ?? barre);
        if (!cible) return;
        e.preventDefault();
        if (cible === barre) {
          barre.scrollIntoView({ block: "nearest" });
          barre.querySelector<HTMLInputElement>("input[name=codePostal], input[name=message]")?.focus();
          return;
        }
        cible.scrollIntoView({ behavior: animationsActives() ? "smooth" : "auto" });
        history.replaceState(null, "", "#devis");
      }}
    >
      {children}
    </Link>
  );
}
