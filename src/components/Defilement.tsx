"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";
import { animationsActives, retablirAnimations } from "@/lib/anim";

/**
 * Défilement adouci à la molette, uniquement sur ordinateur et si l'animation est acceptée.
 * Il repart de zéro à chaque page : sinon l'élan de la page quittée emmène la nouvelle jusqu'en bas.
 * L'arrêt se fait dans un effet de mise en page, avant que Next ne remonte en haut.
 */
export default function Defilement() {
  const chemin = usePathname();
  useLayoutEffect(retablirAnimations, []);
  useLayoutEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || !animationsActives()) return;
    let arreter = () => {};
    let annule = false;
    import("lenis").then(({ default: Lenis }) => {
      if (annule) return;
      const lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: { offset: -84 } });
      arreter = () => lenis.destroy();
    });
    return () => { annule = true; arreter(); };
  }, [chemin]);
  return null;
}
