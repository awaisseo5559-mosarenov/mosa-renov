import type { ModeleDevis } from "@/components/outils/LignesDevis";
import { typo } from "@/lib/typo";

export const modelePeinture: ModeleDevis = typo({
  titre: "Devis peinture", legende: "Chez vous, il y a", sujet: "un devis peinture", depart: ["fissures"],
  base: ["Protection des sols et des meubles", "Lessivage, ponçage, dépoussiérage", "Sous-couche", "Deux couches sur les murs", "Nettoyage de fin de chantier"],
  options: [
    { id: "fissures", nom: "Des fissures ou des trous", ligne: "Rebouchage et bandes", raison: "Une fissure simplement repeinte revient en quelques mois. Il faut l’ouvrir, la reboucher et parfois poser une bande." },
    { id: "papier", nom: "Du papier peint à enlever", ligne: "Dépose du papier peint, enduit", raison: "Sous le papier, le mur est rarement lisse. Le devis doit dire si l’enduit est compris après la dépose." },
    { id: "plafond", nom: "Des plafonds à refaire", ligne: "Plafonds, en peinture mate", raison: "Un plafond se compte à part : le travail est plus lent, et une tache ancienne demande un produit qui la bloque." },
    { id: "boiseries", nom: "Portes, plinthes, radiateurs", ligne: "Boiseries et radiateurs", raison: "Ce sont les éléments les plus longs à peindre. Demandez qu’ils soient comptés à la pièce ou au mètre." },
    { id: "tache", nom: "Une tache d’humidité", ligne: "Fond bloquant, cause traitée", raison: "On cherche d’abord d’où vient l’eau. Peindre avant que le mur soit sec, c’est payer deux fois." },
  ],
});

export const modeleBain: ModeleDevis = typo({
  titre: "Devis salle de bain", legende: "Votre projet", sujet: "un devis salle de bain", depart: ["deplacer"],
  base: ["Dépose et évacuation des gravats", "Plomberie et évacuations", "Étanchéité sous le carrelage", "Carrelage, pose et joints", "Meuble, robinets, WC posés"],
  options: [
    { id: "deplacer", nom: "On déplace la douche ou le WC", ligne: "Évacuations déplacées, pente", raison: "Le WC et la douche ont besoin de pente jusqu’à la colonne. Le devis doit dire où passent les tuyaux et si le sol monte." },
    { id: "plainpied", nom: "Une douche de plain-pied", ligne: "Receveur encastré ou chape", raison: "Il faut gagner quelques centimètres dans le sol. En appartement, on vérifie avant ce que le plancher permet." },
    { id: "elec", nom: "L’électricité est ancienne", ligne: "Prises, spots, liaison à la terre", raison: "Une salle de bain a ses propres règles : distances autour de l’eau, différentiel de 30 mA, pièces métalliques reliées à la terre." },
    { id: "air", nom: "Pas de fenêtre", ligne: "Ventilation mécanique", raison: "Sans air qui sort, la peinture cloque et les joints noircissent en un hiver." },
    { id: "murs", nom: "Des murs abîmés", ligne: "Doublage en plaque hydrofuge", raison: "Le carrelage demande un support plat et sain. Mieux vaut une ligne de plus qu’un mur qui sonne creux." },
  ],
});
