import { typo } from "@/lib/typo";
import type { Accord, Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Illustre, Reperes } from "@/components/Service";
import { A, BOIS, C, ELEC, I, MACON, P, PLACO, R, SOLS, Z } from "@/content/liens";

export const chemin = C + "cuisine-ouverte/";

export const meta: Contenu["meta"] = {
  titre: "Cuisine ouverte à Paris : îlot, bar, mur porteur | Mosa Renov",
  description:
    "Cuisine ouverte sur salon à Paris et en Île-de-France, en 20, 25 ou 30 m² : îlot, bar, semi-ouverte ou verrière. Vérifiez le mur et donnez votre budget.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Cuisine ouverte",
  titre: "Cuisine ouverte sur le salon",
  texte: "On cuisine, on parle, on surveille les devoirs. Une cloison tombe et l’appartement change de rythme. Encore faut-il savoir laquelle.",
  ancre: "#ouvrir",
  lien: "Essayer sur un plan",
  photo: "cuisine-ouverte-ilot-tabourets",
  alt: "Cuisine ouverte sur le séjour avec grand îlot, tabourets et meubles en bois clair",
});

export const bref: Bref = typo({
  texte:
    "Une cuisine ouverte demande deux à six semaines de travaux. Si la cloison est légère, on l’enlève en deux jours sans autorisation. Si le mur porte, il faut une étude, un vote de la copropriété et plusieurs mois de préparation. À partir de 30 m² au total, un îlot central devient confortable. En dessous, un bar ou une table rend mieux service.",
  reperes: [
    ["Cloison légère", "Deux jours de dépose, sans vote"],
    ["Mur porteur", "Étude, vote, puis une à deux semaines"],
    ["Îlot", "À l’aise à partir de 30 m² cuisine et séjour"],
    ["Budget", "Ouvrir à moitié change déjà beaucoup"],
  ],
});

export const ouvrir: Entete = typo({
  titre: "Ouverte, semi-ouverte ou fermée ?",
  texte: "Réglez la surface totale de la cuisine et du séjour, puis ouvrez le mur plus ou moins. Le plan vous dit ce qui tient.",
  note: "Plan de principe, à l’échelle, pour une pièce de 4,20 m de large. Nous comptons 90 cm de passage autour de l’îlot, 1,20 m si l’on cuisine à deux.",
});

export const vivre: Illustre = typo({
  titre: "Ce qui fait qu’on l’aime encore un an après",
  texte: "Une cuisine ouverte se regarde depuis le canapé. Elle s’entend et se sent aussi.",
  photo: "cuisine-semi-ouverte-bar",
  alt: "Cuisine semi-ouverte avec comptoir et tabourets donnant sur une pièce de vie",
  liste: [
    { nom: "L’odeur", texte: "Une hotte reliée à l’extérieur quand c’est possible. Sinon un modèle à recyclage avec de bons filtres, et une fenêtre proche. La ventilation de l’immeuble ne sert jamais à brancher une hotte." },
    { nom: "Le bruit", texte: "Un lave-vaisselle sous 42 décibels et une hotte avec un moteur discret. C’est la ligne du devis qui change vos soirées." },
    { nom: "Le désordre", texte: "Un rebord de quinze centimètres entre l’évier et le salon cache la vaisselle. Un placard à portes rentrantes cache la machine à café.", chemin: BOIS + "placards-bibliotheques/", lien: "Les rangements" },
    { nom: "Le sol", texte: "Le même partout agrandit. Deux sols différents dessinent la cuisine sans mur. On évite seulement la barre de seuil au milieu du passage.", chemin: SOLS + "parquet/pose-parquet/", lien: "Le parquet" },
    { nom: "La lumière", texte: "Trois circuits au moins : le plan de travail, l’îlot, le salon. On éteint la cuisine quand on passe à table.", chemin: ELEC + "eclairage-spots-led/", lien: "L’éclairage" },
  ],
});

export const solutions: Reperes = typo({
  titre: "Cinq façons d’ouvrir une cuisine",
  texte: "Du simple passage au grand plateau. On peut aussi commencer petit et continuer plus tard.",
  liste: [
    { nom: "Retirer la porte", valeur: "Un jour", texte: "On élargit le passage et l’on habille le cadre. Beaucoup de lumière pour très peu de travaux." },
    { nom: "Le passe-plat et le bar", valeur: "Semi-ouverte", texte: "On garde un mètre de mur en bas, avec un plateau pour manger. Les meubles restent, la vaisselle se cache." },
    { nom: "La verrière", valeur: "On voit, on ne sent pas", texte: "Elle laisse passer le jour et retient les odeurs. Avec une porte coulissante, elle se ferme quand on fait frire.", chemin: BOIS + "verriere-atelier/", lien: "La verrière d’atelier" },
    { nom: "La grande porte coulissante", valeur: "Les deux à la fois", texte: "Ouverte toute la journée, fermée pour un dîner. Il faut un mur libre de la même largeur à côté.", chemin: BOIS + "portes/", lien: "Les portes" },
    { nom: "Le mur entier", valeur: "Avec îlot", texte: "La plus belle perspective. Tout ce qui était dans le mur, prises, interrupteurs, radiateur, doit trouver une autre place." },
  ],
});

export const autorisations: { titre: string; texte: string; lignes: Accord[] } = typo({
  titre: "Faut-il une autorisation ?",
  texte: "Frapper sur le mur ne suffit pas à savoir s’il porte. Dans un immeuble ancien, même une cloison mince peut avoir pris du poids avec le temps.",
  lignes: [
    { travaux: "Retirer une cloison légère", accord: "Aucune", note: "On vérifie l’étage du dessus et l’amiante avant de déposer.", chemin: MACON + "demolition-curage/" },
    { travaux: "Ouvrir un mur porteur", accord: "Vote de la copropriété", note: "Avec l’étude d’un bureau de structure et l’avis de l’architecte de l’immeuble.", chemin: MACON + "ouverture-mur-porteur/" },
    { travaux: "Percer la façade pour la hotte", accord: "Copropriété et mairie", note: "Rarement accordé côté rue. On étudie d’abord un ancien conduit ou le recyclage.", chemin: I },
    { travaux: "Déplacer la cuisine dans le séjour", accord: "Selon l’évacuation", note: "Le raccordement à une colonne commune se vote. Regardez aussi quelle pièce se trouve dessous, pour le bruit." },
  ],
});

export const deroule: Deroule = typo({
  titre: "De deux pièces à une seule",
  texte: "Un chantier poussiéreux les trois premiers jours, puis beaucoup plus calme.",
  etapes: [
    { nom: "Identifier le mur", duree: "Une visite", texte: "Plans de l’immeuble, sens du plancher, petit sondage. S’il y a un doute, un ingénieur tranche." },
    { nom: "Déposer", duree: "Deux jours", texte: "Pièces bâchées, aspiration, gravats descendus le jour même. Les réseaux sont coupés et déviés avant." },
    { nom: "Reprendre", duree: "Une semaine", texte: "La trace du mur au plafond et au sol disparaît. C’est la partie la plus délicate sur un parquet ou des moulures.", chemin: PLACO + "platre-moulures/", lien: "Raccorder des moulures" },
    { nom: "Passer les réseaux", duree: "Trois à cinq jours", texte: "L’eau et l’électricité de l’îlot passent par le sol. Il faut de l’épaisseur, ou une petite estrade." },
    { nom: "Poser la cuisine", duree: "Trois à cinq jours", texte: "Meubles, îlot, plan, puis la lumière. On finit par la peinture.", chemin: C + "pose-cuisine/", lien: "La pose de cuisine" },
  ],
});

export const budget: Budget = typo({
  titre: "Ouvrir sans faire exploser le budget",
  texte: "Entre retirer une porte et poser une poutre, il y a un monde. Nous cherchons la solution qui change le plus pour le moins de travaux.",
  postes: [
    { nom: "Le mur", note: "Une ouverture de 1,40 m dans un mur porteur peut suffire à tout changer.", chemin: P + "ouverture-mur-porteur/" },
    { nom: "L’îlot", note: "Sans eau ni plaque, c’est un simple meuble. Il se pose sans toucher au sol." },
    { nom: "Le sol", note: "Garder les deux sols et soigner la jonction, avec une bande de bois ou de carrelage.", chemin: SOLS },
    { nom: "Les meubles", note: "Les caissons peuvent resservir. On change les façades visibles depuis le salon.", chemin: P + "renovation-cuisine/" },
    { nom: "La verrière", note: "Des dimensions standard coûtent bien moins qu’un cadre soudé sur mesure.", chemin: BOIS + "verriere-atelier/" },
    { nom: "En deux temps", note: "On ouvre cette année, on change la cuisine l’an prochain. Les réseaux sont prévus dès le départ." },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur la cuisine ouverte",
  liste: [
    { q: "Quelle surface pour une cuisine ouverte avec îlot central ?", r: "Comptez 30 m² pour la cuisine et le séjour réunis. Un îlot utile mesure au moins 120 × 80 cm, avec 90 cm de passage tout autour. Entre 25 et 30 m², une presqu’île accrochée au mur rend le même service." },
    { q: "Comment aménager une cuisine ouverte sur un salon de 20 m² ?", r: "Une cuisine sur un seul mur, des meubles jusqu’au plafond de la couleur du mur, et une table entre les deux. Pas d’îlot. Un tapis ou un changement de lumière suffit à marquer le salon.", chemin: C, lien: "Les plans de cuisine" },
    { q: "Cuisine ouverte ou fermée : laquelle choisir ?", r: "Ouverte si vous cuisinez en parlant et si l’appartement manque de lumière. Fermée si vous cuisinez fort, souvent, ou si quelqu’un dort dans le salon. La semi-ouverte met presque tout le monde d’accord." },
    { q: "Une cuisine ouverte fait-elle vendre plus cher ?", r: "Elle plaît beaucoup dans les deux et trois-pièces. Dans un grand appartement familial, une partie des acheteurs préfère une porte. Une large ouverture que l’on peut fermer garde les deux publics.", chemin: A, lien: "Rénover un appartement" },
    { q: "Comment éviter les odeurs ?", r: "Une hotte assez puissante pour le volume des deux pièces, allumée cinq minutes avant de cuisiner et laissée dix minutes après. Une plaque avec aspiration intégrée marche bien sur un îlot. La verrière reste la solution la plus sûre." },
    { q: "Peut-on ouvrir une cuisine dans un appartement haussmannien ?", r: "Oui, mais la cuisine y est souvent au bout du couloir. On la déplace alors près du séjour, si les évacuations le permettent, ou l’on ouvre sur la pièce voisine. Les moulures se raccordent.", chemin: A + "renovation-appartement-haussmannien/", lien: "L’appartement haussmannien" },
    { q: "Combien coûte une ouverture de cuisine ?", r: "Le mur fait toute la différence : une cloison est l’affaire de deux jours, un mur porteur demande une étude et une poutre. Dites-nous ce que vous voulez dépenser, et nous vous montrons jusqu’où l’on peut ouvrir.", chemin: P + "ouverture-mur-porteur/", lien: "Ouvrir un mur porteur" },
  ],
});

export const suite: Contenu["suite"] = { titre: "Autour de la cuisine ouverte", texte: "Les métiers qui ouvrent, les pages cuisine et les quartiers où les cloisons tombent le plus." };
export const cheminsVoisins = [
  C + "pose-cuisine/", C + "pose-plan-de-travail/", MACON + "ouverture-mur-porteur/", BOIS + "verriere-atelier/", C + "carrelage-cuisine-credence/", C, P + "renovation-cuisine/", R,
  Z + "paris-3/", Z + "paris-11/", Z + "paris-19/", Z + "paris-20/", "/conseils/amenager-petite-cuisine/", "/conseils/autorisation-travaux-copropriete/"
];
