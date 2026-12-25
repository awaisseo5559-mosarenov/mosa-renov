"use client";

import { useEffect, useLayoutEffect } from "react";
import { animationsActives, retablirAnimations } from "@/lib/anim";

/** Défilement adouci à la molette, uniquement sur ordinateur et si l'animation est acceptée. */
export default function Defilement() {
  useLayoutEffect(retablirAnimations, []);
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || !animationsActives()) return;
    let arreter = () => {};
    let annule = false;
    import("lenis").then(({ default: Lenis }) => {
      if (annule) return;
      const lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: { offset: -84 } });
      arreter = () => lenis.destroy();
    });
    return () => { annule = true; arreter(); };
  }, []);
  return null;
}
