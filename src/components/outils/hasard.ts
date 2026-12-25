/** Un faux hasard, identique sur le serveur et dans tous les navigateurs. */
export const hasard = (i: number) => (((i + 17) * 7919 + (i + 3) * (i + 3) * 104729) % 9973) / 9973;
