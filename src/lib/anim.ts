/**
 * Préférence d'animation : le réglage du système par défaut, ou le choix du visiteur.
 * Le script est exécuté avant le premier affichage et pose data-anim sur <html>.
 */
export const CLE = "mosa-anim";

export const scriptAnim = `(function(){var c;try{c=localStorage.getItem("${CLE}")}catch(e){}
var r=matchMedia("(prefers-reduced-motion: reduce)").matches;
var d=document.documentElement;d.dataset.anim=c||(r?"non":"oui");d.dataset.reduit=r?"oui":"non"})()`;

/** Si React a dû redessiner toute la page, les attributs de <html> sont perdus : on les remet. */
export function retablirAnimations() {
  const d = document.documentElement;
  if (d.dataset.anim) return;
  let choix: string | null = null;
  try { choix = localStorage.getItem(CLE); } catch {}
  const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
  d.dataset.anim = choix || (reduit ? "non" : "oui");
  d.dataset.reduit = reduit ? "oui" : "non";
}

export const animationsActives = () => document.documentElement.dataset.anim === "oui";

export function basculerAnimations() {
  try {
    localStorage.setItem(CLE, animationsActives() ? "non" : "oui");
  } catch {}
  location.reload();
}
