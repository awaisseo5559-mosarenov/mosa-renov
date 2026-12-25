import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Illustre, Reperes, Tableau } from "@/components/Service";
import { B, BOIS, ELEC, EAU, L, PEINTURE, PLACO, R, SOLS, X, Z } from "@/content/liens";

export const chemin = L + "renovation-hotel/";

export const meta: Contenu["meta"] = {
  titre: "Rénovation d’hôtel à Paris, étage par étage | Mosa Renov",
  description:
    "Rénovation d’hôtel à Paris et en Île-de-France, sans fermer : chambres et salles de bain étage par étage, chambre témoin. Simulez votre planning. Devis gratuit.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Hôtel",
  titre: "Rénovation d’hôtel à Paris",
  texte: "Vos clients dorment au troisième pendant que nous refaisons le cinquième. La bonne nouvelle, c’est qu’ils ne s’en aperçoivent pas.",
  ancre: "#etages",
  lien: "Simuler un chantier sans fermer",
  photo: "chambre-hotel-claire",
  alt: "Chambre d’hôtel claire avec grand lit, tête de lit et lampes de chevet",
});

export const bref: Bref = typo({
  texte:
    "La rénovation d’un hôtel se fait étage par étage, en gardant le reste ouvert. Comptez cinq à huit semaines par étage, salles de bain comprises. On commence par une chambre témoin, que vous corrigez avant de lancer les autres. Un hôtel reçoit du public et des gens qui dorment : l’autorisation de travaux et le passage de la commission de sécurité sont à prévoir.",
  reperes: [
    ["Par étage", "Cinq à huit semaines, hôtel ouvert"],
    ["Chambre témoin", "Trois à quatre semaines, avant tout le reste"],
    ["Chambres adaptées", "Une jusqu’à 20 chambres, deux jusqu’à 50"],
    ["Budget", "À la chambre, et étalé sur plusieurs saisons"],
  ],
});

export const etages: Entete = typo({
  titre: "Combien de chambres restent ouvertes ?",
  texte: "Réglez votre hôtel, puis avancez étape par étape. Les fenêtres allumées sont les chambres que vous pouvez vendre ce soir.",
  note: "Hypothèse de calcul : quatre semaines par étage, plus une semaine pour deux chambres. L’étage situé sous le chantier peut aussi être gardé vide les jours bruyants.",
  sources: [{ nom: "DDTM, chambres adaptées dans un hôtel existant", url: "https://www.seine-maritime.gouv.fr/contenu/telechargement/59550/419217/file/FICHE_4_chambre_ERP_existant.pdf" }],
});

export const temoin: Illustre = typo({
  titre: "La chambre témoin, où tout se décide",
  texte: "Dormez-y une nuit. Vous trouverez dix choses à changer, et elles seront corrigées partout ailleurs.",
  photo: "suite-hotel-salon",
  alt: "Suite d’hôtel avec salon, canapé et grande fenêtre",
  liste: [
    { nom: "Le silence", texte: "La première note des clients. On traite la cloison entre les lits, la porte du couloir et les tuyaux de la salle de bain.", chemin: PLACO + "isolation-phonique/", lien: "L’isolation phonique" },
    { nom: "Le noir", texte: "Un rideau qui ferme vraiment, aucune diode au pied du lit, un fil de lumière sous la porte de la salle de bain." },
    { nom: "Les prises", texte: "Deux de chaque côté du lit, dont une USB, et un seul interrupteur pour tout éteindre. C’est ce que l’on touche en premier.", chemin: ELEC + "renovation-electrique/", lien: "L’électricité" },
    { nom: "La salle de bain", texte: "Une douche plutôt qu’une baignoire, une paroi facile à essuyer, un sol qui sèche vite. Votre équipe d’étage vous dira merci.", chemin: B + "douche-italienne/", lien: "La douche à l’italienne" },
    { nom: "Le bagage", texte: "Un vrai endroit pour l’ouvrir. Dans douze mètres carrés, c’est souvent une banquette sous la fenêtre.", chemin: BOIS + "dressing-sur-mesure/", lien: "Le mobilier sur mesure" },
  ],
});

export const niveaux: Tableau = typo({
  titre: "Rafraîchir, rénover ou repenser",
  texte: "Trois profondeurs de travaux. On peut les mélanger d’un étage à l’autre.",
  colonnes: ["Niveau", "Ce que l’on fait", "Ce que cela demande"],
  lignes: [
    { nom: "Rafraîchir", a: "Peinture, sol, têtes de lit, lumière. La salle de bain garde ses appareils.", b: "Une semaine pour quatre chambres. Peu de bruit, presque pas d’arrêt.", chemin: PEINTURE + "peinture-interieure/" },
    { nom: "Rénover", a: "Salle de bain neuve, électricité, isolation, mobilier.", b: "Un étage fermé cinq à huit semaines, et une autorisation de travaux.", chemin: B + "salle-de-bain-cle-en-main/" },
    { nom: "Repenser", a: "Réunir deux chambres en suite, créer un salon, déplacer l’accueil.", b: "Un architecte, un dossier complet et parfois une fermeture partielle plus longue.", chemin: "/metiers/maconnerie/ouverture-mur-porteur/" },
  ],
});

export const regles: Reperes = typo({
  titre: "Les règles propres aux hôtels",
  texte: "Un lieu où l’on dort est surveillé de plus près. Autant le savoir avant de dessiner.",
  sources: [
    { nom: "Service-Public Entreprendre, ouverture d’un ERP", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F34333" },
    { nom: "Travaux dans un ERP", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F31687" },
  ],
  liste: [
    { nom: "L’autorisation de travaux", valeur: "Quatre mois", texte: "Elle porte sur la sécurité incendie et l’accessibilité. Un seul dossier peut couvrir tous les étages, même si vous les faites sur deux ans." },
    { nom: "Les chambres adaptées", valeur: "Selon la taille", texte: "Une jusqu’à 20 chambres, deux de 21 à 50, puis une de plus par tranche de 50. Un hôtel de moins de dix chambres, sans chambre au rez-de-chaussée, en est dispensé." },
    { nom: "La sécurité incendie", valeur: "Pendant les travaux aussi", texte: "Portes coupe-feu, détection, escaliers libres. L’alarme doit fonctionner dans les étages ouverts chaque nuit du chantier." },
    { nom: "La façade et l’enseigne", valeur: "Mairie", texte: "Une nouvelle couleur, des fenêtres ou une enseigne demandent une déclaration. Elle se dépose en même temps que le reste.", chemin: X + "ravalement-facade/", lien: "Le ravalement" },
  ],
});

export const deroule: Deroule = typo({
  titre: "Un étage, du dernier client au premier",
  texte: "La même équipe répète les mêmes gestes. À partir du deuxième étage, elle va plus vite.",
  etapes: [
    { nom: "Fermer l’étage", duree: "Jour 1", texte: "Moquette protégée, porte étanche, monte-charge extérieur si la rue le permet. Les clients ne voient ni gravats ni seaux." },
    { nom: "Déposer", duree: "Première semaine", texte: "Uniquement entre dix heures et seize heures, quand les chambres voisines sont vides." },
    { nom: "Les réseaux et les murs", duree: "Deuxième et troisième semaines", texte: "Eau, électricité, isolation. Chaque chambre reçoit les mêmes cotes, ce qui permet de préparer à l’atelier.", chemin: EAU + "plomberie-renovation/", lien: "La plomberie" },
    { nom: "Les salles de bain", duree: "Quatrième et cinquième semaines", texte: "Carrelage, douche, appareils. C’est l’étape la plus longue, et celle que l’on ne presse pas." },
    { nom: "Le décor et la remise", duree: "Dernière semaine", texte: "Peinture, sol, mobilier, essais. On rend l’étage propre, avec une liste de contrôle signée chambre par chambre.", chemin: SOLS, lien: "Les sols" },
  ],
});

export const budget: Budget = typo({
  titre: "Un budget par chambre, que vous fixez",
  texte: "Vous savez ce qu’une chambre rapporte. Partons de là : combien pouvez-vous y mettre, et en combien de nuits revient la somme ?",
  postes: [
    { nom: "La série", note: "Vingt lavabos identiques s’achètent bien mieux qu’un seul. Le même modèle partout, la couleur change par étage." },
    { nom: "La salle de bain", note: "Garder les évacuations et refaire le reste. Les douches préfabriquées font gagner une semaine par étage.", chemin: B },
    { nom: "Le mobilier", note: "Têtes de lit et bureaux fabriqués en une fois, posés au fur et à mesure.", chemin: BOIS },
    { nom: "Les saisons", note: "Un étage chaque hiver. La recette de l’été paie le chantier suivant." },
    { nom: "L’énergie", note: "Éclairage LED et robinets économes se remboursent vite dans un hôtel plein.", chemin: ELEC + "eclairage-spots-led/" },
    { nom: "Le hall", note: "C’est la photo que tout le monde voit avant de réserver. Un petit budget bien placé y fait beaucoup." },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur la rénovation d’hôtel",
  liste: [
    { q: "Peut-on rénover un hôtel sans le fermer ?", r: "Oui, c’est même l’habitude. On ferme un étage ou deux, on regroupe les travaux bruyants au milieu de la journée et l’on garde une circulation séparée. Prévenez vos clients à la réservation : bien informés, ils se plaignent très peu." },
    { q: "Combien de temps pour rénover une chambre d’hôtel ?", r: "Une chambre seule prend trois à quatre semaines avec sa salle de bain. Huit chambres d’un même étage prennent six à huit semaines, car les équipes passent de l’une à l’autre. C’est pour cela que l’on travaille par étage." },
    { q: "Dans quel ordre rénover un hôtel ?", r: "La chambre témoin, puis les étages du haut vers le bas, pour que la poussière et les tuyaux descendent avec le chantier. Le hall et la salle du petit déjeuner viennent en dernier, hors saison." },
    { q: "Combien de chambres adaptées faut-il ?", r: "Dans un hôtel existant : une jusqu’à 20 chambres, deux jusqu’à 50, puis une par tranche de 50. Les petits hôtels de moins de dix chambres sans chambre au rez-de-chaussée sont dispensés. Une dérogation reste possible si l’immeuble ne s’y prête pas." },
    { q: "Comment choisir la décoration d’un hôtel ?", r: "Partez de votre quartier et de votre clientèle, pas d’une mode. Deux ou trois matières, reprises partout, suffisent à créer un souvenir. Si vous avez un décorateur, nous travaillons sur ses plans." },
    { q: "Faites-vous aussi les suites et les meublés de tourisme ?", r: "Oui. Réunir deux petites chambres en suite est l’un des travaux les plus demandés. Pour un meublé, les règles ne sont pas celles d’un hôtel.", chemin: R + "renovation-appartement-paris/", lien: "La rénovation d’appartement" },
    { q: "Quel budget pour rénover un hôtel ?", r: "On raisonne par chambre, puis on ajoute les couloirs et le hall. La salle de bain en est la plus grosse part. Donnez-nous votre budget par chambre : la chambre témoin montre exactement ce qu’il permet, avant de vous engager pour tout l’hôtel." },
  ],
});

export const suite: Contenu["suite"] = { titre: "Autour de l’hôtel", texte: "Les salles de bain, les métiers en série et les quartiers d’hôtels." };
export const cheminsVoisins = [
  B + "salle-de-bain-cle-en-main/", B + "douche-italienne/", L + "renovation-restaurant/", PLACO + "isolation-phonique/", PEINTURE + "peinture-interieure/", X + "ravalement-facade/", L, R,
  Z + "paris-1/", Z + "paris-8/", Z + "paris-9/", Z + "paris-18/",
];
