import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Illustre, Reperes, Tableau } from "@/components/Service";
import { A, ELEC, I, M, P, PEINTURE, PLACO, SOLS, X, Z } from "@/content/liens";

export const chemin = PEINTURE;

export const meta: Contenu["meta"] = {
  titre: "Peintre à Paris et en Île-de-France : murs, plafonds | Mosa Renov",
  description:
    "Entreprise de peinture à Paris et en Île-de-France pour appartements, maisons et bureaux. Préparation des murs, plafonds, boiseries. Devis à votre budget.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Peinture",
  titre: "Peintre à Paris et en Île-de-France",
  texte: "La couleur, c’est la récompense. Le vrai travail est dessous : reboucher, enduire, poncer, puis regarder le mur de profil avec une lampe.",
  ancre: "#lumiere",
  lien: "Voir ce que la lumière révèle",
  photo: "peintre-echafaudage-plafond",
  alt: "Peintre debout sur un échafaudage en train de préparer un plafond",
});

export const bref: Bref = typo({
  texte:
    "Un peintre à Paris passe environ deux tiers de son temps à préparer les murs, et un tiers à les peindre. Pour un appartement de 50 m², comptez une semaine si les murs sont sains, deux à trois s’il faut tout enduire. Nous travaillons dans des logements vides ou habités, pièce par pièce, et nous laissons la poussière dehors.",
  reperes: [
    ["Durée", "Une à trois semaines pour 50 m²"],
    ["Couches", "Une impression, puis deux de finition"],
    ["À vérifier", "Le plomb, dans les immeubles d’avant 1949"],
    ["Budget", "Réglé par la préparation, pas par la couleur"],
  ],
});

export const lumiere: Entete = typo({
  titre: "Votre mur, vu par le soleil de cinq heures",
  texte: "Un mur paraît lisse à midi et bosselé le soir. Baissez le soleil, changez la préparation et la finition, puis décidez si cela vaut la peine de tout enduire.",
  note: "Simulation. Les finitions C, B et A sont celles de la norme des travaux de peinture, le DTU 59.1. Sans précision sur le devis, c’est la finition B qui s’applique.",
  sources: [{ nom: "Fédération française du bâtiment", url: "https://www.ffbatiment.fr/techniques-batiment/amenagement-finitions/peinture/calepin/calepin-chantier-travaux-de-peinture" }],
});

export const finitions: Tableau = typo({
  titre: "Peinture mate, velours ou satinée ?",
  texte: "Le mat cache les défauts, le satiné résiste aux doigts. Le velours fait un peu des deux. Voici ce que nous posons, pièce par pièce.",
  colonnes: ["Pièce", "Ce que nous conseillons", "Pourquoi"],
  lignes: [
    { nom: "Le plafond", a: "Mat", b: "Il ne renvoie pas la lumière, donc les joints disparaissent", chemin: PEINTURE + "peinture-plafond/" },
    { nom: "Le salon et les chambres", a: "Mat ou velours", b: "Des couleurs profondes, et peu de frottements", chemin: PEINTURE + "peinture-interieure/" },
    { nom: "L’entrée et le couloir", a: "Velours lessivable ou satiné", b: "Les sacs et les mains passent tous les jours" },
    { nom: "La cuisine et la salle de bain", a: "Satiné prévu pour pièces humides", b: "La vapeur et les éclaboussures s’essuient", chemin: "/renovation-interieure/renovation-salle-de-bain/" },
    { nom: "Les portes et les moulures", a: "Satiné ou laque", b: "Le bois se touche, il doit pouvoir se laver", chemin: PEINTURE + "peinture-boiseries-moulures/" },
  ],
});

export const prestations: Reperes = typo({
  titre: "Tout ce que fait notre peintre",
  texte: "Dans un appartement ancien, on a rarement besoin d’un seul de ces savoir-faire.",
  liste: [
    { nom: "Peinture intérieure", valeur: "Murs d’appartement", texte: "Protection, reprises, impression, deux couches. La pièce vous est rendue propre, prises remontées.", chemin: PEINTURE + "peinture-interieure/", lien: "La peinture d’appartement" },
    { nom: "Plafonds", valeur: "Sans traces ni reprises", texte: "On peint d’un seul trait, à deux si la pièce est grande. Une auréole d’eau se bloque avant, sinon elle revient.", chemin: PEINTURE + "peinture-plafond/", lien: "Repeindre un plafond" },
    { nom: "Enduit et lissage", valeur: "Le mur parfaitement plat", texte: "Deux passes croisées, ponçage à l’aspirateur, contrôle à la lampe. Indispensable pour un mat très sombre ou un satiné.", chemin: PEINTURE + "enduit-lissage-murs/", lien: "Lisser un mur" },
    { nom: "Toile de verre", valeur: "Pour les murs fatigués", texte: "Elle tient les microfissures et les vieux plâtres. On la recouvre d’enduit si l’on ne veut pas voir sa trame.", chemin: PEINTURE + "pose-toile-de-verre/", lien: "La toile de verre" },
    { nom: "Papier peint", valeur: "Raccords au millimètre", texte: "Un panoramique dans une chambre, un motif dans l’entrée. Le mur se prépare comme pour une peinture.", chemin: PEINTURE + "pose-papier-peint/", lien: "Poser un papier peint" },
    { nom: "Boiseries et moulures", valeur: "Le travail au pinceau", texte: "Portes, plinthes, corniches, lambris. C’est long, et c’est ce que l’on regarde le plus dans un haussmannien.", chemin: PEINTURE + "peinture-boiseries-moulures/", lien: "Les boiseries" },
  ],
});

export const conseils: Illustre = typo({
  titre: "Ce que nous faisons avant d’ouvrir le pot",
  texte: "Un bon peintre salit peu et parle beaucoup de poussière. Voici ce que vous verrez chez vous le premier jour.",
  photo: "piece-blanche-escabeau",
  alt: "Pièce blanche fraîchement repeinte avec un escabeau en bois et une chaise",
  liste: [
    { nom: "On protège", texte: "Le sol au carton fort, les meubles au centre sous un film, les radiateurs emballés. Les poignées sont démontées, pas contournées." },
    { nom: "On teste", texte: "Dans un immeuble d’avant 1949, on cherche le plomb dans les anciennes couches. S’il y en a, on ne ponce pas à sec.", chemin: A + "renovation-appartement-ancien/", lien: "Rénover dans l’ancien" },
    { nom: "On répare", texte: "Les fissures sont ouvertes, armées, rebouchées. Une fissure qui bouge encore demande un maçon avant un peintre.", chemin: M + "maconnerie/", lien: "La maçonnerie" },
    { nom: "On échantillonne", texte: "Deux carrés d’un mètre sur le mur, à voir le matin et le soir. Une couleur choisie sur un nuancier paraît toujours plus foncée une fois au mur." },
    { nom: "On aère", texte: "Des peintures à l’eau, peu odorantes. On peut dormir dans l’appartement, dans une autre pièce, le soir même." },
  ],
});

export const deroule: Deroule = typo({
  titre: "Une pièce, cinq jours",
  texte: "Pour une chambre ou un salon de taille courante, murs et plafond, avec un enduit complet.",
  etapes: [
    { nom: "Protéger et ouvrir", duree: "Jour 1", texte: "Protection, lessivage, fissures ouvertes, premier rebouchage." },
    { nom: "Enduire", duree: "Jour 2", texte: "Une première passe d’enduit, puis une seconde quand elle est sèche." },
    { nom: "Poncer et imprimer", duree: "Jour 3", texte: "Ponçage avec aspiration, contrôle à la lampe, couche d’impression. C’est elle qui évite les taches mates." },
    { nom: "Le plafond, puis les murs", duree: "Jour 4", texte: "On finit toujours par le bas. Première couche partout, et l’on attend le temps inscrit sur le pot." },
    { nom: "Finir et nettoyer", duree: "Jour 5", texte: "Deuxième couche, plinthes, retouches à la lumière du jour. Les prises sont remontées, les meubles remis en place." },
  ],
});

export const budget: Budget = typo({
  titre: "Un peintre à votre budget",
  texte: "Deux devis de peinture peuvent aller du simple au triple pour la même pièce. La différence est presque toujours dans la préparation.",
  postes: [
    { nom: "Choisir ses murs", note: "Enduit complet sur le mur face à la fenêtre, simple reprise sur les autres. L’œil ne verra pas la différence.", chemin: PEINTURE + "enduit-lissage-murs/" },
    { nom: "Le mat", note: "Il pardonne les petits défauts. Sur un mur moyen, il évite une passe d’enduit." },
    { nom: "Moins de couleurs", note: "Chaque teinte en plus demande des découpes et un pot entamé. Deux ou trois suffisent à un appartement." },
    { nom: "Vider les pièces", note: "Une pièce vide se peint bien plus vite. Même la moitié des meubles en moins se sent sur le devis." },
    { nom: "Grouper", note: "Tout repeindre en une fois coûte moins que de revenir trois fois, surtout pour les protections." },
    { nom: "Votre part", note: "Décoller l’ancien papier, démonter les tringles, lessiver : dites-nous ce que vous voulez faire.", chemin: P },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions à un peintre",
  liste: [
    { q: "Comment choisir un peintre à Paris ?", r: "Regardez ce que le devis dit de la préparation. Il doit nommer les reprises, l’enduit, le ponçage, le nombre de couches et la marque ou la qualité de la peinture. Demandez aussi l’assurance et le SIRET. Un prix au mètre carré sans ces lignes ne veut rien dire." },
    { q: "Peinture mate ou satinée pour les murs ?", r: "Mate pour un salon, une chambre ou un mur imparfait. Satinée pour une cuisine, une salle de bain ou un couloir étroit. Entre les deux, le velours lessivable convient à presque toutes les pièces à vivre." },
    { q: "Combien de couches de peinture faut-il ?", r: "Une couche d’impression sur un enduit neuf ou un mur foncé, puis deux couches de finition. Passer d’un bleu nuit à un blanc peut en demander une de plus. Une seule couche laisse presque toujours des traces de rouleau." },
    { q: "Combien de temps pour repeindre un appartement ?", r: "Environ une semaine pour 50 m² avec des murs en bon état, deux à trois avec un enduit complet, les portes et les moulures. Nous avançons pièce par pièce si vous restez sur place.", chemin: PEINTURE + "peinture-interieure/", lien: "Peindre un appartement" },
    { q: "Peut-on peindre sur du papier peint ?", r: "On peut si le papier est bien collé partout, sans relief ni couche vinyle. Le résultat reste fragile. Sur un mur ancien, le décoller révèle souvent des fissures qu’il valait mieux voir." },
    { q: "Faut-il peindre avant ou après le parquet ?", r: "Avant la pose d’un parquet neuf. Pour un parquet ancien que l’on ponce, on peint d’abord, on ponce ensuite, et on garde une retouche de plinthes pour la fin.", chemin: SOLS + "parquet/poncage-parquet/", lien: "Le ponçage de parquet" },
    { q: "Combien coûte un peintre à Paris ?", r: "L’état des murs, la hauteur sous plafond, les boiseries et le mobilier à déplacer font le prix. Donnez-nous la somme que vous avez en tête. Nous vous dirons quel niveau de finition elle permet, et sur quels murs le mettre." },
  ],
});

export const suite: Contenu["suite"] = { titre: "Autour de la peinture", texte: "Ce qui se fait juste avant, juste après, et les quartiers où nos peintres travaillent." };
export const cheminsVoisins = [
  PEINTURE + "peinture-interieure/", PEINTURE + "enduit-lissage-murs/", PLACO + "platre-moulures/", ELEC, SOLS + "parquet/", A + "renovation-appartement-haussmannien/", I + "renovation-cage-escalier/", X + "ravalement-facade/",
  Z + "paris-7/", Z + "paris-11/", Z + "paris-15/", Z + "paris-16/", "/devis-gratuit/peinture/"
];
