import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Reperes, Tableau } from "@/components/Service";
import { A, B, BOIS, C, EAU, ELEC, L, M, MACON, P, PEINTURE, PLACO, R, SOLS, Z } from "@/content/liens";

export const chemin = M;

export const meta: Contenu["meta"] = {
  titre: "Métiers de la rénovation à Paris et Île-de-France | Mosa Renov",
  description:
    "Peintre, électricien, plombier, plaquiste, maçon, menuisier : tous les corps de métier à Paris et en Île-de-France, dans l’ordre, avec un seul interlocuteur.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Nos métiers",
  titre: "Les métiers de la rénovation à Paris et en Île-de-France",
  texte: "Huit corps de métier, une seule équipe et un seul numéro. Le plus difficile n’est pas de trouver les artisans, c’est de les faire passer dans le bon ordre.",
  ancre: "#ordre",
  lien: "Essayer de les mettre dans l’ordre",
  photo: "metier-menuiserie-outils",
  alt: "Outils de menuisier rangés sur un mur d’atelier",
});

export const lames = typo([
  { nom: "Peinture", chemin: PEINTURE, photo: "metier-peinture-rouleaux", alt: "Rouleaux de peinture et bandes de couleur sur un mur" },
  { nom: "Électricité", chemin: ELEC, photo: "metier-electricite-cablage", alt: "Câblage d’un tableau électrique" },
  { nom: "Plomberie", chemin: EAU, photo: "metier-plomberie-cuivre", alt: "Tubes de cuivre cintrés côte à côte" },
  { nom: "Sols", chemin: SOLS, photo: "metier-sols-parquet", alt: "Parquet en chêne posé en chevrons" },
  { nom: "Plâtrerie", chemin: PLACO, photo: "metier-placo-ossature", alt: "Ossature métallique d’une future cloison en placo" },
  { nom: "Maçonnerie", chemin: MACON, photo: "metier-maconnerie-mur", alt: "Mur de pierre mis à nu pendant des travaux" },
  { nom: "Menuiserie", chemin: BOIS, photo: "metier-menuiserie-outils", alt: "Outils de menuisier rangés sur un mur d’atelier" },
  { nom: "Énergie", chemin: M + "renovation-energetique/", photo: "metier-energie-isolant", alt: "Charpente isolée sous une fenêtre de toit" },
]);

export const bref: Bref = typo({
  texte:
    "Une rénovation complète fait intervenir huit corps de métier : maçon, plombier, électricien, plaquiste, carreleur, menuisier, peintre et parqueteur. Une entreprise tous corps d’état les réunit sous un seul contrat et répond de l’ensemble. L’ordre compte autant que le savoir-faire : un métier qui passe trop tôt est un métier qui revient, et que l’on paie deux fois.",
  reperes: [
    ["Corps de métier", "Huit, du gros œuvre aux finitions"],
    ["Interlocuteur", "Un seul, de la visite aux clés"],
    ["Garanties", "Un an, deux ans et dix ans selon les travaux"],
    ["Budget", "Vous le fixez, nous répartissons entre les métiers"],
  ],
});

export const ordre: Entete = typo({
  titre: "Et si c’était vous, le chef de chantier ?",
  texte: "Ces huit équipes sont dans le désordre. Déplacez-les avec les flèches : le compteur vous dit combien de fois quelqu’un devra revenir.",
  note: "Ordre habituel pour un appartement. La plomberie et l’électricité avancent souvent côte à côte, et certains chantiers demandent quelques aller-retour prévus à l’avance.",
});

export const qui: Reperes = typo({
  titre: "Quel artisan pour quels travaux ?",
  texte: "On ne sait pas toujours qui appeler pour une fissure ou une prise qui chauffe. Voici à qui revient chaque chose.",
  liste: [
    { nom: "Peinture", valeur: "Les murs, les plafonds, les boiseries", texte: "Le peintre répare, enduit et ponce avant de peindre. Une fissure fine est pour lui, une fissure qui grandit est pour le maçon.", chemin: PEINTURE, lien: "Peintre à Paris" },
    { nom: "Électricité", valeur: "Le tableau, les prises, la lumière", texte: "Une prise qui chauffe, un disjoncteur qui saute, des fils sous tissu : ce sont des urgences calmes, à traiter avant les peintures.", chemin: ELEC, lien: "Électricien à Paris" },
    { nom: "Plomberie et chauffage", valeur: "L’eau, les évacuations, les radiateurs", texte: "Tout ce qui coule et tout ce qui chauffe. On refait les réseaux quand les murs sont ouverts, jamais après le carrelage.", chemin: EAU, lien: "Plomberie à Paris" },
    { nom: "Sols", valeur: "Parquet, carrelage, béton ciré, moquette", texte: "Le parqueteur et le carreleur sont deux métiers différents. Tous deux demandent un support plat, sec et propre.", chemin: SOLS, lien: "Les sols" },
    { nom: "Plâtrerie et placo", valeur: "Cloisons, plafonds, isolation", texte: "Le plaquiste ferme ce que les autres ont ouvert. C’est aussi lui qui vous sépare du bruit du voisin.", chemin: PLACO, lien: "La plâtrerie" },
    { nom: "Maçonnerie", valeur: "Murs porteurs, démolition, humidité", texte: "Il intervient en premier et repart tôt. Pour un mur porteur, un ingénieur calcule d’abord la poutre.", chemin: MACON, lien: "La maçonnerie" },
    { nom: "Menuiserie", valeur: "Placards, portes, fenêtres, verrières", texte: "Les pièces sur mesure se commandent des semaines avant la pose. C’est le menuisier qui fixe le calendrier des finitions.", chemin: BOIS, lien: "La menuiserie" },
    { nom: "Rénovation énergétique", valeur: "Isoler avant de chauffer", texte: "Plusieurs métiers autour d’un même but : moins de pertes, puis un chauffage plus petit.", chemin: M + "renovation-energetique/", lien: "La rénovation énergétique" },
  ],
});

export const comparaison: Tableau = typo({
  titre: "Une entreprise tous corps d’état ou plusieurs artisans ?",
  texte: "Les deux se défendent. Pour un seul métier, appelez un artisan. À partir de trois, quelqu’un doit tenir le planning, et ce sera vous ou nous.",
  colonnes: ["Sur le chantier", "Plusieurs artisans", "Une entreprise tous corps d’état"],
  lignes: [
    { nom: "Le contrat", a: "Un devis et une facture par métier", b: "Un seul devis, détaillé par métier" },
    { nom: "Le planning", a: "Vous appelez, vous relancez, vous décalez", b: "Nous le tenons, vous le recevez" },
    { nom: "Une malfaçon", a: "Chacun peut dire que c’est l’autre", b: "Un seul responsable, qui revient" },
    { nom: "Le prix", a: "Parfois plus bas au départ, sans la coordination", b: "La coordination est comprise, les reprises sont pour nous" },
    { nom: "Votre temps", a: "Plusieurs heures par semaine", b: "Une visite par semaine, si vous le voulez" },
    { nom: "Le bon choix", a: "Une seule pièce, un seul métier", b: "Une cuisine, une salle de bain, un logement entier", chemin: R },
  ],
});

export const garanties: Deroule = typo({
  titre: "Ce qui vous protège après le chantier",
  texte: "La loi prévoit trois garanties, qui partent toutes du même jour : celui de la réception des travaux.",
  etapes: [
    { nom: "Avant de commencer", duree: "L’attestation", texte: "Demandez l’assurance décennale de toute entreprise, la nôtre comprise. Elle doit couvrir les métiers inscrits au devis." },
    { nom: "La réception", duree: "Le jour J", texte: "On fait le tour ensemble, pièce par pièce. Ce qui ne va pas est écrit, avec une date pour le reprendre." },
    { nom: "Le parfait achèvement", duree: "Un an", texte: "Tout défaut signalé à la réception ou dans l’année est repris." },
    { nom: "Le bon fonctionnement", duree: "Deux ans", texte: "Pour les équipements que l’on peut démonter, comme un robinet ou un volet." },
    { nom: "La décennale", duree: "Dix ans", texte: "Pour ce qui touche à la solidité ou rend le logement impropre à son usage, par exemple une étanchéité qui lâche." },
  ],
});

export const budget: Budget = typo({
  titre: "Un budget, huit métiers",
  texte: "Tout ne mérite pas la même dépense. Nous vous disons où mettre l’argent, et où l’économiser sans le regretter.",
  postes: [
    { nom: "Dans les murs", note: "L’eau, les câbles, l’étanchéité. On ne fait pas d’économie sur ce que l’on ne pourra plus ouvrir.", chemin: EAU },
    { nom: "Sur les murs", note: "Une peinture se refait, une poignée se change. Ici, le simple convient très bien pour commencer.", chemin: PEINTURE },
    { nom: "Garder", note: "Un parquet se ponce, une porte se rajuste, un radiateur en fonte se repeint.", chemin: SOLS + "parquet/poncage-parquet/" },
    { nom: "Grouper", note: "Deux pièces refaites ensemble partagent les protections, les trajets et les gravats." },
    { nom: "Votre part", note: "Vider, démonter une cuisine, arracher un papier peint : ce que vous faites sort du devis." },
    { nom: "Les étapes", note: "Les réseaux cette année, les finitions l’an prochain. Le plan est dessiné dès le départ pour ne rien refaire.", chemin: P },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur les corps de métier",
  liste: [
    { q: "Quel est l’ordre des travaux dans une rénovation ?", r: "Démolition, maçonnerie, plomberie et électricité, plâtrerie, carrelage, peinture, puis parquet. On va du plus lourd au plus fragile. Les meubles sur mesure se posent entre le carrelage et la dernière couche de peinture.", chemin: A, lien: "Le planning d’un appartement" },
    { q: "Quels sont les corps de métier du second œuvre ?", r: "Le second œuvre regroupe tout ce qui n’est pas la structure : plomberie, électricité, plâtrerie, menuiserie, carrelage, sols et peinture. Le gros œuvre, c’est la maçonnerie, la charpente et la toiture." },
    { q: "Que veut dire « entreprise tous corps d’état » ?", r: "Une entreprise qui prend en charge tous les métiers d’un chantier sous un seul contrat. Elle coordonne, elle contrôle et elle répond du résultat devant vous, même quand un spécialiste intervient pour elle." },
    { q: "Intervenez-vous pour un seul métier ?", r: "Oui. Une pièce à repeindre, un tableau à changer, un parquet à poncer : nous faisons aussi les petits chantiers. Dites-nous simplement si d’autres travaux suivront, pour ne pas fermer un mur trop tôt." },
    { q: "Peut-on faire une partie des travaux soi-même ?", r: "Oui, et cela réduit le devis. Le débarras, la dépose des meubles et le décollage du papier peint s’y prêtent bien. Évitez l’électricité, l’étanchéité et tout ce qui touche à un mur porteur." },
    { q: "Comment vérifier qu’un artisan est sérieux ?", r: "Demandez son numéro de SIRET, son attestation d’assurance décennale et un devis détaillé, ligne par ligne. Une entreprise sérieuse les donne avant qu’on les réclame. Méfiez-vous d’un acompte important demandé tout de suite." },
    { q: "Combien coûte une entreprise tous corps d’état ?", r: "Tout dépend de ce que l’on garde et de ce que l’on ouvre. Donnez-nous votre budget : nous le répartissons entre les métiers, nous vous montrons ce qui rentre, et nous en discutons avant de signer quoi que ce soit.", chemin: P, lien: "Ce qui fait un prix" },
  ],
});

export const suite: Contenu["suite"] = { titre: "Par où commencer", texte: "Les métiers les plus demandés, les pièces où ils se croisent, et quelques quartiers où nous intervenons." };
export const cheminsVoisins = [
  PEINTURE + "peinture-interieure/", ELEC + "renovation-electrique/", EAU + "plomberie-renovation/", SOLS + "parquet/", PLACO + "cloison-placo/", B, C, L,
  Z + "paris-11/", Z + "paris-15/", Z + "paris-17/", Z + "paris-18/",
];
