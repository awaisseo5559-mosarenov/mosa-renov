import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Reperes, Tableau } from "@/components/Service";
import { ELEC, I, L, MACON, P, PEINTURE, PLACO, R, SOLS, Z } from "@/content/liens";

export const chemin = L;

export const meta: Contenu["meta"] = {
  titre: "Rénovation de locaux professionnels à Paris | Mosa Renov",
  description:
    "Rénovation de local professionnel ou commercial à Paris et en Île-de-France : bureaux, boutique, restaurant, hôtel. Autorisations, calendrier, devis gratuit.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Locaux professionnels",
  titre: "Rénovation de locaux professionnels en Île-de-France",
  texte: "Chaque semaine fermée compte. Nous travaillons à l’envers : d’abord votre date d’ouverture, ensuite le planning, enfin les matières.",
  ancre: "#formalites",
  lien: "Quelles formalités pour mon local ?",
  photo: "bureaux-cloisons-vitrees",
  alt: "Bureaux, boutique, restaurant et hôtel rénovés",
});

export const lieux = typo([
  { id: "bureaux", nom: "Bureaux", chemin: L + "renovation-bureaux-paris/", photo: "bureau-vitre-fauteuils", alt: "Bureau vitré avec fauteuils et grande table" },
  { id: "boutique", nom: "Boutique", chemin: L + "renovation-boutique-local-commercial/", photo: "boutique-portant", alt: "Boutique avec vêtements sur portants" },
  { id: "restaurant", nom: "Restaurant", chemin: L + "renovation-restaurant/", photo: "restaurant-salle-rouge", alt: "Salle de restaurant aux murs rouges et tables dressées" },
  { id: "hotel", nom: "Hôtel", chemin: L + "renovation-hotel/", photo: "chambre-hotel-sombre", alt: "Chambre d’hôtel aux tons sombres avec lumière tamisée" },
]);

export const bref: Bref = typo({
  texte:
    "La rénovation d’un local professionnel prend de trois semaines à six mois selon l’activité. Ce n’est pas le chantier qui est long, c’est ce qui vient avant : un lieu qui reçoit du public demande une autorisation de travaux, instruite en quatre mois. Des bureaux sans public n’en ont pas besoin. Nous montons le dossier, puis nous travaillons de nuit ou par zones si vous restez ouvert.",
  reperes: [
    ["Bureaux", "Trois semaines à quatre mois, souvent sans fermer"],
    ["Commerce", "Trois à cinq mois, du plan à l’ouverture"],
    ["Autorisation", "Quatre mois pour un lieu ouvert au public"],
    ["Budget", "Construit autour de votre chiffre et de votre date"],
  ],
});

export const formalites: Entete = typo({
  titre: "De quelles autorisations avez-vous besoin ?",
  texte: "Dites-nous ce que vous ouvrez et ce que vous changez. La liste se fait toute seule, avec les délais.",
  note: "Délais d’instruction à partir d’un dossier complet. Ce résumé ne remplace pas l’avis de la mairie.",
  sources: [
    { nom: "Service-Public Entreprendre, travaux dans un ERP", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F31687" },
    { nom: "devanture et enseigne", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F32169" },
  ],
});

export const repartition: Tableau = typo({
  titre: "Qui paie quoi, le locataire ou le propriétaire ?",
  texte: "C’est la première question à poser, avant même le devis. Tout est dans le bail, mais le bail ne peut pas tout.",
  colonnes: ["Travaux", "Le locataire", "Le propriétaire"],
  lignes: [
    { nom: "L’aménagement", a: "À sa charge : cloisons, sols, peinture, comptoir, éclairage", b: "Rien, sauf accord particulier ou mois de loyer offerts", chemin: PLACO + "cloison-placo/" },
    { nom: "L’entretien courant", a: "À sa charge", b: "Rien" },
    { nom: "Les grosses réparations", a: "Pas pour un bail signé ou renouvelé depuis le 5 novembre 2014", b: "Murs porteurs, voûtes, poutres, toiture entière", chemin: MACON },
    { nom: "La mise aux normes", a: "Souvent, si le bail le prévoit", b: "Quand elle touche au gros œuvre", chemin: ELEC + "mise-aux-normes-electrique/" },
    { nom: "La façade", a: "Sa vitrine et son enseigne", b: "Le mur lui-même, avec la copropriété", chemin: I },
  ],
  note: "Un inventaire des charges et des travaux doit être joint au bail commercial. Relisez-le avec nous avant de signer.",
  sources: [{ nom: "CCI Paris Île-de-France", url: "https://www.entreprises.cci-paris-idf.fr/fiches-pratiques/bail-commercial-reparations-et-travaux-de-renovation-energetique" }],
});

export const ouvert: Reperes = typo({
  titre: "Faire des travaux sans fermer",
  texte: "Fermer un mois coûte parfois plus que le chantier. Il existe presque toujours une autre façon de s’organiser.",
  liste: [
    { nom: "Par zones", valeur: "Le plus simple", texte: "Une moitié travaille, l’autre est en chantier. Une cloison étanche et un accès séparé pour les ouvriers." },
    { nom: "La nuit et tôt le matin", valeur: "Pour les commerces", texte: "Le bruit doit respecter les horaires de la ville et le règlement de l’immeuble. La nuit, on peint, on pose, on câble. On ne casse pas.", chemin: I, lien: "Les horaires de travaux" },
    { nom: "Pendant la fermeture annuelle", valeur: "Trois semaines en août", texte: "Tout est commandé au printemps, livré en juillet. L’équipe est doublée. C’est court, et cela se prépare six mois avant." },
    { nom: "En plusieurs saisons", valeur: "Pour étaler la dépense", texte: "La vitrine d’abord, la réserve ensuite. Le plan final est dessiné dès le départ pour ne rien refaire." },
  ],
});

export const methode: Deroule = typo({
  titre: "Comment nous menons un chantier professionnel",
  texte: "Vous avez une activité à faire tourner. Nous vous demandons quatre décisions, au bon moment.",
  etapes: [
    { nom: "La visite avant le bail", duree: "Idéalement", texte: "Puissance électrique, évacuations, hauteur, gaine, accessibilité. Un défaut vu avant la signature se négocie." },
    { nom: "Le plan et le budget", duree: "Deux à quatre semaines", texte: "Un plan coté, un chiffrage par lot, et ce que l’on peut repousser. Vous gardez la main sur chaque ligne." },
    { nom: "Le dossier", duree: "Quatre mois au plus", texte: "Nous préparons les pièces de sécurité et d’accessibilité avec un architecte si la surface l’exige. Les commandes partent pendant l’instruction." },
    { nom: "Les travaux", duree: "Selon le lieu", texte: "Un conducteur, une réunion par semaine, un planning affiché. Vous savez le lundi ce qui sera fini le vendredi." },
    { nom: "L’ouverture", duree: "Le jour dit", texte: "Contrôles, attestations, ménage. Nous restons joignables la première semaine, quand les petites choses apparaissent." },
  ],
});

export const budget: Budget = typo({
  titre: "Votre activité fixe le budget, pas nous",
  texte: "Dites-nous ce que votre projet peut supporter et quand il doit rapporter. Nous mettons l’argent là où vos clients le verront.",
  postes: [
    { nom: "Ce que le client voit", note: "L’entrée, le comptoir, la lumière. Le reste peut rester simple et propre.", chemin: ELEC + "eclairage-spots-led/" },
    { nom: "Garder l’existant", note: "Un faux plafond repeint, une gaine laissée visible, un sol poncé.", chemin: PLACO + "faux-plafond/" },
    { nom: "Le sol", note: "Un sol souple de qualité se pose vite et ne demande pas de fermer longtemps.", chemin: SOLS + "sols-souples/" },
    { nom: "Le bailleur", note: "Une participation ou des loyers offerts se demandent avant la signature. Notre devis vous sert d’argument." },
    { nom: "Les phases", note: "On ouvre avec l’essentiel, on termine après les premiers mois de recettes.", chemin: PEINTURE + "peinture-interieure/" },
    { nom: "La TVA", note: "Elle est de 20 % sur un local professionnel, et le plus souvent récupérable. Parlez-en à votre comptable.", chemin: P },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur les locaux professionnels",
  liste: [
    { q: "Faut-il une autorisation pour rénover un local commercial ?", r: "Oui, dès que le lieu reçoit du public : c’est l’autorisation de travaux, instruite en quatre mois à partir d’un dossier complet. Sans réponse au bout de ce délai, elle est acceptée, sauf si vous demandez une dérogation. Repeindre ou changer un sol à l’identique n’est pas concerné." },
    { q: "Qui paie les travaux dans un local commercial ?", r: "Le locataire paie l’aménagement et l’entretien. Le propriétaire garde les grosses réparations, comme la toiture ou les murs porteurs, pour les baux signés ou renouvelés depuis novembre 2014. Le détail figure dans l’inventaire joint au bail." },
    { q: "Quelle TVA pour des travaux dans un local professionnel ?", r: "20 %. Le taux réduit de 10 % est réservé aux logements de plus de deux ans. Une entreprise soumise à la TVA la récupère en général.", chemin: P, lien: "Les prix des travaux" },
    { q: "Peut-on transformer un local commercial en logement ?", r: "C’est parfois possible, avec un changement de destination à demander à la mairie et l’accord du règlement de copropriété. À Paris, certaines rues protègent le commerce en rez-de-chaussée. Vérifiez avant d’acheter.", chemin: R + "renovation-appartement-paris/renovation-loft-paris/", lien: "Transformer un atelier en loft" },
    { q: "Mon local doit-il être accessible aux fauteuils roulants ?", r: "Oui s’il reçoit du public. Des dérogations existent si c’est techniquement impossible, si l’immeuble est protégé, si la dépense est disproportionnée ou si la copropriété refuse. Une marche à l’entrée se règle souvent avec une rampe amovible." },
    { q: "Travaillez-vous la nuit ou le week-end ?", r: "Oui, pour les travaux silencieux et quand l’immeuble le permet. À Paris, les travaux bruyants chez les particuliers et dans les immeubles sont limités aux jours de semaine et au samedi. Nous gardons la démolition pour ces heures." },
    { q: "Combien coûte la rénovation d’un local professionnel ?", r: "L’activité fait le prix : un bureau demande des cloisons et des prises, un restaurant demande une cuisine et une extraction. Donnez-nous votre budget et votre date. Nous répondons par un plan et des priorités, et nous en parlons." },
  ],
});

export const suite: Contenu["suite"] = { titre: "Votre activité, votre page", texte: "Quatre pages détaillées, les métiers que nous faisons venir et les quartiers d’affaires." };
export const cheminsVoisins = [
  L + "renovation-bureaux-paris/", L + "renovation-boutique-local-commercial/", L + "renovation-restaurant/", L + "renovation-hotel/", ELEC + "mise-aux-normes-electrique/", PLACO + "faux-plafond/", I, R,
  Z + "paris-1/", Z + "paris-2/", Z + "paris-8/", "/zones-intervention/hauts-de-seine-92/",
];
