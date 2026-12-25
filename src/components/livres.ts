import { hasard } from "@/components/outils/hasard";

const teintes = ["#1c3f94", "#c9924e", "#33475c", "#8fa399", "#7d2f2f", "#d8cdb9", "#0b5a47", "#b9ab92"];

/** Les dos de livres de l'ouverture : trois rangs de trente. */
export const livres = Array.from({ length: 90 }, (_, n) => { const h = 22 + hasard(n + 4) * 8, r = Math.floor(n / 30); return { x: (n % 30) * 3.34, y: +(r * 33.4 + 31.4 - h).toFixed(2), h: +h.toFixed(2), c: teintes[Math.floor(hasard(n + 300) * 8)], i: +((r * 0.26) + ((n % 30) / 30) * 0.45).toFixed(3) }; });
