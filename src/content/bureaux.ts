import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Illustre, Reperes, Tableau } from "@/components/Service";
import { ELEC, EAU, L, M, PEINTURE, PLACO, R, SOLS, Z } from "@/content/liens";

export const chemin = L + "renovation-bureaux-paris/";

export const meta: Contenu["meta"] = {
  titre: "Aménagement de bureaux à Paris et Île-de-France | Mosa Renov",
  description:
    "Aménagement de bureaux à Paris et en Île-de-France, même en site occupé : surface par personne, cloisons vitrées, acoustique. Calculez vos m² et votre budget.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Bureaux",
  titre: "Aménagement de bureaux à Paris et en Île-de-France",
  texte: "Vos équipes reviennent si l’endroit donne envie. De la lumière, du silence quand il en faut, et une table où l’on déjeune ensemble.",
  ancre: "#surface",
  lien: "Calculer la surface utile",
  photo: "bureaux-cloisons-vitrees",
  alt: "Bureaux lumineux séparés par des cloisons vitrées à cadre noir",
});

export const bref: Bref = typo({
  texte:
    "L’aménagement de bureaux à Paris prend trois à huit semaines pour 100 à 300 m², quatre à six mois au-delà de 500 m². La loi ne fixe pas de surface minimale par poste, mais le repère des spécialistes est de 10 à 11 m² par personne. Sans public et sans changement de façade, aucune autorisation n’est nécessaire pour refaire l’intérieur.",
  reperes: [
    ["Durée", "Trois à huit semaines jusqu’à 300 m²"],
    ["Surface", "10 à 11 m² par personne, partages non compris"],
    ["Pendant les travaux", "Par zones, ou le soir pour le plus bruyant"],
    ["Budget", "Au poste de travail plutôt qu’au mètre carré"],
  ],
});

export const surface: Entete = typo({
  titre: "De combien de mètres carrés avez-vous besoin ?",
  texte: "Indiquez votre équipe et votre façon de travailler. Le plateau se remplit à mesure.",
  note: "Repères de la norme NF X 35-102 : 10 m² pour un bureau seul, 11 m² par personne à plusieurs, 15 m² quand on téléphone toute la journée. Nous ajoutons un quart pour les réunions, le café et les passages.",
  sources: [{ nom: "Service-Public Entreprendre, locaux de travail", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F24505" }],
});

export const confort: Illustre = typo({
  titre: "Ce dont vos équipes vous parleront",
  texte: "Personne ne félicite un faux plafond. Mais tout le monde se plaint d’un bureau où l’on entend tout et où l’on a froid.",
  photo: "salle-reunion-vitree",
  alt: "Salle de réunion vitrée avec longue table et chaises dans des bureaux rénovés",
  liste: [
    { nom: "Le bruit", texte: "Plafond absorbant, moquette ou sol avec sous-couche, panneaux aux murs. Une cabine fermée pour deux règle la moitié du problème.", chemin: PLACO + "isolation-phonique/", lien: "L’isolation phonique" },
    { nom: "La lumière du jour", texte: "La loi demande de la lumière naturelle autant que possible. On place les postes près des fenêtres et les salles de réunion au centre, derrière du verre." },
    { nom: "La lumière du soir", texte: "Des luminaires qui n’éblouissent pas l’écran, et un éclairage que l’on peut baisser par zone.", chemin: ELEC + "eclairage-spots-led/", lien: "L’éclairage LED" },
    { nom: "L’air et la température", texte: "Une salle de réunion pleine devient étouffante en vingt minutes. Elle a besoin de son propre débit d’air.", chemin: EAU + "climatisation/", lien: "La climatisation" },
    { nom: "Les prises", texte: "Au sol ou dans les tables, avec le réseau. On en prévoit un quart de plus que demandé, et personne ne l’a jamais regretté.", chemin: ELEC + "renovation-electrique/", lien: "L’électricité" },
  ],
});

export const cloisons: Tableau = typo({
  titre: "Cloisonner, ou laisser ouvert ?",
  texte: "Un bon plateau mélange les deux. Le plus dur est de placer les portes au bon endroit.",
  colonnes: ["Solution", "Ce qu’elle apporte", "Ce qu’il faut savoir"],
  lignes: [
    { nom: "La cloison en placo", a: "Vraie isolation, prix doux, portes au choix", b: "Elle reste. Pensez au prochain déménagement avant de couper une fenêtre en deux.", chemin: PLACO + "cloison-placo/" },
    { nom: "La cloison vitrée", a: "Elle isole du bruit et garde la lumière", b: "Le simple vitrage filtre peu les voix. Un double vitrage acoustique change tout pour une salle de direction." },
    { nom: "La cloison amovible", a: "Elle se démonte et se remonte ailleurs", b: "Plus chère à l’achat, intéressante si l’équipe change chaque année." },
    { nom: "Le meuble ou le rideau", a: "Souple, rapide, chaleureux", b: "Il absorbe un peu le bruit, il ne l’arrête pas. Très bien pour un coin lecture." },
  ],
});

export const regles: Reperes = typo({
  titre: "Ce que dit le Code du travail",
  texte: "Quelques obligations simples, à prévoir dès le plan. Les rattraper après coup coûte plus cher.",
  sources: [
    { nom: "Code du travail numérique, sanitaires", url: "https://code.travail.gouv.fr/code-du-travail/r4228-10" },
    { nom: "Service-Public Entreprendre", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F24505" },
  ],
  liste: [
    { nom: "La surface par poste", valeur: "Pas de minimum légal", texte: "L’espace doit permettre de bouger sans danger. Les 10 m² par personne sont un repère de confort, pas une loi." },
    { nom: "Les sanitaires", valeur: "Par tranche de 20", texte: "Un cabinet et un urinoir pour vingt hommes, deux cabinets pour vingt femmes. Ils ne s’ouvrent pas directement sur les bureaux.", chemin: R + "renovation-salle-de-bain/renovation-salle-d-eau-wc/", lien: "Rénover des WC" },
    { nom: "Les issues", valeur: "Toujours libres", texte: "Le nombre et la largeur des sorties dépendent de l’effectif. Une nouvelle cloison ne doit jamais allonger le chemin vers l’escalier." },
    { nom: "Au-delà de 1 000 m²", valeur: "Décret tertiaire", texte: "La consommation d’énergie doit baisser de 40 % d’ici 2030, puis de 50 % et de 60 % les décennies suivantes. Profitez des travaux pour l’éclairage et le chauffage.", chemin: M + "renovation-energetique/", lien: "La rénovation énergétique" },
  ],
});

export const deroule: Deroule = typo({
  titre: "Rénover des bureaux occupés",
  texte: "Vos équipes continuent à travailler. C’est une question d’ordre et de propreté.",
  etapes: [
    { nom: "Écouter", duree: "Une semaine", texte: "Qui téléphone, qui se concentre, qui reçoit. Le plan sort de là, pas d’un catalogue de mobilier." },
    { nom: "Découper en zones", duree: "Une semaine", texte: "Un tiers du plateau se libère, les autres se serrent un peu. Deux jours de télétravail de plus suffisent souvent." },
    { nom: "Faire le bruyant", duree: "Quelques jours par zone", texte: "Dépose et perçages tôt le matin, prévenus une semaine à l’avance. Le reste de la journée est calme." },
    { nom: "Monter et câbler", duree: "Deux semaines par zone", texte: "Cloisons, plafond, électricité, réseau. Chaque prise est testée et étiquetée." },
    { nom: "Peindre et rendre", duree: "Un week-end", texte: "Peinture sans odeur, sol, ménage. Le lundi, l’équipe s’installe et la zone suivante commence.", chemin: PEINTURE + "peinture-interieure/", lien: "La peinture" },
  ],
});

export const budget: Budget = typo({
  titre: "Des bureaux neufs, à votre budget",
  texte: "Comptez par personne : cela rend les choix plus clairs. Voici où l’on peut être malin.",
  postes: [
    { nom: "Les cloisons", note: "Du verre là où il se voit, du placo ailleurs. La différence de prix est importante.", chemin: PLACO + "cloison-placo/" },
    { nom: "Le plafond", note: "Remplacer les dalles abîmées et garder l’ossature. Deux jours, et tout paraît neuf.", chemin: PLACO + "faux-plafond/" },
    { nom: "Le sol", note: "Des dalles de moquette se remplacent une par une. Pas de chantier le jour où le café tombe.", chemin: SOLS + "sols-souples/" },
    { nom: "Le mobilier", note: "Gardez les bons bureaux, changez les plateaux. Nous pouvons réutiliser une partie de l’existant." },
    { nom: "Le bail", note: "À rendre en l’état ? Choisissez des aménagements démontables dès le départ." },
    { nom: "Les phases", note: "L’accueil et la salle de réunion d’abord. Le reste suit, trimestre après trimestre." },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur les bureaux",
  liste: [
    { q: "Quelle surface par personne dans un bureau ?", r: "Le Code du travail ne donne pas de chiffre. La norme conseille 10 m² pour un bureau individuel, 11 m² par personne dans un bureau partagé et 15 m² si l’activité repose sur le téléphone. Avec le télétravail, on compte en postes occupés plutôt qu’en salariés." },
    { q: "Faut-il une autorisation pour rénover des bureaux ?", r: "Non pour les cloisons, les sols, l’électricité et la peinture, si vous ne recevez pas de public. Oui si vous touchez à la façade, si le local change d’usage ou si une partie reçoit des clients. Le bail demande souvent l’accord du propriétaire pour déplacer une cloison." },
    { q: "Peut-on aménager des bureaux dans un appartement haussmannien ?", r: "Oui, beaucoup d’entreprises parisiennes y travaillent. Il faut vérifier que le local est bien classé en bureaux, protéger parquets et moulures, et passer les câbles dans les plinthes. Les pièces en enfilade font de belles salles de réunion.", chemin: R + "renovation-appartement-paris/renovation-appartement-haussmannien/", lien: "L’appartement haussmannien" },
    { q: "Combien de temps pour rénover 200 m² de bureaux ?", r: "Cinq à sept semaines si le plateau est vide. Huit à dix semaines si vous restez sur place, car on avance par zones. Ajoutez trois semaines avant pour le plan et les commandes." },
    { q: "Comment réduire le bruit dans un open space ?", r: "On commence par le plafond, qui renvoie le plus de son. Puis le sol, puis deux ou trois panneaux bien placés. Enfin, on donne un endroit fermé à ceux qui téléphonent. Les écrans entre bureaux seuls changent peu de choses." },
    { q: "Peut-on rester dans les bureaux pendant les travaux ?", r: "Oui, dans la plupart des cas. Une cloison provisoire fermée au ruban, un aspirateur relié aux outils et un nettoyage chaque soir. Nous gardons toujours une sortie de secours et des sanitaires utilisables." },
    { q: "Combien coûte l’aménagement de bureaux à Paris ?", r: "Les cloisons, l’électricité et la climatisation font l’essentiel. Dites-nous combien vous êtes et combien vous pouvez y mettre. Nous proposons un plan, des priorités, et nous ajustons ensemble.", chemin: L, lien: "Les locaux professionnels" },
  ],
});

export const suite: Contenu["suite"] = { titre: "Autour des bureaux", texte: "Les métiers qui interviennent, les autres locaux et les quartiers d’affaires." };
export const cheminsVoisins = [
  L + "renovation-boutique-local-commercial/", PLACO + "cloison-placo/", PLACO + "faux-plafond/", ELEC + "renovation-electrique/", EAU + "climatisation/", SOLS + "sols-souples/", L, R + "renovation-appartement-paris/renovation-loft-paris/",
  Z + "paris-2/", Z + "paris-8/", Z + "paris-9/", "/zones-intervention/hauts-de-seine-92/",
];
