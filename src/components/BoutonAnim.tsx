"use client";

import { basculerAnimations } from "@/lib/anim";

/** Les deux libellés sont dans le HTML, la feuille de style montre le bon. */
export default function BoutonAnim({ className }: { className: string }) {
  return (
    <button type="button" className={`bouton-anim ${className}`} onClick={basculerAnimations}>
      <span className="si-non">Activer les animations</span>
      <span className="si-oui">Couper les animations</span>
    </button>
  );
}
