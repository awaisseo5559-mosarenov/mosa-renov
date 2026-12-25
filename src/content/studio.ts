import { typo } from "@/lib/typo";
import type { Bref, Budget, LienListe } from "@/components/Blocs";
import type { Question } from "@/components/Questions";

const R = "/renovation-interieure/";
const A = R + "renovation-appartement-paris/";
export const chemin = A + "renovation-studio-paris/";

export const meta = {
  titre: "Rénovation de studio à Paris : plans, avant après | Mosa Renov",
  description:
    "Rénovation de studio à Paris, de 9 à 35 m² : plan avant après, rangements sur mesure, règles pour louer. Donnez votre budget, nous construisons le devis autour.",
};

export const entree = typo({
  titre: "Rénovation de studio à Paris",
  texte: "Dormir, cuisiner, travailler, recevoir, le tout dans vingt mètres carrés. Nous refaisons votre studio à neuf en dessinant chaque meuble avec les murs.",
  alt: "Petit logement rénové : cuisine ouverte avec crédence à damier, table, banquette et rangements jusqu’au plafond",
});

export const bref: Bref = typo({
  texte:
    "La rénovation d’un studio à Paris prend deux à six semaines, jusqu’à trois mois si l’on change le plan. Un petit logement demande les mêmes équipements qu’un grand : une cuisine, une salle d’eau, un tableau électrique. Le budget se tient en gardant l’eau où elle est et en soignant les rangements.",
  reperes: [
    ["Budget", "Le vôtre. Nous adaptons les travaux, pas l’inverse"],
    ["Durée", "Deux à six semaines, jusqu’à trois mois si l’on change le plan"],
    ["Pour louer", "9 m² au moins sous 2,20 m de plafond, ou 20 m³"],
    ["Le gain", "Souvent une pièce à vivre plus grande sans un mètre carré de plus"],
  ],
});

export const plan = typo({
  titre: "Vingt mètres carrés, avant et après",
  texte: "Le même studio, les mêmes murs extérieurs, la même colonne d’eau. Passez d’une vue à l’autre pour voir ce que l’on gagne.",
  vues: [
    { id: "avant", bouton: "Avant", titre: "Trois boîtes et un lit", texte: "Une entrée qui ne sert à rien, une cuisine fermée sans fenêtre, une baignoire dont personne ne se sert. Il reste une chambre avec une table dedans." },
    { id: "jour", bouton: "Après, le jour", titre: "Une seule pièce, jusqu’à la fenêtre", texte: "La douche remplace la baignoire et la salle d’eau rétrécit. La cuisine s’aligne contre elle, sur les mêmes tuyaux. Le lit est dans le mur, derrière le canapé." },
    { id: "nuit", bouton: "Après, la nuit", titre: "Le lit descend, la table se range", texte: "Le lit se rabat par-dessus le canapé, un vrai lit de 160. La table glisse contre la cuisine. On passe encore partout, et l’on ne défait rien le matin." },
  ],
  note: "Plan d’exemple de 5 m sur 4, dessiné à l’échelle. Les surfaces affichées sont calculées sur ce dessin.",
});

export const astuces = typo({
  titre: "Où l’on trouve la place",
  texte: "Un studio se gagne au centimètre, et presque toujours aux mêmes endroits.",
  alt: "Studio blanc avec grande fenêtre d’atelier, bibliothèque basse et canapés",
  liste: [
    { nom: "Dans l’épaisseur des murs", texte: "Un meuble de 45 cm de profondeur avale un lit de 160. Le même mur reçoit le dressing, la bibliothèque et le bureau qui se referme.", chemin: "/metiers/menuiserie/placards-bibliotheques/", lien: "Placards et bibliothèques" },
    { nom: "Dans la salle d’eau", texte: "Une douche et un lavabo tiennent dans moins de trois mètres carrés. Une porte coulissante rend encore un mètre carré à l’entrée.", chemin: R + "renovation-salle-de-bain/renovation-salle-d-eau-wc/", lien: "Rénover une salle d’eau" },
    { nom: "Dans la cuisine", texte: "Deux mètres soixante-dix suffisent pour un évier, une plaque, un four, un lave-linge et un frigo sous plan. Le reste monte jusqu’au plafond.", chemin: R + "renovation-cuisine/pose-cuisine/", lien: "Poser la cuisine" },
    { nom: "En hauteur", texte: "Sous une mezzanine, il faut pouvoir tenir debout, et s’asseoir dans le lit au-dessus. Avec deux mètres en bas, un en haut et le plancher entre les deux, cela commence vers 3,20 m de plafond.", chemin: "/metiers/maconnerie/creation-mezzanine/", lien: "Créer une mezzanine" },
  ] as LienListe[],
});

export const budget: Budget = typo({
  titre: "Un studio refait dans votre budget",
  texte: "Dans vingt mètres carrés, chaque choix compte double. Voici où l’on peut économiser sans que cela se voie.",
  postes: [
    { nom: "Salle d’eau", note: "On la garde contre la colonne d’eau. Un receveur prêt à poser évite plusieurs jours de travail.", chemin: "/prix/renovation-salle-de-bain/" },
    { nom: "Kitchenette", note: "Des caissons standard, un beau plan de travail et des façades qui ont du caractère.", chemin: "/prix/renovation-cuisine/" },
    { nom: "Rangements", note: "Un seul grand meuble sur mesure, au bon endroit, remplace trois petits.", chemin: "/metiers/menuiserie/placards-bibliotheques/" },
    { nom: "Électricité", note: "On garde les circuits sains et l’on met le tableau aux normes.", chemin: "/metiers/electricite/mise-aux-normes-electrique/" },
    { nom: "Plomberie", note: "Moins on s’éloigne de la colonne, moins on paie.", chemin: "/metiers/plomberie-chauffage/plomberie-renovation/" },
    { nom: "Sol et peinture", note: "Un seul sol partout : moins de coupes, moins de chutes, et la pièce paraît plus grande.", chemin: "/metiers/peinture/peinture-interieure/" },
  ],
});

export const louer = typo({
  titre: "Vous le louez ? Ce qu’il faut vérifier",
  texte: "Un logement mis en location doit être décent. Pour un studio, ces points se règlent pendant les travaux, jamais après.",
  liste: [
    { nom: "La surface", valeur: "9 m²", texte: "Une pièce d’au moins 9 m² avec 2,20 m sous plafond, ou un volume habitable de 20 m³." },
    { nom: "Les WC", valeur: "Séparés", texte: "Séparés de la cuisine et du coin repas, par une vraie porte. Pour un logement d’une seule pièce, ils peuvent se trouver sur le palier, dans le même immeuble." },
    { nom: "L’eau chaude", valeur: "Deux points", texte: "Une douche ou une baignoire, et un évier, tous alimentés en eau chaude et froide." },
    { nom: "Le coin cuisine", valeur: "Équipable", texte: "La place et le branchement pour un appareil de cuisson, à côté de l’évier." },
    { nom: "La fenêtre", valeur: "Obligatoire", texte: "De la lumière du jour et un ouvrant sur l’extérieur. Un sous-sol ne se loue pas." },
    { nom: "Le classement énergie", valeur: "F ou mieux", texte: "La classe G est exclue des nouveaux baux depuis 2025. Ce sera le tour de la classe F en 2028." },
  ],
  source: [
    { nom: "Service-Public, logement décent", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2042?lang=fr" },
  ],
});

export const faq = typo({
  titre: "Vos questions sur la rénovation de studio",
  liste: [
    { q: "Combien coûte la rénovation d’un studio de 20 m² à Paris ?", r: "Cela dépend de trois choses : l’état de l’électricité et de la plomberie, la place de la salle d’eau et la part de meubles sur mesure. Dites-nous votre budget dès le premier appel. Nous vous montrons ce qu’il permet, ce qui peut attendre, et nous en discutons.", chemin: "/prix/renovation-appartement-paris/", lien: "Ce qui fait bouger le prix" },
    { q: "Combien de temps faut-il pour rénover un studio ?", r: "Deux à six semaines si l’on garde le plan, deux à trois mois si l’on déplace la cuisine ou la salle d’eau. Un petit logement ne permet pas de faire travailler trois métiers en même temps, c’est ce qui fixe le rythme." },
    { q: "Comment aménager un studio de 20 m² tout en longueur ?", r: "On met l’eau près de l’entrée, la cuisine le long d’un mur et l’on garde la fenêtre pour la pièce à vivre. Le lit se range dans un meuble ou sous une mezzanine. Une cloison vitrée peut isoler le coin nuit sans couper la lumière.", chemin: "/metiers/menuiserie/verriere-atelier/", lien: "La verrière d’atelier" },
    { q: "Faut-il prévenir la copropriété ?", r: "Pour refaire les peintures, les sols ou la cuisine à la même place, aucun vote n’est nécessaire, mais on prévient le syndic. Il faut l’accord de l’assemblée générale dès que l’on touche à un mur porteur ou à une colonne commune.", chemin: R + "immeuble-copropriete/", lien: "Travaux en copropriété" },
    { q: "Peut-on installer un WC broyeur dans un studio ?", r: "Seulement s’il n’y a pas d’autre solution, et avec l’accord de la copropriété. C’est interdit si le logement a déjà des WC. Nous cherchons d’abord à raccorder un WC classique à la colonne." },
    { q: "Refaire un studio pour le louer, est-ce rentable ?", r: "Cela dépend du loyer, du quartier et de l’encadrement des loyers à Paris, que nous ne pouvons pas chiffrer pour vous. Ce que les travaux changent à coup sûr : un logement qui peut être loué, un meilleur classement énergie et moins d’interventions entre deux locataires." },
    { q: "Peut-on réunir deux chambres de bonne pour faire un studio ?", r: "Oui, si la structure le permet. Dès que l’on prend une partie du couloir ou que l’on perce un mur porteur, il faut un vote en assemblée générale. C’est une belle façon de passer la barre des 9 m².", chemin: A + "renovation-chambre-de-bonne-paris/", lien: "Rénover une chambre de bonne" },
  ] as Question[],
});

export const cheminsVoisins = [
  A + "renovation-chambre-de-bonne-paris/", "/metiers/maconnerie/creation-mezzanine/", "/metiers/menuiserie/placards-bibliotheques/", R + "renovation-salle-de-bain/renovation-salle-d-eau-wc/", R + "renovation-cuisine/cuisine-ouverte/", A,
  "/zones-intervention/paris/paris-11/", "/zones-intervention/paris/paris-15/", "/zones-intervention/paris/paris-18/", "/zones-intervention/paris/paris-20/", "/conseils/amenager-petite-cuisine/", "/conseils/dpe-location-travaux/"
];
