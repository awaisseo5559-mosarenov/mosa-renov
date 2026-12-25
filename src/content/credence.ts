import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Illustre, Tableau } from "@/components/Service";
import { B, C, P, PEINTURE, R, SOLS, Z } from "@/content/liens";

export const chemin = C + "carrelage-cuisine-credence/";

export const meta: Contenu["meta"] = {
  titre: "Carrelage de cuisine et crédence, pose à Paris | Mosa Renov",
  description:
    "Carrelage de cuisine à Paris et en Île-de-France : sol et crédence, zellige, métro, 60 × 60, verre ou inox. Composez votre mur et donnez votre budget.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Carrelage et crédence",
  titre: "Carrelage de cuisine et crédence",
  texte: "Soixante centimètres de mur entre le plan et les meubles. C’est peu, et c’est là que se pose le regard de tout le monde.",
  ancre: "#composer",
  lien: "Composer ma crédence",
  photo: "credence-metro-cuisine-verte",
  alt: "Crédence en carreaux métro blancs dans une cuisine aux meubles vert foncé avec plan en bois",
});

export const bref: Bref = typo({
  texte:
    "La pose d’un carrelage de cuisine prend deux à quatre jours au sol, un à deux jours pour une crédence, joints compris. Au sol, on choisit un grès cérame antidérapant qui ne craint pas les taches. Au mur, tout est permis sauf derrière une plaque à gaz, où la matière doit supporter la flamme.",
  reperes: [
    ["Crédence", "Un à deux jours, sans vider la cuisine"],
    ["Sol", "Deux à quatre jours, séchage compris"],
    ["Hauteur", "Soixante centimètres, ou jusqu’à la hotte"],
    ["Budget", "Trois mètres carrés : le luxe y est abordable"],
  ],
});

export const composer: Entete = typo({
  titre: "Composez votre crédence",
  texte: "Un carreau, une pose, une couleur, un joint. Le mur est à l’échelle et le nombre de carreaux se calcule tout seul.",
  note: "Pour une crédence de 60 cm de haut. Nous ajoutons 10 % pour les coupes, 15 % en diagonale. Gardez toujours quelques carreaux d’avance.",
});

export const matieres: Tableau = typo({
  titre: "Carrelage, verre, inox ou bois ?",
  texte: "La crédence la plus belle est celle que l’on n’a pas peur de salir.",
  colonnes: ["Matière", "Ce qui plaît", "Ce qu’il faut savoir"],
  lignes: [
    { nom: "Le carrelage", a: "Tous les formats, toutes les couleurs, et il dure trente ans", b: "Les joints demandent un bon produit. Un joint gris clair vieillit mieux qu’un joint blanc." },
    { nom: "Le zellige", a: "Chaque carreau prend la lumière autrement", b: "Irrégulier par nature. La pose est plus lente et les éclats font partie du charme." },
    { nom: "Le verre trempé", a: "Aucun joint, un coup d’éponge suffit", b: "Fabriqué sur mesure. Les prises se percent en usine : on ne change plus d’avis ensuite." },
    { nom: "L’inox", a: "La chaleur ne lui fait rien, idéal derrière le gaz", b: "Il se raye et marque les doigts. On l’aime pour cela, ou pas du tout." },
    { nom: "Le bois", a: "Chaleureux, facile à changer", b: "Jamais derrière une plaque à gaz, et bien verni près de l’évier." },
    { nom: "Les panneaux à coller", a: "Posés en quelques heures sur l’ancien carrelage", b: "Une bonne solution pour une location. Le mur doit être plat et dégraissé." },
  ],
});

export const sol: Illustre = typo({
  titre: "Au sol, pensez aux miettes et à l’huile",
  texte: "Une cuisine se traverse cent fois par jour, parfois pieds nus, souvent les mains pleines.",
  photo: "credence-mosaique-damier",
  alt: "Cuisine avec crédence en mosaïque de carreaux et sol à damier",
  liste: [
    { nom: "Le 60 × 60", texte: "Peu de joints, une pièce qui paraît plus grande. Il exige un sol bien plat : on prévoit souvent un ragréage.", chemin: SOLS + "ragreage-chape/", lien: "Préparer le sol" },
    { nom: "Le petit carreau", texte: "Damier, hexagone, carreau de ciment. Il pardonne les murs de travers et donne tout de suite du caractère." },
    { nom: "Ce que l’on voit en 2026", texte: "Des tons de terre, des damiers doux beige et blanc, des imitations de pierre mate. Le gris froid recule. Choisissez ce qui vous plaira encore dans dix ans." },
    { nom: "La glisse", texte: "Une finition R10 convient à une maison. Une cuisine professionnelle demande un carreau plus accrocheur, souvent R11 ou R12, et un siphon de sol.", chemin: R + "locaux-professionnels/renovation-restaurant/", lien: "La cuisine de restaurant" },
    { nom: "La jonction", texte: "Entre le carrelage et le parquet du séjour, un simple joint de liège ou un fin profil. Pas de barre bombée sur laquelle on trébuche.", chemin: SOLS + "parquet/", lien: "Le parquet" },
  ],
});

export const deroule: Deroule = typo({
  titre: "La pose, sans vider toute la cuisine",
  texte: "Pour une crédence, vos meubles restent en place. Nous protégeons le plan et les appareils.",
  etapes: [
    { nom: "Préparer le mur", duree: "Une demi-journée", texte: "On dépose l’ancien carrelage, ou l’on ponce s’il sonne plein. Le mur est dégraissé, rebouché, dressé.", chemin: PEINTURE + "enduit-lissage-murs/", lien: "Redresser un mur" },
    { nom: "Dessiner la pose", duree: "Une heure", texte: "On part du centre de la plaque, pas d’un bord. Les coupes tombent dans les angles, et jamais un morceau de deux centimètres." },
    { nom: "Coller", duree: "Une demi-journée", texte: "Du bas vers le haut, avec des croisillons fins. Les prises sont déplacées vers l’avant pour affleurer le carreau.", chemin: "/metiers/electricite/", lien: "L’électricité" },
    { nom: "Jointoyer", duree: "Le lendemain", texte: "Un joint qui résiste aux taches derrière la plaque. Du silicone, et non du joint, entre le mur et le plan : cet angle travaille." },
  ],
});

export const budget: Budget = typo({
  titre: "Un beau carrelage sans dépasser votre budget",
  texte: "La surface d’une crédence est petite. C’est l’endroit rêvé pour se faire plaisir et compenser ailleurs.",
  postes: [
    { nom: "Le bon endroit", note: "Un carreau rare derrière la plaque, un carreau blanc simple sur le reste du mur.", chemin: P + "pose-carrelage/" },
    { nom: "La pose droite", note: "Moins de coupes et moins de pertes que la diagonale. Elle revient à la mode." },
    { nom: "L’ancien carrelage", note: "S’il tient bien, on colle par-dessus. Une journée et quelques sacs de gravats en moins." },
    { nom: "Le format", note: "Un très grand carreau demande deux personnes. Un très petit demande du temps. Le moyen est le plus doux." },
    { nom: "Les fins de série", note: "Trois mètres carrés se trouvent souvent en déstockage. Nous vous disons combien en prendre." },
    { nom: "Le sol existant", note: "Un sol sain se garde. Une crédence neuve suffit parfois à changer toute la cuisine.", chemin: SOLS + "carrelage/" },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur le carrelage de cuisine",
  liste: [
    { q: "Quelle hauteur pour une crédence de cuisine ?", r: "Du plan de travail au bas des meubles hauts, soit 50 à 60 cm en général. Derrière la plaque, on monte jusqu’à la hotte. Sans meubles hauts, une crédence qui va jusqu’au plafond ou qui s’arrête à une étagère est plus jolie qu’une bande coupée au milieu du mur." },
    { q: "Peut-on poser une crédence sur du carrelage existant ?", r: "Oui, si les carreaux tiennent et si l’épaisseur ne gêne ni les prises ni le plan. Le mur doit être dégraissé puis poncé. Avec des panneaux à coller, c’est l’affaire d’une journée." },
    { q: "Quel carrelage choisir pour un sol de cuisine ?", r: "Un grès cérame mat, peu poreux, dans une teinte moyenne. Le blanc montre les miettes, le noir montre la poussière. Le carreau de ciment est superbe, mais il faut le protéger et accepter qu’il se patine." },
    { q: "Le zellige convient-il à une crédence ?", r: "Très bien, même derrière la plaque, car c’est une terre cuite émaillée. Il se pose presque sans joint. Il faut aimer les petites différences de ton et de niveau : deux carreaux ne sont jamais pareils." },
    { q: "Quelle crédence derrière une plaque à gaz ?", r: "Du carrelage, de l’inox, de la pierre ou du verre trempé prévu pour cet usage. On évite le bois, le stratifié et les adhésifs. La notice de la plaque indique la distance à respecter avec le mur." },
    { q: "Faut-il le même carrelage au sol et au mur ?", r: "Non. Un seul des deux doit attirer l’œil. Si le sol est à motifs, la crédence reste calme, et l’inverse. Un rappel de couleur suffit à les réunir." },
    { q: "Combien coûte la pose d’un carrelage de cuisine ?", r: "Le format, la préparation du mur ou du sol et le nombre de coupes font le prix. Une crédence reste un petit chantier. Dites-nous ce que vous voulez dépenser, et nous cherchons le carreau et la pose qui vont avec.", chemin: P + "pose-carrelage/", lien: "Ce qui fait bouger le prix" },
  ],
});

export const suite: Contenu["suite"] = { titre: "Autour du carrelage", texte: "Le reste de la cuisine, les autres pièces carrelées et les quartiers où nous posons." };
export const cheminsVoisins = [
  C + "pose-cuisine/", C + "pose-plan-de-travail/", C + "cuisine-ouverte/", SOLS + "carrelage/", B + "renovation-salle-d-eau-wc/", C, P + "pose-carrelage/", R + "locaux-professionnels/renovation-restaurant/",
  Z + "paris-9/", Z + "paris-10/", Z + "paris-11/", Z + "paris-18/",
];
