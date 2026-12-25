import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Illustre, Reperes, Tableau } from "@/components/Service";
import { B, EAU, P, PEINTURE, R, SOLS, Z } from "@/content/liens";

export const chemin = B + "remplacement-baignoire-par-douche/";

export const meta: Contenu["meta"] = {
  titre: "Remplacement de baignoire par douche à Paris | Mosa Renov",
  description:
    "Remplacement de baignoire par une douche à Paris et en Île-de-France : receveur, douche à l’italienne ou senior, durée, aides. Dessinez la vôtre. Devis gratuit.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Baignoire en douche",
  titre: "Remplacement de baignoire par une douche",
  texte: "Plus de bord à enjamber, plus de rideau qui colle. Nous déposons la baignoire et posons une vraie douche à la même place, sans refaire toute la pièce.",
  ancre: "#place",
  lien: "Voir ce qui tient à la place",
  photo: "douche-vitree-double-vasque",
  alt: "Douche vitrée installée à côté d’un meuble vasque dans une salle de bain blanche et lumineuse",
});

export const bref: Bref = typo({
  texte:
    "Le remplacement d’une baignoire par une douche prend deux à cinq jours avec un receveur, une à deux semaines avec une douche à l’italienne. On garde l’évacuation de la baignoire, on refait les murs qu’elle cachait et l’on reprend le robinet à la bonne hauteur. Aucune autorisation n’est nécessaire si l’on ne touche pas à la colonne commune.",
  reperes: [
    ["Durée", "Deux à cinq jours avec un receveur prêt à poser"],
    ["La place", "Une baignoire de 170 laisse une douche de 170 × 75"],
    ["Les aides", "MaPrimeAdapt’, selon l’âge et les revenus"],
    ["Budget", "Trois solutions, de la plus simple à la plus belle"],
  ],
});

export const place: Entete = typo({
  titre: "Que mettre à la place de la baignoire ?",
  texte: "Choisissez la longueur de votre baignoire, puis ce que vous aimeriez gagner. Le plan est à l’échelle.",
  note: "Largeur de l’emplacement : 75 cm, celle d’une baignoire droite courante. Les cotes exactes se prennent après la dépose, car les murs derrière une baignoire réservent parfois quelques centimètres.",
});

export const solutions: Tableau = typo({
  titre: "Trois façons de remplacer une baignoire",
  texte: "La bonne dépend de votre sol, de votre calendrier et de vos genoux.",
  colonnes: ["Solution", "Pour qui", "Ce qu’il faut savoir"],
  lignes: [
    { nom: "Le receveur extra-plat", a: "Ceux qui veulent une belle douche vite posée, en appartement ou sur plancher bois", b: "Trois à quatre centimètres de rebord, parfois à fleur. Une seule pièce, donc peu de joints." },
    { nom: "La douche à l’italienne", a: "Ceux qui refont aussi le sol de la salle de bain", b: "De plain-pied et sans rebord. Il faut de la hauteur sous le carrelage pour la pente.", chemin: B + "douche-italienne/" },
    { nom: "La cabine complète", a: "Un logement à louer, une chambre d’amis, un budget serré", b: "Parois et fond compris, posée en un ou deux jours, sans toucher au carrelage. Moins élégante, très pratique." },
  ],
});

export const confort: Illustre = typo({
  titre: "Une douche pensée pour durer avec vous",
  texte: "Beaucoup de demandes viennent après une chute, ou juste avant. Une douche senior peut être belle : tout se joue dans ce que l’on prévoit derrière le carrelage.",
  photo: "baignoire-ilot-blanche",
  alt: "Baignoire blanche dans une salle de bain claire, avant son remplacement par une douche",
  liste: [
    { nom: "Le sol", texte: "Plain-pied ou presque, et antidérapant pieds nus. Un petit carreau accroche mieux qu’un grand, grâce à ses joints.", chemin: SOLS + "carrelage/carrelage-salle-de-bain/", lien: "Le carrelage de salle de bain" },
    { nom: "Les renforts", texte: "Nous plaçons des panneaux de bois dans la cloison aux bons endroits. La barre d’appui se posera le jour où elle sera utile, sans rien casser." },
    { nom: "Le siège", texte: "Rabattable, fixé dans un mur solide, à 45 ou 50 cm du sol. La robinetterie doit s’atteindre assis." },
    { nom: "L’eau", texte: "Un mitigeur thermostatique garde la température même si quelqu’un ouvre un robinet dans la cuisine.", chemin: EAU + "plomberie-renovation/", lien: "La plomberie" },
    { nom: "La porte", texte: "Un passage de 80 cm au moins, et une porte de salle de bain qui s’ouvre vers l’extérieur, pour que l’on puisse venir vous aider." },
  ],
});

export const deroule: Deroule = typo({
  titre: "Comment se passe la transformation",
  texte: "Une petite équipe, une pièce fermée, et de l’eau dans la cuisine pendant tout le chantier.",
  etapes: [
    { nom: "Déposer la baignoire", duree: "Jour 1", texte: "On coupe l’eau, on protège le couloir et l’on sort la baignoire. La fonte part en morceaux, l’acier en une pièce. On regarde enfin ce qu’il y avait dessous." },
    { nom: "Reprendre l’eau", duree: "Jour 1 ou 2", texte: "L’évacuation est refaite avec la bonne pente. L’arrivée monte à un mètre dix environ, au centre de la douche." },
    { nom: "Fermer et étancher", duree: "Jour 2", texte: "Plaques pour pièces humides, bandes dans les angles, résine. C’est la couche que personne ne verra, et la seule qui compte.", chemin: B + "#etancheite", lien: "L’étanchéité en détail" },
    { nom: "Poser le receveur et les murs", duree: "Jour 3", texte: "Le receveur est calé de niveau, puis on pose le carrelage ou de grands panneaux muraux, sans joints à nettoyer." },
    { nom: "Paroi, joints, essais", duree: "Jour 4 ou 5", texte: "Vitre, robinetterie, silicone. On attend vingt-quatre heures, et vous prenez votre première douche." },
  ],
});

export const droits: Reperes = typo({
  titre: "Aides, location, copropriété",
  texte: "Ce que l’on peut demander, et à qui.",
  sources: [
    { nom: "Mon Parcours Handicap, locataires", url: "https://www.monparcourshandicap.gouv.fr/logement/quelles-sont-les-demarches-realiser-aupres-de-votre-proprietaire-pour" },
    { nom: "Service-Public, travaux du locataire", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1874" },
  ],
  liste: [
    { nom: "Vous avez 70 ans ou plus", valeur: "MaPrimeAdapt’", texte: "Elle paie 50 ou 70 % des travaux pour les ménages modestes, dans la limite de 22 000 € hors taxes. Elle s’ouvre plus tôt en cas de perte d’autonomie ou de handicap. La demande se fait avant de signer le devis." },
    { nom: "Vous êtes locataire", valeur: "Accord écrit", texte: "Remplacer une baignoire transforme le logement, il faut donc l’accord du propriétaire. Si les travaux répondent à un handicap ou à une perte d’autonomie, son silence pendant deux mois vaut acceptation." },
    { nom: "Vous êtes en copropriété", valeur: "Rien à voter", texte: "Tant que l’on garde l’évacuation privée et que l’on ne creuse pas la dalle. On veille seulement à ne pas rendre le sol plus bruyant pour le voisin.", chemin: R + "immeuble-copropriete/", lien: "Les règles de copropriété" },
    { nom: "Votre logement a plus de deux ans", valeur: "TVA à 10 %", texte: "Elle s’applique à la fourniture et à la pose quand c’est l’entreprise qui fournit. Les achats que vous faites vous-même restent à 20 %." },
  ],
});

export const budget: Budget = typo({
  titre: "Changer de baignoire selon votre budget",
  texte: "La même douche peut coûter du simple au triple. Voici ce qui fait la différence, et comment la réduire.",
  postes: [
    { nom: "Les murs", note: "De grands panneaux collés sur l’ancien carrelage évitent de le casser et de tout refaire.", chemin: P + "remplacement-baignoire-par-douche/" },
    { nom: "Le receveur", note: "Une taille standard s’achète en stock. La coupe sur mesure se réserve aux murs tordus." },
    { nom: "La paroi", note: "Une vitre fixe suffit dès que la douche dépasse 120 cm de long. Pas de porte, pas de charnières." },
    { nom: "Le reste de la pièce", note: "Si le sol est sain, on raccorde proprement la bande visible au lieu de tout recarreler.", chemin: SOLS + "carrelage/" },
    { nom: "La peinture", note: "Une peinture pour pièce humide redonne un air neuf aux murs que l’eau n’atteint pas.", chemin: PEINTURE + "peinture-interieure/" },
    { nom: "Les aides", note: "Nous préparons un devis conforme pour votre dossier. Ne signez rien avant l’accord.", },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur baignoire et douche",
  liste: [
    { q: "Peut-on remplacer une baignoire par une douche en un jour ?", r: "Une cabine complète ou un kit se posent en un ou deux jours, si la plomberie tombe au bon endroit. Pour une douche carrelée ou avec panneaux, comptez plutôt trois à cinq jours. Les joints ont besoin de sécher." },
    { q: "Quelle aide de l’État pour remplacer une baignoire ?", r: "MaPrimeAdapt’ finance l’adaptation du logement des personnes de 70 ans et plus, ou plus jeunes en cas de perte d’autonomie ou de handicap, avec des conditions de revenus. Certaines caisses de retraite et le département peuvent compléter. Tout se demande avant les travaux." },
    { q: "Peut-on faire une douche à l’italienne à la place d’une baignoire ?", r: "Oui, si le sol a assez d’épaisseur pour la bonde et la pente. En appartement, on gagne souvent les centimètres qui manquent en restant tout près de l’ancienne évacuation.", chemin: B + "douche-italienne/", lien: "Tester votre sol" },
    { q: "Que mettre sur les murs derrière l’ancienne baignoire ?", r: "Le carrelage s’arrête presque toujours au bord de la baignoire. On complète avec un carreau différent, assumé, ou l’on couvre tout d’un grand panneau étanche. Chercher le même carreau vingt ans après réussit rarement." },
    { q: "Un locataire peut-il remplacer la baignoire ?", r: "Oui, avec l’accord écrit du propriétaire. En cas de handicap ou de perte d’autonomie, une demande par lettre recommandée suffit : sans réponse sous deux mois, l’accord est acquis, et l’on ne pourra pas vous demander de remettre la baignoire en partant." },
    { q: "Faut-il garder une baignoire pour vendre ?", r: "Dans un grand appartement familial avec deux salles de bain, en garder une plaît aux parents de jeunes enfants. Dans un deux-pièces, une belle douche est presque toujours préférée." },
    { q: "Combien coûte le remplacement d’une baignoire par une douche ?", r: "Le receveur, la paroi et les murs font l’essentiel. Dites-nous votre budget et envoyez une photo de la baignoire : nous vous proposons la solution qui rentre dedans, et nous en discutons.", chemin: P + "remplacement-baignoire-par-douche/", lien: "Ce qui fait bouger le prix" },
  ],
});

export const suite: Contenu["suite"] = { titre: "Autour de la douche", texte: "Le reste de la salle de bain, les métiers concernés et les quartiers où nous intervenons." };
export const cheminsVoisins = [
  B + "douche-italienne/", B + "salle-de-bain-cle-en-main/", B + "pose-wc-suspendu/", SOLS + "carrelage/carrelage-salle-de-bain/", EAU + "plomberie-renovation/", B, P + "remplacement-baignoire-par-douche/", R + "renovation-maison/",
  Z + "paris-12/", Z + "paris-13/", Z + "paris-15/", Z + "paris-16/",
];
