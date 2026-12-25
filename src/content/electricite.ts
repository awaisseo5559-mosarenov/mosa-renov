import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Illustre, Reperes, Tableau } from "@/components/Service";
import { A, B, C, EAU, ELEC, L, P, PEINTURE, PLACO, Z } from "@/content/liens";

export const chemin = ELEC;

export const meta: Contenu["meta"] = {
  titre: "Électricien à Paris et Île-de-France, rénovation | Mosa Renov",
  description:
    "Électricien à Paris et en Île-de-France pour rénover un appartement ou une maison : tableau, prises, norme NF C 15-100. Comptez vos prises, devis gratuit.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Électricité",
  titre: "Électricien à Paris et en Île-de-France",
  texte: "Dans un immeuble ancien, l’électricité a souvent été ajoutée trois fois, par trois personnes. Nous remettons tout sur un seul plan, avec des noms lisibles dans le tableau.",
  ancre: "#prises",
  lien: "Combien de prises chez moi ?",
  photo: "electricien-cable-main",
  alt: "Main gantée d’un électricien tenant un câble dénudé",
});

export const bref: Bref = typo({
  texte:
    "Un électricien refait l’installation d’un appartement parisien en une à deux semaines, avant la plâtrerie et les peintures. Le bon moment, c’est quand les murs sont déjà ouverts. La norme NF C 15-100 fixe le nombre de prises, les protections et la terre. Si votre installation a plus de quinze ans, un diagnostic est obligatoire pour vendre ou pour louer.",
  reperes: [
    ["Durée", "Une à deux semaines pour un appartement"],
    ["Norme", "NF C 15-100, série de 2024"],
    ["Diagnostic", "Après quinze ans, pour vendre ou louer"],
    ["Budget", "Adapté en gardant les circuits sains"],
  ],
});

export const prises: Entete = typo({
  titre: "Combien de prises vous faut-il ?",
  texte: "Réglez vos pièces, puis passez du minimum de la norme à ce que l’on installe pour vivre sans multiprise.",
  note: "Minimum de la norme NF C 15-100 pour les prises courantes. Le confort est notre conseil, pas une règle. Les appareils de cuisine ont leurs propres circuits.",
  sources: [{ nom: "Legrand, les prises et la norme", url: "https://www.legrand.fr/actualites/les-prises-de-courant-norme-nfc-15-100" }],
});

export const signes: Tableau = typo({
  titre: "Faut-il refaire votre électricité ?",
  texte: "Ouvrez le placard du compteur et regardez autour de vous. Ces signes ne trompent pas un électricien.",
  colonnes: ["Ce que vous voyez", "Ce que cela veut dire", "Ce que nous faisons"],
  lignes: [
    { nom: "Des fusibles en porcelaine", a: "Une protection d’un autre temps, sans interrupteur différentiel", b: "Un tableau neuf, avec une protection par circuit", chemin: ELEC + "tableau-electrique/" },
    { nom: "Des fils sous tissu", a: "L’isolant sèche et tombe quand on le touche", b: "On retire les fils et l’on passe des câbles neufs dans les mêmes trajets", chemin: ELEC + "renovation-electrique/" },
    { nom: "Des prises à deux trous", a: "Pas de terre sur ce circuit, ou nulle part", b: "On cherche la terre de l’immeuble, puis on l’amène dans chaque pièce", chemin: ELEC + "mise-aux-normes-electrique/" },
    { nom: "Un disjoncteur qui saute", a: "Trop d’appareils sur un circuit, ou un défaut quelque part", b: "On isole les circuits un par un jusqu’à trouver le fautif" },
    { nom: "Une prise tiède ou noircie", a: "Un fil desserré qui chauffe", b: "Coupez ce circuit et appelez. Cela ne s’attend pas" },
    { nom: "Des multiprises partout", a: "Une installation saine, mais trop petite", b: "On ajoute des prises depuis les boîtes existantes, sans tout refaire" },
  ],
  note: "Le diagnostic vérifie notamment l’appareil de coupure général, le différentiel, la protection de chaque circuit et la sécurité de la salle de bain. Il est valable trois ans pour une vente et six ans pour une location.",
  sources: [{ nom: "Service-Public", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F18692" }],
});

export const prestations: Reperes = typo({
  titre: "Ce que nos électriciens font chez vous",
  texte: "De la rénovation complète à la simple ligne de spots, toujours avec un schéma que vous gardez.",
  liste: [
    { nom: "Rénovation complète", valeur: "Tout refaire, une seule fois", texte: "Tableau, gaines, prises, lumières, réseau internet. On trace tout au mur avec vous avant de percer.", chemin: ELEC + "renovation-electrique/", lien: "La rénovation électrique" },
    { nom: "Mise aux normes", valeur: "L’essentiel d’abord", texte: "La terre, le différentiel, la salle de bain. On sécurise sans ouvrir tous les murs.", chemin: ELEC + "mise-aux-normes-electrique/", lien: "La norme NF C 15-100" },
    { nom: "Tableau électrique", valeur: "Une journée, le plus souvent", texte: "Un tableau neuf, des étiquettes claires et de la place pour plus tard.", chemin: ELEC + "tableau-electrique/", lien: "Changer le tableau" },
    { nom: "Éclairage et spots", valeur: "La lumière au bon endroit", texte: "Trois sources douces valent mieux qu’un plafonnier puissant. On teste avec une lampe avant de percer le plafond.", chemin: ELEC + "eclairage-spots-led/", lien: "L’éclairage LED" },
    { nom: "Borne de recharge", valeur: "Au garage ou en copropriété", texte: "Une ligne dédiée, une protection adaptée et, en immeuble, une demande au syndic.", chemin: ELEC + "borne-de-recharge/", lien: "La borne de recharge" },
  ],
});

export const conseils: Illustre = typo({
  titre: "Faire passer des câbles sans abîmer un bel appartement",
  texte: "On ne creuse pas une rainure dans une corniche. Voici par où nous passons quand les murs ont cent ans.",
  photo: "prise-murale-en-pose",
  alt: "Prise murale en cours de pose, fils visibles dans le mur",
  liste: [
    { nom: "Derrière les plinthes", texte: "On les dépose, on glisse les gaines, on les remet. Rien ne se voit." },
    { nom: "Dans les anciens tubes", texte: "Beaucoup d’immeubles ont déjà des conduits. S’ils sont libres, on y tire les nouveaux fils." },
    { nom: "Sous un parquet", texte: "Quelques lames se soulèvent entre deux lambourdes. Le parqueteur passe avec nous.", chemin: "/metiers/sols/parquet/", lien: "Le parquet" },
    { nom: "Dans un faux plafond", texte: "Un couloir rabaissé de dix centimètres distribue tout l’appartement et accueille les spots.", chemin: PLACO + "faux-plafond/", lien: "Le faux plafond" },
    { nom: "Dans une rainure, en dernier", texte: "Toujours droite, jamais dans un mur porteur sans vérifier. Le peintre la referme ensuite.", chemin: PEINTURE + "enduit-lissage-murs/", lien: "Reprendre les murs" },
  ],
});

export const deroule: Deroule = typo({
  titre: "Comment se passe le chantier",
  texte: "Vous pouvez rester chez vous si l’on avance par moitié. Pour une rénovation complète, une semaine ailleurs est plus confortable.",
  etapes: [
    { nom: "Le plan au mur", duree: "Une matinée", texte: "On marche de pièce en pièce avec un crayon. Où dort-on, où travaille-t-on, où charge-t-on le téléphone ?" },
    { nom: "Les gaines", duree: "Trois à six jours", texte: "Saignées, passages, boîtes. C’est la partie bruyante, annoncée aux voisins." },
    { nom: "Le tableau", duree: "Un jour", texte: "La coupure dure quelques heures. Le réfrigérateur peut attendre, on le sait et on commence tôt." },
    { nom: "Les murs refermés", duree: "Avec le plaquiste", texte: "Plâtre, enduit, peinture. L’électricien s’absente pendant ce temps.", chemin: PLACO, lien: "La plâtrerie" },
    { nom: "Les appareils", duree: "Un à deux jours", texte: "Prises, interrupteurs, luminaires, essais. Vous recevez le schéma et les étiquettes du tableau." },
  ],
});

export const budget: Budget = typo({
  titre: "Sécuriser d’abord, embellir ensuite",
  texte: "Une installation n’est pas toujours à jeter. Nous gardons ce qui est sain et nous commençons par ce qui est dangereux.",
  postes: [
    { nom: "Le tableau d’abord", note: "Un tableau neuf protège même de vieux circuits, le temps de refaire le reste.", chemin: ELEC + "tableau-electrique/" },
    { nom: "Pendant les peintures", note: "Reboucher une rainure dans un mur que l’on va enduire ne coûte presque rien. Après, c’est une autre histoire.", chemin: PEINTURE },
    { nom: "Les goulottes", note: "Dans une cave, un bureau ou un placard, une goulotte propre évite d’ouvrir le mur." },
    { nom: "L’appareillage", note: "Une belle gamme dans le salon, une gamme simple ailleurs. La sécurité est la même." },
    { nom: "Les gaines vides", note: "En laisser une ou deux pendant les travaux coûte peu, et évite de rouvrir dans cinq ans." },
    { nom: "Par étapes", note: "Cuisine et salle de bain cette année, chambres l’an prochain. Le tableau est prévu pour l’ensemble.", chemin: P },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions à un électricien",
  liste: [
    { q: "Quand faut-il refaire l’électricité d’un appartement ?", r: "Quand il n’y a pas de terre, pas de différentiel ou des fils sous tissu. Et aussi quand vous ouvrez déjà les murs : c’est le moment le moins cher pour le faire, même si tout semble marcher.", chemin: ELEC + "renovation-electrique/", lien: "Tout refaire" },
    { q: "Combien de prises faut-il par pièce ?", r: "La norme demande au moins cinq prises dans un séjour de moins de 28 m² et sept au-delà, trois par chambre, six dans une cuisine de plus de 4 m² dont quatre au-dessus du plan de travail, et une dans les autres pièces de plus de 4 m². En pratique, on en pose davantage." },
    { q: "Combien de prises sur un disjoncteur ?", r: "Huit au plus sur un circuit en 1,5 mm², douze en 2,5 mm². Les gros appareils, comme le four, la plaque ou le lave-linge, ont chacun leur ligne." },
    { q: "Mon installation est ancienne, dois-je la mettre aux normes ?", r: "Rien n’oblige à tout refaire si vous n’y touchez pas. Mais dès que vous rénovez, la partie neuve doit suivre la norme. Pour louer, le logement doit être sûr : le bailleur répond d’une installation dangereuse.", chemin: ELEC + "mise-aux-normes-electrique/", lien: "La mise aux normes" },
    { q: "Peut-on vendre un appartement avec une électricité ancienne ?", r: "Oui. Il faut un diagnostic de moins de trois ans si l’installation a plus de quinze ans. L’acheteur est prévenu et négocie en général le montant des travaux." },
    { q: "Qu’est-ce que le Consuel ?", r: "L’organisme qui contrôle la sécurité des installations électriques. Son attestation est demandée pour une installation neuve, ou entièrement refaite après une coupure par le gestionnaire du réseau. Nous remplissons le dossier pour vous." },
    { q: "Combien coûte un électricien à Paris ?", r: "Le nombre de prises, l’état des murs et la présence d’une terre dans l’immeuble font la différence. Envoyez-nous une photo de votre tableau et votre budget. Nous vous dirons ce qui est urgent, ce qui peut attendre, et nous en discutons." },
  ],
});

export const suite: Contenu["suite"] = { titre: "Autour de l’électricité", texte: "Les pièces les plus gourmandes en prises, les métiers qui suivent et nos quartiers." };
export const cheminsVoisins = [
  ELEC + "renovation-electrique/", ELEC + "mise-aux-normes-electrique/", ELEC + "tableau-electrique/", C, B, PEINTURE, EAU, L + "renovation-bureaux-paris/", A + "renovation-appartement-ancien/",
  Z + "paris-11/", Z + "paris-15/", Z + "paris-17/",
];
