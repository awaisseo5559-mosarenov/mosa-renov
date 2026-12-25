import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Illustre, Reperes } from "@/components/Service";
import { BOIS, C, ELEC, EAU, I, L, PLACO, R, SOLS, Z } from "@/content/liens";

export const chemin = L + "renovation-restaurant/";

export const meta: Contenu["meta"] = {
  titre: "Rénovation de restaurant à Paris : cuisine, normes | Mosa Renov",
  description:
    "Rénovation de restaurant à Paris et en Île-de-France : cuisine professionnelle, extraction, salle, autorisations. Suivez les circuits, donnez votre budget.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Restaurant",
  titre: "Rénovation de restaurant à Paris",
  texte: "Une salle où l’on reste, une cuisine où l’on ne se croise pas. Tout se joue dans les mètres entre le passe et la plonge.",
  ancre: "#circuits",
  lien: "Suivre les quatre circuits",
  photo: "restaurant-grande-salle",
  alt: "Grande salle de restaurant avec tables en bois, banquettes et lumière chaude",
});

export const bref: Bref = typo({
  texte:
    "La rénovation d’un restaurant prend six à douze semaines de chantier, après un dossier instruit en quatre mois. Avant tout, vérifiez trois choses : la sortie de l’air de cuisson, la puissance électrique et l’évacuation des eaux. Si la fumée n’a pas de conduit jusqu’au toit, le projet change de nature. On le découvre avant de signer le bail, pas après.",
  reperes: [
    ["Chantier", "Six à douze semaines, ou par nuits"],
    ["À vérifier d’abord", "Le conduit d’extraction"],
    ["À demander", "Autorisation de travaux, vitrine, terrasse"],
    ["Budget", "La cuisine pèse plus que la salle"],
  ],
});

export const circuits: Entete & { liste: { id: string; nom: string; titre: string; texte: string }[] } = typo({
  titre: "Quatre circuits dans un même local",
  texte: "Une cuisine qui marche, c’est un plan où chacun a son chemin. Suivez-les l’un après l’autre.",
  note: "Plan d’exemple pour un restaurant de 90 m² et une quarantaine de couverts. Le propre et le sale peuvent partager un local si l’heure ou l’organisation les sépare.",
  liste: [
    { id: "plat", nom: "Le plat", titre: "Toujours vers l’avant", texte: "Livraison, chambre froide, préparation, cuisson, passe. Un aliment ne revient jamais sur ses pas : c’est la marche en avant." },
    { id: "assiette", nom: "L’assiette sale", titre: "Par l’autre porte", texte: "Elle quitte la salle sans croiser les plats qui partent. La plonge est près de la salle, loin de la préparation." },
    { id: "dechet", nom: "Les déchets", titre: "Au plus court", texte: "De la plonge au local poubelles, sans traverser la cuisine. C’est le premier point regardé lors d’un contrôle." },
    { id: "client", nom: "Le client", titre: "Simple et sans marche", texte: "Entrée, table, sanitaires. Un passage de 1,20 m de large, une toilette adaptée, et jamais la vue sur la plonge." },
  ],
});

export const bloquants: Reperes = typo({
  titre: "Ce qui peut bloquer un restaurant",
  texte: "Cinq points à contrôler avant le bail. Chacun a une solution, mais pas toujours dans ce local.",
  sources: [
    { nom: "Novlaw, extraction des restaurants", url: "https://novlaw.fr/ressource/les-regles-applicables-aux-extractions-des-restaurants" },
    { nom: "Service-Public Entreprendre", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F31687" },
    { nom: "Déclaration sanitaire", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33822" },
  ],
  liste: [
    { nom: "L’extraction", valeur: "Le point numéro un", texte: "Le règlement sanitaire de Paris impose une évacuation de l’air avec filtration, qui ne gêne pas le voisinage. Un conduit posé dans la cour ou sur la façade demande l’accord de la copropriété.", chemin: I, lien: "Le vote en copropriété" },
    { nom: "L’électricité", valeur: "La puissance", texte: "Fours, plaques, froid et lave-vaisselle tournent ensemble. Le tableau et l’abonnement sont calculés pour cela dès le plan.", chemin: ELEC + "mise-aux-normes-electrique/", lien: "La mise aux normes" },
    { nom: "Les eaux grasses", valeur: "Le bac à graisses", texte: "Il retient les graisses avant l’égout. Il faut lui trouver une place accessible, car il se vide régulièrement.", chemin: EAU + "plomberie-renovation/", lien: "La plomberie" },
    { nom: "Le feu", valeur: "Des murs adaptés", texte: "La cuisine se sépare souvent de la salle par des parois et une porte résistantes au feu. Un bar ouvert sur les fourneaux est possible, avec des règles à lui." },
    { nom: "Le voisin du dessus", valeur: "Le bruit", texte: "Plafond isolé, machines posées sur des supports souples, moteur d’extraction loin des chambres. Une plainte peut fermer un lieu.", chemin: PLACO + "isolation-phonique/", lien: "L’isolation phonique" },
  ],
});

export const salle: Illustre = typo({
  titre: "La salle et la cuisine, matière par matière",
  texte: "Tout doit se laver, et rien ne doit y ressembler.",
  photo: "chef-cuisine-flamme",
  alt: "Chef devant une flamme dans une cuisine professionnelle en inox",
  liste: [
    { nom: "Le sol de cuisine", texte: "Un carreau antidérapant, une légère pente vers un siphon, des plinthes arrondies. On lave au jet en fin de service.", chemin: SOLS + "carrelage/", lien: "Le carrelage" },
    { nom: "Les murs de cuisine", texte: "Lisses, clairs, lavables : inox derrière les feux, panneaux ou carrelage ailleurs. Pas de joint creux, pas d’étagère en bois brut." },
    { nom: "Le sol de salle", texte: "Il voit passer des chaises cent fois par jour. Parquet épais, grès ou résine, et des patins que l’on remplace.", chemin: SOLS + "parquet/", lien: "Le parquet" },
    { nom: "Le bruit de la salle", texte: "Un restaurant plein où l’on doit crier perd ses habitués. On cache de l’absorbant au plafond, sous les banquettes et derrière les tableaux." },
    { nom: "Le bar", texte: "À 1,10 m, avec une partie à 80 cm pour les clients en fauteuil. L’eau, le froid et la tireuse se placent avant la menuiserie.", chemin: BOIS, lien: "La menuiserie" },
  ],
});

export const deroule: Deroule = typo({
  titre: "Du bail au premier service",
  texte: "Un restaurant s’ouvre avec des papiers autant qu’avec des casseroles. Nous avançons les deux en même temps.",
  etapes: [
    { nom: "Contrôler le local", duree: "Avant de signer", texte: "Conduit, puissance, évacuations, règlement de copropriété. Nous vous disons franchement si le lieu convient." },
    { nom: "Dessiner avec le cuisiniste", duree: "Trois à quatre semaines", texte: "Le plan des machines d’abord, les murs ensuite. Chaque appareil a sa cote, son eau et son courant." },
    { nom: "Déposer les dossiers", duree: "Jusqu’à quatre mois", texte: "Autorisation de travaux, vitrine, enseigne, terrasse. La licence et la déclaration sanitaire restent à votre nom." },
    { nom: "Le gros du chantier", duree: "Quatre à sept semaines", texte: "Réseaux, extraction, sols, murs. La cuisine se ferme avant la salle, car elle demande plus de métiers." },
    { nom: "Les finitions", duree: "Deux à quatre semaines", texte: "Banquettes, bar, lumière. Les machines sont mises en route une semaine avant l’ouverture, pour un service d’essai entre amis." },
  ],
});

export const budget: Budget = typo({
  titre: "Un restaurant qui ouvre dans son budget",
  texte: "Gardez de quoi tenir les premiers mois. Nous cherchons les économies là où vos clients ne les verront pas.",
  postes: [
    { nom: "Le local", note: "Reprendre un ancien restaurant, avec son conduit et son siphon, change tout le projet." },
    { nom: "Les machines", note: "L’occasion révisée avec garantie marche très bien pour les fours et le froid." },
    { nom: "La salle", note: "Poncer le parquet, recouvrir les banquettes, repeindre. Deux semaines pour un nouveau lieu.", chemin: SOLS + "parquet/poncage-parquet/" },
    { nom: "Le bar", note: "Garder la structure et refaire la façade et le plateau." },
    { nom: "La lumière", note: "Le meilleur rapport entre dépense et ambiance. Des ampoules chaudes, réglables table par table.", chemin: ELEC + "eclairage-spots-led/" },
    { nom: "La fermeture", note: "Grouper les travaux bruyants en dix jours et faire le reste entre deux services." },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur le restaurant",
  liste: [
    { q: "Quelles autorisations pour rénover un restaurant à Paris ?", r: "Une autorisation de travaux, puisque le lieu reçoit du public, avec quatre mois d’instruction. Une déclaration préalable si la vitrine change, une autorisation pour l’enseigne et une autre pour la terrasse. Un changement d’activité du local peut demander plus." },
    { q: "Peut-on ouvrir un restaurant sans conduit d’extraction ?", r: "Pas pour une vraie cuisson. Certains lieux se limitent au froid, au four à vapeur ou à des appareils avec filtration intégrée, selon ce que la mairie et le règlement de l’immeuble acceptent. Il faut le vérifier par écrit avant de s’engager." },
    { q: "Combien de temps dure la rénovation d’un restaurant ?", r: "Deux à trois semaines pour rafraîchir une salle. Six à douze semaines pour refaire la cuisine et la salle. Ajoutez le temps du dossier, pendant lequel on fabrique et l’on commande." },
    { q: "Qu’est-ce que la marche en avant ?", r: "C’est le principe qui veut que les aliments avancent du sale vers le propre, sans retour : réception, stockage, préparation, cuisson, service. Les déchets et la vaisselle sale suivent un autre chemin. Dans un petit local, on peut séparer dans le temps ce que l’on ne peut pas séparer dans l’espace." },
    { q: "Peut-on rénover un restaurant sans fermer ?", r: "La salle, oui, en travaillant la nuit ou par moitié. La cuisine, non, ou alors avec une cuisine provisoire. Beaucoup de restaurateurs calent le chantier sur la fermeture d’août." },
    { q: "Une cuisine ouverte sur la salle est-elle possible ?", r: "Oui, et les clients l’apprécient. Elle demande une extraction plus forte, un écran ou un dispositif contre le feu selon la taille des appareils, et une cuisine toujours rangée.", chemin: C + "cuisine-ouverte/", lien: "La cuisine ouverte, chez vous" },
    { q: "Quel budget pour rénover un restaurant ?", r: "La cuisine et l’extraction en prennent la plus grande part, puis l’électricité, puis la salle. Donnez-nous votre somme et votre carte : nous dessinons un lieu qui tient dans les deux, et nous discutons chaque ligne.", chemin: L, lien: "Les locaux professionnels" },
  ],
});

export const suite: Contenu["suite"] = { titre: "Autour du restaurant", texte: "Les autres activités, les métiers concernés et les quartiers de bouche." };
export const cheminsVoisins = [
  L + "renovation-boutique-local-commercial/", L + "renovation-hotel/", ELEC + "mise-aux-normes-electrique/", EAU + "plomberie-renovation/", SOLS + "carrelage/", PLACO + "isolation-phonique/", L, R,
  Z + "paris-5/", Z + "paris-10/", Z + "paris-11/", Z + "paris-14/",
];
