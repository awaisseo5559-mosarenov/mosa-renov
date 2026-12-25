import { typo } from "@/lib/typo";
import type { Vue } from "@/components/CuisineCoulisses";
import type { Forme } from "@/components/FormesCuisine";
import type { Question } from "@/components/Questions";

const C = "/renovation-interieure/renovation-cuisine/";
export const chemin = C;

export const meta = {
  titre: "Rénovation de cuisine à Paris et en Île-de-France | Mosa Renov",
  description:
    "Rénovation de cuisine à Paris et en Île-de-France : plan, eau, électricité, ventilation, crédence, pose des meubles. Devis gratuit, adapté à votre budget.",
};

export const entree = typo({
  titre: "Rénovation de cuisine à Paris et en Île-de-France",
  texte: "Nous posons la cuisine que vous avez choisie et nous préparons tout ce qui la fait marcher : l’eau, les circuits, l’air, les murs. Et la lumière, que vous pouvez essayer ici.",
  alt: "Cuisine ouverte rénovée : îlot en bois et plan sombre, tabourets jaunes, meubles gris clair et crédence éclairée",
});

export const bref = typo({
  texte:
    "La rénovation d’une cuisine à Paris commence par ce que personne ne photographie : des tuyaux, des câbles et des murs droits. Les meubles et l’électroménager font ensuite plus de la moitié du budget. C’est donc là que l’on peut vraiment choisir, sans toucher à la qualité de la pose.",
  reperes: [
    ["Budget", "Vos meubles ou les nôtres, du kit au sur-mesure"],
    ["Durée", "Une à deux semaines sans toucher aux réseaux, trois à quatre si tout bouge"],
    ["Accord", "Aucun pour refaire à la même place, un vote pour un mur porteur ou une colonne commune"],
    ["Passage", "1,20 m entre deux rangées de meubles qui se font face"],
  ] as [string, string][],
});

export const coulisses = typo({
  titre: "Ce qui se passe derrière les meubles",
  texte: "Faites glisser le trait. À gauche, ce que nous préparons avant l’arrivée du cuisiniste. À droite, ce que vous verrez tous les jours.",
  vues: [
    { id: "meubles", court: "Meubles", titre: "Des murs qui savent porter", texte: "Un meuble haut plein de vaisselle pèse autant qu’un adulte. Sur une cloison en plaques, nous plaçons un renfort en bois à la bonne hauteur, avant de refermer. Le plan exact du cuisiniste nous donne cette hauteur.", liens: [C + "pose-cuisine/", C + "pose-plan-de-travail/"] },
    { id: "eau", court: "Eau", titre: "L’évier suit la pente", texte: "Les arrivées se placent où l’on veut. L’évacuation, en gris, doit descendre jusqu’à la colonne de l’immeuble, d’un à trois centimètres par mètre. Le lave-vaisselle reste à côté de l’évier pour la même raison.", liens: ["/metiers/plomberie-chauffage/plomberie-renovation/"] },
    { id: "elec", court: "Électricité", titre: "Chaque gros appareil a son circuit", texte: "32 ampères pour la plaque, 20 pour le four et autant pour le lave-vaisselle. Il faut aussi six prises au moins, dont quatre au-dessus du plan de travail, et aucune au-dessus de l’évier ou de la plaque. Seule la hotte fait exception, à 1,80 m du sol.", liens: ["/metiers/electricite/renovation-electrique/", "/metiers/electricite/eclairage-spots-led/"] },
    { id: "air", court: "Air", titre: "La hotte et la ventilation, chacune chez soi", texte: "En copropriété, une hotte à moteur ne se branche pas sur la ventilation de l’immeuble : elle enverrait vos odeurs chez les voisins. On choisit un modèle à recyclage avec filtre à charbon, et on laisse la bouche d’extraction respirer.", liens: ["/renovation-interieure/immeuble-copropriete/"] },
  ] as (Omit<Vue, "liensNommes"> & { liens: string[] })[],
  sources: [
    { nom: "Legrand, la cuisine et la norme NF C 15-100", url: "https://www.legrand.fr/questions-frequentes/quelle-est-la-norme-nf-c-15-100-pour-la-cuisine-en-2026" },
    { nom: "Kohen Avocats, hotte et ventilation collective", url: "https://kohenavocats.fr/2026/10/26/brancher-hotte-vmc-collective-remise-etat-qui-paie/" },
  ],
});

const VIDE: [number, number, number, number] = [0, 0, 62, 62];
export const formes = typo({
  titre: "Cinq plans, et la place qu’il leur faut",
  texte: "La pièce choisit souvent le plan à votre place. Le triangle montre le trajet que vous ferez vingt fois par jour, entre le réfrigérateur, l’évier et la plaque.",
  liste: [
    { id: "i", nom: "Linéaire", titre: "Cuisine linéaire", texte: "Tout sur un mur. C’est le plan des studios et des cuisines ouvertes sur le séjour. Au-delà de quatre mètres, on marche plus qu’on ne cuisine.", piece: [360, 170], cote: "1,70 m de profondeur", meubles: [[0, 0, 360, 62], VIDE, VIDE], frigo: [32, 31], evier: [150, 31], feu: [275, 31] },
    { id: "ii", nom: "Parallèle", titre: "Cuisine parallèle", texte: "Deux rangées face à face, et tout à portée de main. Elle convient bien aux cuisines en couloir des immeubles anciens, si l’on garde assez de place pour ouvrir deux portes en même temps.", piece: [360, 244], cote: "2,45 m de large", meubles: [[0, 0, 360, 62], [0, 182, 360, 62], VIDE], frigo: [32, 31], evier: [190, 31], feu: [200, 213] },
    { id: "l", nom: "En L", titre: "Cuisine en L", texte: "Elle se loge dans un angle et laisse la place d’une table. Le coin est le point faible : prévoyez un tiroir d’angle ou un plateau tournant, sinon personne n’ira chercher ce qui s’y trouve.", piece: [330, 270], cote: "2,40 m sur 2,70 m, table comprise au-delà", meubles: [[0, 0, 330, 62], [0, 0, 62, 270], VIDE], frigo: [298, 31], evier: [170, 31], feu: [31, 165] },
    { id: "u", nom: "En U", titre: "Cuisine en U", texte: "Le plus grand plan de travail et le plus court trajet. Deux personnes s’y croisent mal à 1,20 m, elles y vivent bien à 1,40 m.", piece: [250, 250], cote: "2,45 m de large au minimum", meubles: [[0, 0, 250, 62], [0, 0, 62, 250], [188, 0, 62, 250]], frigo: [31, 218], evier: [125, 31], feu: [219, 140] },
    { id: "ilot", nom: "Avec îlot", titre: "Cuisine avec îlot", texte: "Il faut de la place tout autour : 1,20 m côté meubles, 90 cm ailleurs. Un évier sur l’îlot demande de faire passer l’évacuation dans le sol, ce qui est rarement possible en appartement ancien.", piece: [360, 372], cote: "3,70 m de profondeur", meubles: [[0, 0, 360, 62], [80, 182, 200, 98], VIDE], frigo: [32, 31], evier: [165, 31], feu: [180, 231] },
  ] as Forme[],
  note: "Dégagements retenus : 1,20 m entre deux rangées de meubles, 90 cm autour d’un îlot, 62 cm de profondeur de plan.",
});

export const ouvrir = typo({
  titre: "Ouvrir, ou garder la porte ?",
  texte: "La cuisine ouverte est devenue un réflexe. Ce n’est pas toujours la bonne réponse, et cela se décide avant le plan des meubles.",
  liste: [
    { nom: "On gagne", texte: "De la lumière, un couloir en moins et une pièce où tout le monde se retrouve. Dans un deux-pièces, c’est souvent ce qui change le plus la façon d’y vivre.", chemin: C + "cuisine-ouverte/", lien: "La cuisine ouverte" },
    { nom: "On perd", texte: "Un mur de placards, et la possibilité de fermer la porte sur la vaisselle. Les odeurs et le bruit du lave-vaisselle arrivent au canapé.", chemin: "/metiers/menuiserie/placards-bibliotheques/", lien: "Retrouver du rangement" },
    { nom: "Entre les deux", texte: "Une large ouverture sans porte, comme ici, ou une verrière. On garde la lumière et un mur pour les meubles hauts.", chemin: "/metiers/menuiserie/verriere-atelier/", lien: "La verrière d’atelier" },
    { nom: "Si le mur porte", texte: "Il faut une étude de structure et le vote de la copropriété. Comptez plusieurs mois avant le premier coup de masse, et ne commandez pas les meubles d’ici là.", chemin: "/metiers/maconnerie/ouverture-mur-porteur/", lien: "Ouvrir un mur porteur" },
  ],
  alt: "Cuisine claire vue depuis un bureau aux murs verts, à travers une large ouverture sans porte",
});

export const budget = typo({
  titre: "Une cuisine dans votre budget",
  texte: "Deux cuisines de même taille peuvent aller du simple au triple. Voici où se fait la différence, et comment la réduire.",
  postes: [
    { nom: "Dépose de l’ancienne cuisine", note: "Vous pouvez la vider et la revendre vous-même. Nous coupons l’eau et l’électricité proprement.", chemin: "/metiers/maconnerie/demolition-curage/" },
    { nom: "Meubles", note: "Des caissons standard et des façades choisies. Les tiroirs coûtent plus que les portes : on les met où ils servent." },
    { nom: "Électroménager", note: "Vos appareils récents se réinstallent. Le reste s’achète en promotion, nous donnons les dimensions." },
    { nom: "Plan de travail", note: "Un bon stratifié partout, ou la pierre seulement sur l’îlot.", chemin: C + "pose-plan-de-travail/" },
    { nom: "Crédence", note: "Du carrelage derrière la plaque et l’évier, de la peinture lessivable ailleurs.", chemin: C + "carrelage-cuisine-credence/" },
    { nom: "Pose des meubles", note: "Des murs redressés avant, c’est une pose plus rapide après.", chemin: "/prix/pose-de-cuisine/" },
    { nom: "Électricité et plomberie", note: "On laisse l’évier là où il est. Le déplacer d’un mur à l’autre coûte plus que l’évier.", chemin: "/metiers/electricite/renovation-electrique/" },
    { nom: "Sol", note: "Si l’ancien carrelage est plan et solide, on pose par-dessus.", chemin: "/prix/pose-carrelage/" },
  ],
});

export const coordination = typo({
  titre: "Vous avez déjà choisi votre cuisine ?",
  texte: "Parfait. Enseigne suédoise, cuisiniste de quartier ou menuisier, nous nous calons sur son plan. Voici qui fait quoi, et quand.",
  temps: [
    { quand: "Avant de commander", texte: "Nous relevons les cotes de la pièce, l’équerrage des murs et la position de la colonne. Un mur qui part de deux centimètres, cela se découvre mieux sur un plan que le jour de la livraison." },
    { quand: "Pendant la fabrication", texte: "Dépose, réseaux, renforts, enduits, sol. C’est le moment où la cuisine n’existe plus. Nous vous laissons un point d’eau et une plaque d’appoint quand le logement le permet." },
    { quand: "À la livraison", texte: "Les meubles arrivent dans une pièce sèche, peinte et de niveau. La pose prend deux à quatre jours, puis le plan de travail est découpé, ou mesuré s’il est en pierre." },
    { quand: "À la fin", texte: "Crédence, raccordements, réglage des portes. Nous allumons chaque appareil avec vous, nous faisons couler l’eau, et nous notons ce qui reste à reprendre." },
  ],
});

export const faq = typo({
  titre: "Vos questions sur la cuisine",
  liste: [
    { q: "Combien coûte la rénovation d’une cuisine à Paris ?", r: "Les meubles et les appareils pèsent plus de la moitié du total, et c’est vous qui les choisissez. Nous posons aussi bien une cuisine en kit achetée par vos soins qu’un ensemble sur mesure. Donnez-nous votre budget : nous réservons d’abord ce qu’il faut pour l’eau et l’électricité, puis nous composons avec le reste.", chemin: "/prix/renovation-cuisine/", lien: "Ce qui fait bouger le prix" },
    { q: "Combien de temps reste-t-on sans cuisine ?", r: "Une à deux semaines si l’eau et l’électricité ne bougent pas, trois à quatre si l’on refait les réseaux et le sol. Le délai de fabrication des meubles, lui, court avant les travaux : nous démarrons quand leur date de livraison est ferme." },
    { q: "Posez-vous une cuisine achetée ailleurs ?", r: "Oui. Il nous faut le plan technique du vendeur, avec la position des arrivées d’eau, des prises et de la hotte. Nous préparons la pièce en conséquence, puis nous posons les meubles ou nous laissons la place à son équipe.", chemin: C + "pose-cuisine/", lien: "La pose de cuisine" },
    { q: "Peut-on déplacer la cuisine dans une autre pièce ?", r: "C’est possible si l’évacuation peut rejoindre la colonne de l’immeuble avec assez de pente. Si l’on doit percer la colonne commune, la copropriété vote. Installer une cuisine au-dessus d’une chambre voisine peut aussi gêner : le règlement de copropriété a parfois son mot à dire.", chemin: "/renovation-interieure/immeuble-copropriete/", lien: "Travaux en copropriété" },
    { q: "Combien de prises faut-il dans une cuisine ?", r: "Six au minimum dans une cuisine de plus de 4 m², dont quatre au-dessus du plan de travail, à 8 cm de celui-ci au moins. Trois suffisent en dessous de 4 m². Les gros appareils ont chacun leur circuit, en plus de ces prises.", chemin: "/metiers/electricite/mise-aux-normes-electrique/", lien: "La norme NF C 15-100" },
    { q: "Peut-on raccorder la hotte à la ventilation de l’immeuble ?", r: "Non pour une hotte équipée d’un moteur : l’arrêté du 24 mars 1982 interdit de la relier à une extraction collective dans les immeubles qu’il concerne, et le règlement de copropriété dit souvent la même chose ailleurs. La hotte à recyclage évite la question." },
    { q: "Quel taux de TVA pour une cuisine ?", r: "10 % sur les travaux et la pose dans un logement de plus de deux ans. Les fours, plaques, hottes et réfrigérateurs restent à 20 %, même encastrés. Les meubles que vous achetez vous-même en magasin sont aussi à 20 %.", chemin: "/prix/", lien: "Tous les prix de travaux" },
  ] as Question[],
});
