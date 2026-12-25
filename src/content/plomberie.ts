import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Illustre, Reperes, Tableau } from "@/components/Service";
import { B, C, EAU, ELEC, I, L, M, P, SOLS, Z } from "@/content/liens";

export const chemin = EAU;

export const meta: Contenu["meta"] = {
  titre: "Plomberie et chauffage à Paris et Île-de-France | Mosa Renov",
  description:
    "Plombier chauffagiste à Paris et en Île-de-France pour la rénovation : tuyaux, évacuations, chauffe-eau, radiateurs, bruits d’eau. Devis selon votre budget.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Plomberie et chauffage",
  titre: "Plomberie et chauffage à Paris et en Île-de-France",
  texte: "Nous ne sommes pas un numéro de dépannage à minuit. Nous refaisons les réseaux d’un appartement proprement, pour que vous n’ayez pas à appeler ce numéro.",
  ancre: "#bruits",
  lien: "Que disent vos tuyaux ?",
  photo: "couronne-cuivre-plomberie",
  alt: "Couronne de tube en cuivre neuf vue de l’intérieur",
});

export const bref: Bref = typo({
  texte:
    "La plomberie d’un appartement parisien se refait en une à deux semaines, murs ouverts, entre la démolition et la plâtrerie. On remplace les tuyaux en plomb ou en acier, on corrige les pentes d’évacuation et on teste le réseau sous pression avant de refermer. Le chauffage se décide au même moment, car il passe souvent par les mêmes murs.",
  reperes: [
    ["Durée", "Une à deux semaines pour un appartement"],
    ["Plomb dans l’eau", "Dix microgrammes par litre au plus"],
    ["Chaudière", "Un entretien obligatoire par an"],
    ["Budget", "Allégé quand les pièces d’eau restent en place"],
  ],
});

export const bruits: Entete = typo({
  titre: "Que disent vos tuyaux ?",
  texte: "Un sifflement, un claquement, une chasse qui coule la nuit. Choisissez ce que vous entendez, nous vous montrons où cela se passe.",
  note: "Les causes les plus fréquentes, pas un diagnostic. Un plombier confirme en mesurant la pression et en écoutant le réseau.",
});

export const tuyaux: Tableau = typo({
  titre: "Cuivre, PER ou multicouche ?",
  texte: "Trois matériaux se partagent les chantiers, et il reste du plomb derrière certains murs. Voici comment nous choisissons.",
  colonnes: ["Le tuyau", "Ce qu’il faut savoir", "Quand nous le posons"],
  lignes: [
    { nom: "Le multicouche", a: "De l’aluminium entre deux plastiques. Il garde sa forme et se dilate peu", b: "Le plus souvent : dans les murs, les doublages et les faux plafonds" },
    { nom: "Le PER", a: "Souple et léger. Il craint la lumière et se dilate avec l’eau chaude", b: "Sous une chape, dans une gaine, d’un seul tenant et sans raccord caché", chemin: EAU + "plancher-chauffant/" },
    { nom: "Le cuivre", a: "Beau, durable et rigide. Il demande de la soudure et de la place", b: "Quand le tuyau reste visible, ou pour prolonger un réseau sain" },
    { nom: "Le PVC", a: "Pour les eaux usées. Le diamètre et la pente comptent plus que la marque", b: "Les évacuations de cuisine, de douche et de WC", chemin: EAU + "plomberie-renovation/" },
    { nom: "Le plomb", a: "Gris, mou, il se raye à l’ongle et brille dessous", b: "Jamais. On le retire, jusqu’à la colonne si l’immeuble est d’accord" },
  ],
  note: "La solution durable contre le plomb dans l’eau est de supprimer les canalisations en plomb.",
  sources: [{ nom: "Santé.fr, eau et plomb", url: "https://www.sante.fr/eau-et-plomb" }],
});

export const prestations: Reperes = typo({
  titre: "De l’arrivée d’eau au radiateur",
  texte: "Sept sujets, une même équipe. Chacun a sa page, avec les questions à se poser avant de signer.",
  liste: [
    { nom: "Plomberie de rénovation", valeur: "Tout le réseau", texte: "Alimentation, évacuation, robinets d’arrêt accessibles. On vous remet les photos des murs ouverts.", chemin: EAU + "plomberie-renovation/", lien: "Refaire la plomberie" },
    { nom: "Recherche de fuite", valeur: "Trouver avant de casser", texte: "Caméra, gaz traceur, humidimètre. On ouvre un carreau, pas une salle de bain.", chemin: EAU + "recherche-de-fuite/", lien: "Chercher une fuite" },
    { nom: "Chauffe-eau", valeur: "La bonne taille", texte: "Un ballon trop petit se vide, un ballon trop grand chauffe pour rien. On compte les douches du matin.", chemin: EAU + "chauffe-eau/", lien: "Changer le chauffe-eau" },
    { nom: "Chauffage et radiateurs", valeur: "Collectif ou individuel", texte: "En chauffage collectif, on ne touche pas au radiateur sans prévenir le syndic. En individuel, tout est ouvert.", chemin: EAU + "chauffage/", lien: "Le chauffage" },
    { nom: "Plancher chauffant", valeur: "Si la hauteur le permet", texte: "Il faut de l’épaisseur et un plancher solide. Des systèmes minces existent pour la rénovation.", chemin: EAU + "plancher-chauffant/", lien: "Le plancher chauffant" },
    { nom: "Climatisation", valeur: "L’unité extérieure décide", texte: "En façade, il faut l’accord de la copropriété et de la mairie. Sans cet accord, on cherche une autre solution.", chemin: EAU + "climatisation/", lien: "La climatisation" },
    { nom: "Pompe à chaleur", valeur: "Surtout en maison", texte: "Elle remplace une chaudière si la maison est assez isolée. On isole d’abord, on dimensionne ensuite.", chemin: EAU + "pompe-a-chaleur/", lien: "La pompe à chaleur" },
  ],
});

export const conseils: Illustre = typo({
  titre: "Garder les vieux radiateurs en fonte ?",
  texte: "Très souvent, oui. Ils chauffent doucement, longtemps, et ils ont plus de charme qu’un panneau en acier.",
  photo: "radiateur-fonte-fenetre",
  alt: "Radiateur en fonte blanc sous une fenêtre en bois",
  liste: [
    { nom: "On les désemboue", texte: "Un radiateur froid en bas est plein de dépôts. On rince le circuit, et il repart comme avant.", chemin: EAU + "chauffage/", lien: "Le chauffage" },
    { nom: "On change le robinet", texte: "Une tête thermostatique par pièce. La chambre reste fraîche, la salle de bain devient tiède au réveil." },
    { nom: "On les repeint", texte: "Déposés, décapés, laqués. Le peintre choisit une peinture qui supporte la chaleur.", chemin: M + "peinture/", lien: "La peinture" },
    { nom: "On les déplace", texte: "De quelques mètres, pendant que le sol est ouvert. Un radiateur sous la fenêtre reste le meilleur emplacement." },
    { nom: "On entretient la chaudière", texte: "Une fois par an, c’est obligatoire, à l’initiative de l’occupant pour une chaudière individuelle. Gardez l’attestation." },
  ],
});

export const deroule: Deroule = typo({
  titre: "Le chantier, vanne par vanne",
  texte: "Vous gardez l’eau presque chaque soir. Une coupure de colonne se demande au syndic à l’avance, et dure quelques heures.",
  etapes: [
    { nom: "Lire l’existant", duree: "La visite", texte: "Pression, colonne, matériau, pentes. On cherche aussi les robinets d’arrêt, souvent murés par un ancien carreleur." },
    { nom: "Déposer et tracer", duree: "Un à deux jours", texte: "Les anciens tuyaux sortent. Les nouveaux trajets sont tracés au mur avec vous, hauteur de robinet comprise." },
    { nom: "Poser les réseaux", duree: "Trois à six jours", texte: "Alimentation, évacuation, chauffage. Les traversées sont isolées pour ne pas transmettre le bruit aux voisins." },
    { nom: "Tester", duree: "Une journée", texte: "Le réseau reste sous pression avant de refermer. Nous photographions tout, vous gardez les images." },
    { nom: "Raccorder", duree: "Après le carrelage", texte: "Lavabo, douche, WC, radiateurs. Dernière visite après quelques jours d’usage.", chemin: SOLS + "carrelage/", lien: "Le carrelage" },
  ],
});

export const budget: Budget = typo({
  titre: "Moins de tuyaux, moins de dépenses",
  texte: "En plomberie, la distance coûte plus cher que le robinet. Parlons du plan avant de parler du catalogue.",
  postes: [
    { nom: "Rester près de la colonne", note: "Une cuisine ou un WC que l’on ne déplace pas évite de longues évacuations et un plancher surélevé.", chemin: C },
    { nom: "Grouper les pièces d’eau", note: "Cuisine et salle de bain dos à dos partagent la même cloison technique.", chemin: B },
    { nom: "Garder la fonte", note: "Rincer et repeindre un radiateur ancien coûte moins que le remplacer." },
    { nom: "Choisir les robinets", note: "Une bonne cartouche dans une forme simple. Le design cher peut attendre, la fiabilité non." },
    { nom: "Avec les voisins", note: "Si la colonne de l’immeuble est à refaire, la copropriété en prend sa part.", chemin: I },
    { nom: "En une fois", note: "Le plombier dans des murs déjà ouverts travaille deux fois plus vite.", chemin: P },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur la plomberie",
  liste: [
    { q: "Quand faut-il refaire la plomberie d’un appartement ?", r: "Quand il reste du plomb ou de l’acier rouillé, quand l’eau sort colorée le matin, ou quand vous refaites une pièce d’eau. Attendre la fuite coûte le prix des travaux et celui du plafond du voisin.", chemin: EAU + "plomberie-renovation/", lien: "La plomberie de rénovation" },
    { q: "Comment savoir si mes tuyaux sont en plomb ?", r: "Le plomb est gris et mat, sans raccord vissé, avec des renflements aux soudures. Grattez-le avec une clé : il brille. Un aimant n’y tient pas. En cas de doute, un laboratoire analyse l’eau du robinet. La limite est de dix microgrammes par litre." },
    { q: "Pourquoi ma plomberie fait-elle du bruit ?", r: "Un claquement à la fermeture vient d’une eau arrêtée trop vite, un sifflement d’une pression trop forte ou d’un robinet usé, un glouglou d’une évacuation qui manque d’air. Les trois se soignent, et souvent sans ouvrir les murs." },
    { q: "Qui paie une colonne d’eau dans un immeuble ?", r: "La copropriété, en général, pour la colonne commune. Chaque propriétaire paie ce qui part de la colonne vers son logement. Le règlement de copropriété fixe la limite exacte.", chemin: I, lien: "Travaux en copropriété" },
    { q: "Peut-on déplacer une salle de bain ou une cuisine ?", r: "Oui, si l’évacuation garde sa pente jusqu’à la colonne. Plus on s’éloigne, plus le sol monte. C’est la première chose que nous mesurons.", chemin: B, lien: "La salle de bain" },
    { q: "Faites-vous du dépannage d’urgence ?", r: "Notre métier est la rénovation. Si vous avez une fuite active, coupez l’eau et appelez un dépannage ou votre assureur, qui en propose souvent un. Nous venons ensuite trouver la cause et réparer pour de bon.", chemin: EAU + "recherche-de-fuite/", lien: "La recherche de fuite" },
    { q: "Combien coûte la rénovation de la plomberie ?", r: "La longueur des réseaux, l’accès aux murs et le nombre de points d’eau font le prix. Donnez-nous votre plan, même dessiné à la main, et votre budget. Nous vous proposons un tracé plus court avant de vous proposer un chiffre." },
  ],
});

export const suite: Contenu["suite"] = { titre: "Autour de l’eau et de la chaleur", texte: "Les pièces concernées, les métiers qui suivent et nos quartiers." };
export const cheminsVoisins = [
  EAU + "plomberie-renovation/", EAU + "recherche-de-fuite/", EAU + "chauffage/", B + "renovation-salle-d-eau-wc/", C + "pose-cuisine/", ELEC, SOLS + "carrelage/carrelage-salle-de-bain/", L + "renovation-restaurant/",
  Z + "paris-9/", Z + "paris-12/", Z + "paris-14/", Z + "paris-20/",
];
