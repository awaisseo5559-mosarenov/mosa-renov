import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Entete, Reperes, Tableau } from "@/components/Service";
import type { Illustre } from "@/components/Service";
import { C, EAU, ELEC, P, PEINTURE, PLACO, R, SOLS, Z } from "@/content/liens";

export const chemin = C + "pose-cuisine/";

export const meta: Contenu["meta"] = {
  titre: "Pose de cuisine à Paris : IKEA ou sur mesure | Mosa Renov",
  description:
    "Pose de cuisine à Paris et en Île-de-France, achetée où vous voulez : IKEA, Leroy Merlin, cuisiniste ou sur mesure. Durée, étapes, devis adapté à votre budget.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Pose de cuisine",
  titre: "Pose de cuisine à Paris et en Île-de-France",
  texte: "Vous l’avez achetée, dessinée, ou elle attend en cartons dans l’entrée. Nous la montons d’aplomb dans un appartement où rien ne l’est.",
  ancre: "#montage",
  lien: "Voir le montage, étape par étape",
  photo: "cuisine-blanche-ilot-bois",
  alt: "Cuisine blanche posée avec îlot en bois, tabourets et suspensions noires",
});

export const bref: Bref = typo({
  texte:
    "La pose d’une cuisine équipée prend deux à cinq jours pour une dizaine de meubles, une fois l’eau et l’électricité prêtes. Nous posons les cuisines IKEA, Leroy Merlin, Castorama, celles des cuisinistes et le sur-mesure. La pose elle-même est la partie courte. Ce qui compte, c’est l’état des murs et l’emplacement des arrivées le jour où les cartons arrivent.",
  reperes: [
    ["Durée", "Deux à cinq jours, sans les travaux d’avant"],
    ["Marques", "Toutes, y compris une cuisine d’occasion"],
    ["Avant de commander", "Nous vérifions vos cotes et votre plan"],
    ["Budget", "Pose seule ou avec les travaux, à vous de voir"],
  ],
});

export const montage: Entete & { etapes: { nom: string; texte: string; piege: string }[]; origines: { id: string; nom: string; texte: string }[] } = typo({
  titre: "Le montage, dans l’ordre",
  texte: "Avancez étape par étape. Dites aussi d’où vient votre cuisine : le travail n’est pas le même.",
  etapes: [
    { nom: "Le mur nu", texte: "On trace le niveau au laser et l’on cherche le point le plus haut du sol. Toute la cuisine part de là.", piege: "Le piège : un sol qui descend de deux centimètres d’un mur à l’autre. C’est courant à Paris." },
    { nom: "Les réseaux", texte: "Arrivées d’eau, évacuation et circuits dédiés sont en place avant le premier meuble, aux cotes du plan.", piege: "Le piège : une prise cachée derrière le four, que l’on ne pourra plus atteindre." },
    { nom: "Le rail et les meubles hauts", texte: "On commence par le haut pour ne pas se pencher sur les meubles bas. Le rail répartit le poids sur tout le mur.", piege: "Le piège : une cloison creuse sans renfort. On le découvre avant, pas après." },
    { nom: "Les meubles bas", texte: "Réglés sur leurs pieds, vissés entre eux, fixés au mur. Un seul plan parfaitement horizontal.", piege: "Le piège : l’angle. Une pièce qui n’est pas d’équerre se rattrape avec un fileur discret." },
    { nom: "Le plan de travail", texte: "Découpé sur place en bois ou en stratifié. En pierre, le marbrier prend ses cotes maintenant et revient plus tard.", piege: "Le piège : oublier ce délai. On branche un évier provisoire en attendant." },
    { nom: "La crédence et les appareils", texte: "On protège le mur, puis on raccorde le four, la plaque, la hotte et le lave-vaisselle. Chaque porte est réglée au millimètre.", piege: "Le piège : une hotte trop basse. La distance vient de la notice du fabricant, gaz et induction n’ont pas la même." },
  ],
  origines: [
    { id: "ikea", nom: "IKEA", texte: "Des cartons, un rail métallique et beaucoup de montage. Le système Metod laisse peu de vide derrière les meubles : les tuyaux doivent courir dans le mur." },
    { id: "gsb", nom: "Leroy Merlin, Castorama", texte: "En kit ou déjà montée selon la gamme. Nous contrôlons les colis à la livraison, car une façade manquante bloque tout." },
    { id: "cuisiniste", nom: "Un cuisiniste", texte: "Les caissons arrivent montés. Comparez la pose proposée avec la nôtre, et demandez qui prépare les murs." },
    { id: "mesure", nom: "Sur mesure", texte: "Le menuisier prend les cotes sur les murs finis. La pose est plus rapide, la fabrication demande quelques semaines." },
  ],
});

export const verifier: Illustre = typo({
  titre: "À vérifier avant de commander",
  texte: "Une heure sur place évite trois semaines d’attente pour un meuble trop large. Envoyez-nous le plan du magasin, nous le relisons.",
  photo: "artisan-scie-onglet",
  alt: "Artisan coupant une pièce de bois à la scie à onglet dans son atelier",
  liste: [
    { nom: "Les cotes", texte: "Trois mesures par mur : en bas, à hauteur du plan, en haut. On garde la plus petite, et l’on note les moulures et les tuyaux." },
    { nom: "La gaine et la colonne", texte: "Elles n’apparaissent presque jamais sur le plan du magasin. Or elles ne bougent pas.", chemin: EAU + "plomberie-renovation/", lien: "La plomberie" },
    { nom: "Le tableau électrique", texte: "Plaque, four, lave-vaisselle et lave-linge veulent chacun leur circuit. Il faut la place pour les disjoncteurs.", chemin: ELEC + "tableau-electrique/", lien: "Le tableau électrique" },
    { nom: "L’escalier", texte: "Un plan de travail de trois mètres ne tourne pas dans un escalier en colimaçon. On le prévoit en deux parties, ou par la fenêtre." },
    { nom: "Le sol", texte: "Carreler sous les meubles coûte un peu plus et vous laisse libre de changer de cuisine un jour.", chemin: C + "carrelage-cuisine-credence/", lien: "Le carrelage de cuisine" },
  ],
});

export const comprend: Tableau = typo({
  titre: "Pose seule, ou cuisine prête à cuisiner",
  texte: "Deux devis peuvent dire « pose comprise » et ne pas parler de la même chose. Voici la liste à vérifier, chez nous comme ailleurs.",
  colonnes: ["Poste", "La pose seule", "Avec les travaux"],
  lignes: [
    { nom: "L’ancienne cuisine", a: "À vider et déposer par vous", b: "Déposée, descendue, emportée en déchèterie" },
    { nom: "L’eau", a: "Raccordement de l’évier sur l’existant", b: "Arrivées et évacuation déplacées", chemin: EAU },
    { nom: "L’électricité", a: "Branchement sur les prises en place", b: "Circuits dédiés et prises aux bonnes places", chemin: ELEC + "renovation-electrique/" },
    { nom: "Les murs", a: "Supposés droits et solides", b: "Redressés, renforcés, peints", chemin: PEINTURE + "enduit-lissage-murs/" },
    { nom: "Le plan de travail", a: "Bois ou stratifié, coupe comprise", b: "Toutes matières, avec le marbrier", chemin: C + "pose-plan-de-travail/" },
    { nom: "Les finitions", a: "Plinthes et réglage des portes", b: "Plinthes, crédence, joints, éclairage sous meubles" },
  ],
});

export const reperes: Reperes = typo({
  titre: "Combien de temps faut-il ?",
  texte: "Des durées de pose, murs et réseaux prêts.",
  liste: [
    { nom: "Kitchenette de studio", valeur: "Un jour", texte: "Deux mètres de meubles, une plaque, un évier. On la prépare en atelier quand c’est possible.", chemin: R + "renovation-appartement-paris/renovation-studio-paris/", lien: "Le studio" },
    { nom: "Cuisine de 6 à 8 m²", valeur: "Deux à trois jours", texte: "Une dizaine de meubles, plan stratifié ou bois, appareils branchés le dernier soir." },
    { nom: "Cuisine en U ou avec îlot", valeur: "Quatre à cinq jours", texte: "Les angles et l’îlot demandent du réglage. L’îlot se fixe au sol, où l’eau et l’électricité l’attendent déjà." },
    { nom: "Avec plan en pierre", valeur: "Deux passages", texte: "Meubles d’abord, gabarit, puis pose du plan une à trois semaines après. L’évier définitif vient avec.", chemin: C + "pose-plan-de-travail/", lien: "Les plans de travail" },
  ],
});

export const budget: Budget = typo({
  titre: "Une pose qui respecte votre budget",
  texte: "Vous avez déjà mis beaucoup dans les meubles. Voici comment garder la pose raisonnable sans la bâcler.",
  postes: [
    { nom: "Les arrivées", note: "Dessiner la cuisine autour de l’évacuation existante. C’est l’économie la plus nette.", chemin: P + "pose-de-cuisine/" },
    { nom: "Le montage", note: "Vous montez les caissons, nous les posons. Cela se fait très bien avec une cuisine en kit." },
    { nom: "La dépose", note: "Vider et démonter soi-même l’ancienne cuisine. Nous coupons l’eau et le gaz avant." },
    { nom: "Les façades", note: "Des caissons sains peuvent rester. On change les portes, les poignées et le plan.", chemin: P + "renovation-cuisine/" },
    { nom: "Le plan", note: "Un beau stratifié aujourd’hui, la pierre plus tard. Les meubles sont prévus pour.", chemin: C + "pose-plan-de-travail/" },
    { nom: "La pose « offerte »", note: "Elle est comprise dans le prix des meubles. Demandez toujours le prix sans la pose, puis comparez." },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur la pose de cuisine",
  liste: [
    { q: "Posez-vous les cuisines IKEA à Paris ?", r: "Oui. Nous montons les caissons, posons le rail et les meubles, découpons le plan et branchons les appareils. Envoyez-nous la liste d’achat et le plan faits en magasin : nous vérifions qu’il ne manque rien avant la livraison." },
    { q: "Quel prix pour la pose d’une cuisine ?", r: "Il dépend du nombre de meubles, des angles, du plan de travail et des raccordements. Une cuisine droite sur un mur sain est simple. Donnez-nous votre plan et votre budget, nous voyons ce que l’on peut vous laisser faire et ce qu’il vaut mieux nous confier.", chemin: P + "pose-de-cuisine/", lien: "Ce qui fait bouger le prix" },
    { q: "Faut-il poser les meubles hauts ou les meubles bas en premier ?", r: "Les hauts d’abord, dans la plupart des cas. On travaille debout, au plus près du mur, sans risquer d’abîmer les meubles bas. On inverse seulement avec des colonnes toute hauteur, qui donnent alors l’alignement." },
    { q: "Peut-on fixer des meubles hauts sur du placo ?", r: "Oui, si la cloison est renforcée ou si le rail est vissé dans les montants métalliques. Sur une cloison neuve, nous plaçons des panneaux de bois derrière la plaque avant de fermer.", chemin: PLACO + "cloison-placo/", lien: "La cloison en placo" },
    { q: "Qui raccorde la plaque de cuisson et le gaz ?", r: "La plaque électrique ou à induction se branche sur un circuit dédié de 32 ampères. Pour le gaz, on utilise un flexible vissé conforme, et une modification de la tuyauterie doit être contrôlée par un professionnel habilité." },
    { q: "Faut-il carreler avant ou après la pose de la cuisine ?", r: "Le sol avant, la crédence après le plan de travail. Si les meubles sont posés sur l’ancien sol, pensez à la hauteur du lave-vaisselle : deux centimètres de carrelage en plus peuvent le bloquer.", chemin: SOLS + "carrelage/", lien: "La pose de carrelage" },
    { q: "Posez-vous une cuisine d’occasion ?", r: "Oui, et c’est une bonne façon d’avoir de belles façades à petit prix. Il faut accepter d’adapter : un nouveau plan de travail, un ou deux caissons en plus, des fileurs. Nous allons la voir avec vous si elle est en Île-de-France." },
  ],
});

export const suite: Contenu["suite"] = { titre: "La cuisine, pièce par pièce", texte: "Les pages voisines, et les arrondissements où nous posons des cuisines." };
export const cheminsVoisins = [
  C + "pose-plan-de-travail/", C + "carrelage-cuisine-credence/", C + "cuisine-ouverte/", EAU + "plomberie-renovation/", ELEC + "renovation-electrique/", C, P + "pose-de-cuisine/", R + "renovation-maison/",
  Z + "paris-12/", Z + "paris-14/", Z + "paris-17/", "/zones-intervention/val-de-marne-94/",
];
