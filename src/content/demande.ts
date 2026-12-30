/** Choix proposés dans les deux formulaires, écrits en minuscules pour se lire aussi dans une phrase. */
export const biens = ["un appartement", "une maison", "un studio", "des bureaux", "une boutique", "un restaurant", "un hôtel", "un immeuble"] as const;
export const travaux = ["la rénovation complète", "la salle de bain", "la cuisine", "les peintures et les sols", "l’électricité ou la plomberie", "une extension", "la façade ou la toiture", "des locaux professionnels", "les parties communes", "autre chose"] as const;
export const delais = ["dès que possible", "dans les trois mois", "dans l’année", "je me renseigne"] as const;
export const majuscule = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
