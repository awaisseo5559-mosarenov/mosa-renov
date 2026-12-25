import { typo } from "@/lib/typo";
import type { Accord, Bref, Budget } from "@/components/Blocs";
import type { Contenu, Entete, Illustre, Reperes } from "@/components/Service";
import { BOIS, ELEC, I, L, PEINTURE, PLACO, SOLS, X, Z } from "@/content/liens";

export const chemin = L + "renovation-boutique-local-commercial/";

export const meta: Contenu["meta"] = {
  titre: "Rénovation de local commercial et boutique à Paris | Mosa Renov",
  description:
    "Rénovation de local commercial et de boutique à Paris et en Île-de-France : vitrine, agencement, autorisation, accessibilité. Vérifiez votre date d’ouverture.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Boutique",
  titre: "Rénovation de local commercial et de boutique",
  texte: "Un passant décide en trois secondes s’il entre. Nous dessinons ces trois secondes, puis tout ce qui vient après la porte.",
  ancre: "#calendrier",
  lien: "Mon ouverture est-elle tenable ?",
  photo: "boutique-vetements-suspensions",
  alt: "Boutique de vêtements rénovée avec portants, suspensions et sol clair",
});

export const bref: Bref = typo({
  texte:
    "La rénovation d’un local commercial prend trois à cinq mois du premier plan à l’ouverture, pour une boutique de 100 à 500 m². Le chantier lui-même dure quatre à dix semaines. Comme une boutique reçoit du public, il faut une autorisation de travaux, et une déclaration en mairie si la vitrine change. On commande les meubles pendant que le dossier avance.",
  reperes: [
    ["Chantier", "Quatre à dix semaines selon la surface"],
    ["Du plan à l’ouverture", "Trois à cinq mois, parfois plus avec la vitrine"],
    ["À demander", "Autorisation de travaux, vitrine, enseigne"],
    ["Budget", "L’entrée d’abord, la réserve ensuite"],
  ],
});

export const calendrier: Entete = typo({
  titre: "Votre date d’ouverture est-elle tenable ?",
  texte: "Donnez la surface, ce que vous changez et le temps qui vous reste. Le planning se lit à l’envers, depuis le ruban coupé.",
  note: "L’autorisation de travaux s’instruit en quatre mois au plus ; beaucoup de dossiers complets reviennent avant. Nous comptons ici le délai entier, par prudence.",
  sources: [{ nom: "Service-Public Entreprendre", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F31687" }],
});

export const vendre: Illustre = typo({
  titre: "Un magasin qui donne envie d’aller au fond",
  texte: "L’agencement n’est pas une affaire de décor. Il règle le pas des clients.",
  photo: "boutique-table-centrale",
  alt: "Boutique avec grande table centrale, étagères murales et lumière naturelle",
  liste: [
    { nom: "Les premiers pas", texte: "On laisse un mètre cinquante vide après la porte. Le client ralentit, regarde, et seulement ensuite il voit vos produits." },
    { nom: "La lumière", texte: "Trois fois plus forte sur les produits que sur le sol. Un bon rendu des couleurs évite les retours : une veste bleue ne doit pas devenir noire dehors.", chemin: ELEC + "eclairage-spots-led/", lien: "L’éclairage" },
    { nom: "Le sol", texte: "Il doit tenir les passages et se laver vite. Un parquet massif huilé, un grès ou un béton ciré, selon votre histoire.", chemin: SOLS + "beton-cire-resine/", lien: "Béton ciré et résine" },
    { nom: "La caisse", texte: "Au fond ou sur le côté, jamais face à la porte. Avec vue sur l’entrée, une prise pour chaque appareil et une tablette basse pour les clients assis." },
    { nom: "Les meubles", texte: "Fabriqués à vos mesures pour les murs, achetés tout faits pour le centre. Le mélange fait économiser sans que cela se voie.", chemin: BOIS + "placards-bibliotheques/", lien: "La menuiserie sur mesure" },
  ],
});

export const autorisations: { titre: string; texte: string; lignes: Accord[]; sources: { nom: string; url: string }[] } = typo({
  titre: "Les autorisations, une par une",
  texte: "Ce sont elles qui fixent la date d’ouverture. On les dépose ensemble, le plus tôt possible.",
  lignes: [
    { travaux: "Repeindre, changer le sol à l’identique", accord: "Aucune", note: "Sauf ce que votre bail demande.", chemin: PEINTURE + "peinture-interieure/" },
    { travaux: "Modifier l’intérieur d’un lieu ouvert au public", accord: "Autorisation de travaux", note: "Quatre mois d’instruction. Le dossier montre la sécurité incendie et l’accès des personnes handicapées." },
    { travaux: "Changer la vitrine", accord: "Déclaration préalable", note: "Avec l’accord de la copropriété et du propriétaire. L’architecte des Bâtiments de France donne son avis dans les secteurs protégés, très nombreux à Paris.", chemin: X + "ravalement-facade/" },
    { travaux: "Poser une enseigne ou un store", accord: "Mairie", note: "Une demande à part. La taille et la lumière sont encadrées à Paris." },
    { travaux: "Changer l’activité du local", accord: "Selon le cas", note: "Passer d’un bureau à un commerce peut demander une déclaration ou un permis. Le règlement de copropriété peut aussi interdire certaines activités.", chemin: I },
  ],
  sources: [
    { nom: "Travaux dans un ERP", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F31687" },
    { nom: "Enseigne et devanture", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F32169" },
    { nom: "Accessibilité", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F32873" },
  ],
});

export const avant: Reperes = typo({
  titre: "Cinq choses à regarder avant de signer le bail",
  texte: "Nous pouvons visiter avec vous. Une heure sur place en dit plus qu’une annonce.",
  liste: [
    { nom: "La puissance électrique", valeur: "Le compteur", texte: "Un four, une climatisation ou une cabine de soin demandent plus que du courant domestique. Une augmentation prend des semaines.", chemin: ELEC + "tableau-electrique/", lien: "Le tableau électrique" },
    { nom: "La marche à l’entrée", valeur: "L’accessibilité", texte: "Une rampe amovible et une sonnette suffisent parfois. Sinon, une dérogation se demande avec un dossier." },
    { nom: "L’humidité", valeur: "Le sous-sol", texte: "Presque toutes les réserves parisiennes sont en cave. On ne stocke pas du papier ou du cuir sur un mur humide.", chemin: "/metiers/maconnerie/traitement-humidite/", lien: "Traiter l’humidité" },
    { nom: "Les murs et le plafond", valeur: "Ce qu’ils cachent", texte: "Derrière un faux plafond de 1980, il y a souvent un mètre de hauteur et parfois des moulures.", chemin: PLACO + "platre-moulures/", lien: "Plâtre et moulures" },
    { nom: "Le bail", valeur: "Qui paie quoi", texte: "La liste des travaux à la charge de chacun doit être jointe. Une franchise de loyer pendant le chantier se négocie à ce moment-là.", chemin: L, lien: "Locataire ou propriétaire ?" },
  ],
});

export const budget: Budget = typo({
  titre: "Ouvrir sans vider votre trésorerie",
  texte: "Vous aurez besoin d’argent pour le stock et les premiers mois. Nous en tenons compte dès le premier plan.",
  postes: [
    { nom: "La façade", note: "La peindre et changer l’enseigne coûte bien moins qu’une vitrine neuve, et se voit autant.", chemin: PEINTURE },
    { nom: "Le plafond", note: "Le laisser brut, peint d’une seule couleur. On gagne de la hauteur et une semaine.", chemin: PLACO + "faux-plafond/" },
    { nom: "L’éclairage", note: "Des rails avec des spots orientables. Ils suivent vos changements de collection." },
    { nom: "Le mobilier", note: "Un meuble fort au centre, du simple autour. On remplace petit à petit." },
    { nom: "La réserve", note: "Du propre et du solide, rien de plus. Les clients n’y vont jamais." },
    { nom: "Le bailleur", note: "Certains participent ou offrent des loyers contre des travaux durables. Notre devis détaillé aide à le demander." },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur la boutique",
  liste: [
    { q: "Quels travaux peut-on faire sans autorisation dans un local commercial ?", r: "La peinture, un revêtement de sol équivalent, du mobilier non fixé. Dès que l’on déplace une cloison, une sortie, un comptoir fixe ou l’électricité dans un lieu qui reçoit du public, il faut une autorisation de travaux." },
    { q: "Combien de temps dure la rénovation d’une boutique ?", r: "Quatre semaines pour 50 m² simples, jusqu’à dix semaines pour 300 m² avec vitrine et climatisation. Avant, comptez un mois de plans et le temps d’instruction. Nous avançons les commandes pendant ce délai." },
    { q: "Peut-on commencer les travaux avant l’autorisation ?", r: "Pas ceux qu’elle concerne. On peut en revanche vider, nettoyer, sonder, peindre la réserve et lancer les fabrications. Ouvrir sans autorisation expose à une fermeture, et l’assurance peut refuser de vous couvrir." },
    { q: "Ma boutique doit-elle être accessible ?", r: "Oui : l’entrée, un chemin jusqu’à la caisse, une partie du comptoir et une cabine si vous en avez. Si c’est impossible ou très disproportionné, une dérogation motivée peut être accordée." },
    { q: "Qui paie les travaux, le locataire ou le propriétaire ?", r: "Le locataire paie son aménagement. Les grosses réparations, murs porteurs et toiture, restent au propriétaire pour les baux conclus ou renouvelés depuis le 5 novembre 2014.", chemin: L, lien: "Le tableau complet" },
    { q: "Pouvez-vous refaire la boutique sans la fermer ?", r: "Souvent, oui. On travaille par moitié, derrière une palissade à vos couleurs, ou en plusieurs nuits. Pour un changement complet, deux semaines de fermeture bien préparées coûtent moins cher que deux mois de gêne." },
    { q: "Quel budget pour rénover un local commercial ?", r: "Il dépend surtout de la vitrine, de l’électricité et du mobilier. Dites-nous la somme que votre projet peut porter. Nous faisons une première version qui ouvre à la bonne date, et une liste de ce qui peut attendre." },
  ],
});

export const suite: Contenu["suite"] = { titre: "Autour de la boutique", texte: "Les autres locaux, les métiers de l’agencement et les rues commerçantes où nous travaillons." };
export const cheminsVoisins = [
  L + "renovation-restaurant/", L + "renovation-bureaux-paris/", ELEC + "eclairage-spots-led/", SOLS + "beton-cire-resine/", BOIS, PEINTURE, L, I + "renovation-cage-escalier/",
  Z + "paris-3/", Z + "paris-4/", Z + "paris-6/", Z + "paris-17/",
];
