/**
 * Préférence d'animation : le réglage du système par défaut, ou le choix du visiteur.
 * Le script est exécuté avant le premier affichage et pose data-anim sur <html>.
 */
export const CLE = "mosa-anim";

export const scriptAnim = `(function(){var c;try{c=localStorage.getItem("${CLE}")}catch(e){}
var r=matchMedia("(prefers-reduced-motion: reduce)").matches;
var d=document.documentElement;d.dataset.anim=c||(r?"non":"oui");d.dataset.reduit=r?"oui":"non"})()`;

export const animationsActives = () => document.documentElement.dataset.anim === "oui";

export function basculerAnimations() {
  try {
    localStorage.setItem(CLE, animationsActives() ? "non" : "oui");
  } catch {}
  location.reload();
}
