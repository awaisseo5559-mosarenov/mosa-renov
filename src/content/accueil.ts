import { typo } from "@/lib/typo";

export const meta = {
  titre: "Entreprise de rénovation à Paris et Île-de-France | Mosa Renov",
  description:
    "Rénovation d’appartement, de maison et de bureaux à Paris et en Île-de-France : salle de bain, cuisine, électricité, parquet, extension. Devis gratuit après visite.",
};

export const hero = typo({
  titre: "Entreprise de rénovation à Paris et en Île-de-France",
  texte:
    "Appartements, maisons, bureaux : un seul interlocuteur suit votre chantier et coordonne tous les corps de métier, du premier trait à la remise des\u00a0clés.",
});

export const presentation = typo({
  texte:
    "Mosa Renov est une entreprise générale de rénovation. Un appartement à refaire, une salle de bain fatiguée, une cloison à déplacer, une maison devenue trop petite : nous prenons le chantier en entier, de la dépose jusqu’aux finitions.",
  reperes: [
    ["Ce que nous faisons", "Rénovation tous corps d’état, intérieure et extérieure, et extension de maison"],
    ["Pour qui", "Particuliers, bailleurs, entreprises, commerces et syndics de copropriété"],
    ["Où", "Paris, du 1er au 20e, et les sept autres départements d’Île-de-France"],
    ["Le devis", "Gratuit, établi après une visite sur place et détaillé poste par poste"],
  ] as [string, string][],
});

export type Lieu = {
  id: string;
  chemin: string;
  titre: string;
  /** Nom court, pour la rangée de boutons. */
  court: string;
  texte: string;
  liens: string[];
  /** Cadre de la caméra dans la coupe : centre x, centre y, zoom. */
  vue: [number, number, number];
};

export const coupe = typo({
  titre: "Un immeuble, une maison, dix chantiers",
  texte: "Voici à peu près tout ce qu’on nous demande de rénover, du toit jusqu’au jardin. Cherchez votre pièce.",
  lieux: [
    {
      id: "toiture",
      chemin: "/renovation-exterieure/toiture/",
      titre: "La toiture en zinc",
      court: "Toiture",
      texte:
        "Un toit parisien fuit rarement à l’endroit où la tache apparaît. Nous cherchons d’abord d’où vient l’eau, puis nous reprenons le zinc, les solins et les chéneaux, ou la couverture entière si elle a fait son temps.",
      liens: [
        "/renovation-exterieure/toiture/couvreur-zingueur/",
        "/renovation-exterieure/toiture/renovation-toiture/",
        "/renovation-exterieure/toiture/etancheite-terrasse/",
      ],
      vue: [365, 130, 1.9],
    },
    {
      id: "studio",
      chemin: "/renovation-interieure/renovation-appartement-paris/renovation-studio-paris/",
      titre: "Le studio sous les toits",
      court: "Studio",
      texte:
        "Neuf mètres carrés, un lavabo dans un coin et les toilettes sur le palier. On arrive à y loger une vraie douche, une kitchenette et des rangements, à condition de dessiner au centimètre avant de casser.",
      liens: [
        "/renovation-interieure/renovation-appartement-paris/renovation-chambre-de-bonne-paris/",
        "/metiers/menuiserie/placards-bibliotheques/",
        "/metiers/maconnerie/creation-mezzanine/",
      ],
      vue: [235, 190, 2.5],
    },
    {
      id: "bain",
      chemin: "/renovation-interieure/renovation-salle-de-bain/",
      titre: "La salle de bain",
      court: "Salle de bain",
      texte:
        "Douche de plain-pied ou baignoire, la réponse dépend souvent de la pente d’évacuation. Nous vérifions le plancher et l’étanchéité avant de parler carrelage. C’est moins séduisant, mais c’est ce qui évite l’appel du voisin du dessous.",
      liens: [
        "/renovation-interieure/renovation-salle-de-bain/douche-italienne/",
        "/renovation-interieure/renovation-salle-de-bain/remplacement-baignoire-par-douche/",
        "/renovation-interieure/renovation-salle-de-bain/pose-wc-suspendu/",
      ],
      vue: [205, 292, 2.5],
    },
    {
      id: "cuisine",
      chemin: "/renovation-interieure/renovation-cuisine/",
      titre: "La cuisine",
      court: "Cuisine",
      texte:
        "Ouverte sur le séjour ou gardée à part, avec sa porte. Nous posons la cuisine que vous avez déjà choisie, et nous préparons tout ce qui se passe derrière les meubles : arrivées d’eau, prises, ventilation, crédence.",
      liens: [
        "/renovation-interieure/renovation-cuisine/pose-cuisine/",
        "/renovation-interieure/renovation-cuisine/cuisine-ouverte/",
        "/renovation-interieure/renovation-cuisine/carrelage-cuisine-credence/",
      ],
      vue: [210, 415, 2.4],
    },
    {
      id: "appartement",
      chemin: "/renovation-interieure/renovation-appartement-paris/",
      titre: "L’appartement entier",
      court: "Appartement",
      texte:
        "Parquet, moulures, cheminée : on garde ce qui fait le charme de l’endroit et on refait ce qui ne se voit pas, électricité et plomberie comprises. C’est le chantier le plus complet, et celui où un interlocuteur unique change tout.",
      liens: [
        "/renovation-interieure/renovation-appartement-paris/renovation-appartement-haussmannien/",
        "/renovation-interieure/renovation-appartement-paris/renovation-loft-paris/",
        "/renovation-interieure/renovation-appartement-paris/renovation-appartement-luxe-paris/",
      ],
      vue: [305, 555, 1.85],
    },
    {
      id: "bureaux",
      chemin: "/renovation-interieure/locaux-professionnels/renovation-bureaux-paris/",
      titre: "Les bureaux",
      court: "Bureaux",
      texte:
        "Cloisons, réseaux, acoustique, éclairage. Quand l’équipe doit continuer à travailler sur place, nous avançons zone par zone et nous gardons le bruit pour les heures creuses.",
      liens: [
        "/renovation-interieure/locaux-professionnels/",
        "/renovation-interieure/locaux-professionnels/renovation-hotel/",
        "/metiers/platrerie-placo/cloison-placo/",
      ],
      vue: [305, 683, 1.95],
    },
    {
      id: "boutique",
      chemin: "/renovation-interieure/locaux-professionnels/renovation-boutique-local-commercial/",
      titre: "La boutique",
      court: "Boutique",
      texte:
        "Un rideau baissé, c’est un loyer qui court sans recette en face. On commande donc les éléments longs à fabriquer avant d’ouvrir le chantier, et la dépose ne démarre que lorsque la suite est calée.",
      liens: [
        "/renovation-interieure/locaux-professionnels/renovation-restaurant/",
        "/metiers/electricite/eclairage-spots-led/",
        "/metiers/sols/carrelage/",
      ],
      vue: [245, 752, 2.1],
    },
    {
      id: "communs",
      chemin: "/renovation-interieure/immeuble-copropriete/",
      titre: "L’escalier et les parties communes",
      court: "Escalier",
      texte:
        "Hall, paliers, cage d’escalier. Le devis est rédigé pour être lu en assemblée générale par des gens qui ne sont pas du métier, et le passage reste libre pour les habitants pendant les travaux.",
      liens: [
        "/renovation-interieure/immeuble-copropriete/renovation-cage-escalier/",
        "/metiers/peinture/",
        "/metiers/electricite/mise-aux-normes-electrique/",
      ],
      vue: [555, 620, 1.35],
    },
    {
      id: "facade",
      chemin: "/renovation-exterieure/ravalement-facade/",
      titre: "La façade",
      court: "Façade",
      texte:
        "Pierre de taille, brique ou enduit, chaque support a son nettoyage, et un mauvais choix abîme la pierre pour de bon. À Paris, une façade doit être ravalée au moins une fois tous les dix ans.",
      liens: [
        "/renovation-exterieure/ravalement-facade/nettoyage-facade/",
        "/renovation-exterieure/ravalement-facade/enduit-facade/",
        "/renovation-exterieure/balcons-terrasses/",
      ],
      vue: [120, 520, 1.35],
    },
    {
      id: "maison",
      chemin: "/extension-maison/",
      titre: "La maison et son extension",
      court: "Maison",
      texte:
        "Une pièce de plus côté jardin, un étage en ossature bois, des combles enfin habitables. Nous commençons par regarder ce que le plan local d’urbanisme autorise chez vous, pour ne pas dessiner dans le vide.",
      liens: [
        "/extension-maison/extension-bois/",
        "/extension-maison/surelevation/",
        "/extension-maison/amenagement-combles/",
        "/renovation-interieure/renovation-maison/",
      ],
      vue: [945, 700, 1.75],
    },
  ] as Lieu[],
});

export const metiers = typo({
  titre: "Tous les métiers sur le même chantier",
  texte:
    "Le peintre attend le plaquiste, qui attend l’électricien. Quand chacun travaille pour son compte, c’est vous qui gérez la file. Ici, c’est nous.",
  liste: [
    {
      chemin: "/metiers/peinture/",
      image: "peinture-mur",
      alt: "Rouleau de peinture gris appliqué sur un mur blanc",
      texte: "Comptez deux jours d’enduit et de ponçage pour un jour de peinture. C’est la préparation qui se voit quand le soleil rase le mur.",
    },
    {
      chemin: "/metiers/electricite/",
      image: "tableau-electrique",
      alt: "Tableau électrique ouvert avec disjoncteurs et câblage bleu",
      texte: "Fils sous tissu, prises sans terre, tableau à fusibles : on en trouve encore. Nous refaisons l’installation selon la norme NF C 15-100.",
    },
    {
      chemin: "/metiers/plomberie-chauffage/",
      image: "robinetterie-cuivre",
      alt: "Robinetterie en cuivre au-dessus d’une vasque en pierre",
      texte: "Plomb, cuivre, PVC : trois époques se croisent parfois sur la même colonne. Le réseau est repris et testé avant de refermer les murs.",
    },
    {
      chemin: "/metiers/sols/parquet/",
      image: "parquet-point-de-hongrie",
      alt: "Parquet ancien en chêne posé à bâtons rompus",
      texte: "Un parquet noirci par un siècle de cire se sauve souvent. On ponce, on remplace les lames mortes, puis huile ou vitrificateur mat.",
    },
    {
      chemin: "/metiers/sols/carrelage/",
      image: "pose-carrelage-credence",
      alt: "Pose de carreaux de crédence au-dessus d’un plan de travail en bois",
      texte: "Le calepinage se décide avant la première colle. Il évite la coupe de deux centimètres pile en face de la porte.",
    },
    {
      chemin: "/metiers/platrerie-placo/",
      image: "plafond-placo-moulures",
      alt: "Ossature métallique d’un faux plafond sous des moulures anciennes",
      texte: "Des cloisons droites dans un immeuble qui ne l’est plus tout à fait. Doublages, faux plafonds et isolation phonique entre voisins.",
    },
    {
      chemin: "/metiers/maconnerie/",
      image: "ouverture-mur-porteur",
      alt: "Ouverture dans un mur ancien en brique pendant une rénovation",
      texte: "Pour ouvrir un mur porteur : étude de structure, accord de la copropriété, étais, poutre. Dans cet ordre et pas autrement.",
    },
    {
      chemin: "/metiers/menuiserie/",
      image: "menuisier-trace-bois",
      alt: "Menuisier traçant un repère au crayon sur une pièce de bois",
      texte: "Dressing, bibliothèque, verrière, fenêtres. Tout est fabriqué aux mesures du mur, y compris quand il penche.",
    },
    {
      chemin: "/metiers/renovation-energetique/",
      image: "toits-en-zinc-paris",
      alt: "Toits en zinc et lucarnes d’immeubles parisiens",
      texte: "Isolation, fenêtres, ventilation, chauffage. L’ordre compte autant que le matériel : une chaudière neuve ne rattrape pas une fenêtre qui siffle.",
    },
  ],
});

/** Planning type, en semaines. `fin` est exclue. */
export const planning = typo({
  titre: "Quatorze semaines, de\u00a0la\u00a0bâche au trousseau",
  texte:
    "Un rafraîchissement dure en général trois à six semaines, une rénovation complète trois à cinq mois. Ce planning est un exemple pour un appartement de 60 m² entièrement refait. Le vôtre accompagne le devis.",
  semaines: 14,
  taches: [
    { nom: "Protections et dépose", debut: 0, fin: 1.5 },
    { nom: "Maçonnerie et cloisons", debut: 1, fin: 4 },
    { nom: "Électricité et plomberie", debut: 2.5, fin: 6 },
    { nom: "Placo et isolation", debut: 5, fin: 8 },
    { nom: "Étanchéité et carrelage", debut: 7, fin: 9.5 },
    { nom: "Enduits et peinture", debut: 8, fin: 12 },
    { nom: "Parquet", debut: 10, fin: 12 },
    { nom: "Cuisine, sanitaires, placards", debut: 11, fin: 13.5 },
    { nom: "Nettoyage et réception", debut: 13, fin: 14 },
  ],
  notes: [
    { semaine: 1, titre: "On protège, puis on casse", texte: "L’ascenseur et l’escalier sont bâchés, un mot est affiché dans le hall, et la dépose commence. C’est la semaine la plus bruyante." },
    { semaine: 3, titre: "Les murs parlent", texte: "C’est là qu’on découvre ce qu’aucune visite ne montre. Si quelque chose change le prix, vous avez la photo et le chiffre avant qu’on continue." },
    { semaine: 5, titre: "Chaque prise à sa place", texte: "Vous faites le tour avec nous. L’emplacement des prises, des interrupteurs et des arrivées d’eau se trace au mur, en vrai, à hauteur de main." },
    { semaine: 8, titre: "Ça sèche", texte: "Les murs se referment, la salle de bain reçoit son étanchéité. On respecte les temps de séchage, même quand ça démange d’accélérer." },
    { semaine: 11, titre: "La lumière revient", texte: "Parquet, peinture, premiers meubles. En quelques jours, le chantier redevient un appartement." },
    { semaine: 14, titre: "On fait le tour ensemble", texte: "Chaque porte, chaque robinet. Ce qui ne va pas est écrit noir sur blanc dans le procès-verbal de réception, puis repris." },
  ],
});

export const prix = typo({
  titre: "Une rénovation dans votre budget",
  texte:
    "Vous avez un projet et une somme en tête. Donnez-nous les deux. Nous construisons le devis autour de votre budget, nous vous montrons où économiser, et le prix se discute avant le chantier, pas pendant.",
  niveaux: [
    { id: "rafraichir", nom: "Rafraîchir", detail: "Peinture, sols, petites reprises. On ne touche pas aux réseaux.", duree: "3 à 6 semaines" },
    { id: "tout-refaire", nom: "Tout refaire", detail: "Électricité, plomberie, cuisine, salle de bain, sols et murs.", duree: "3 à 5 mois" },
    { id: "restructurer", nom: "Restructurer", detail: "On déplace les pièces, on ouvre un porteur, matériaux haut de gamme.", duree: "5 à 8 mois" },
  ],
  postes: [
    { nom: "Salle de bain", note: "On garde l’eau où elle arrive", chemin: "/prix/renovation-salle-de-bain/" },
    { nom: "Cuisine", note: "Caissons standard, belles façades", chemin: "/prix/renovation-cuisine/" },
    { nom: "Électricité", note: "Les circuits sains restent", chemin: "/prix/renovation-electrique-maison/" },
    { nom: "Peinture", note: "Vous videz, nous peignons", chemin: "/metiers/peinture/peinture-interieure/" },
    { nom: "Parquet", note: "Poncer plutôt que remplacer", chemin: "/prix/poncage-parquet/" },
    { nom: "Le calendrier", note: "Maintenant, ou en deux fois", chemin: "/renovation-interieure/" },
  ],
});

export const paris = typo({
  titre: "Ce qui change quand on rénove à Paris",
  points: [
    { titre: "Le mur porteur se vote", texte: "Même au milieu de votre salon, un mur porteur appartient à la copropriété. Il faut une étude de structure et un vote en assemblée générale, à la majorité de l’article 25. Mieux vaut s’y prendre plusieurs mois avant.", chemin: "/metiers/maconnerie/ouverture-mur-porteur/", lien: "Ouvrir un mur porteur" },
    { titre: "L’amiante se cherche avant", texte: "Si le permis de construire de l’immeuble date d’avant juillet 1997, un repérage de l’amiante est obligatoire avant travaux. Avant 1949, on se méfie aussi des peintures au plomb.", chemin: "/metiers/maconnerie/demolition-curage/", lien: "Dépose et curage" },
    { titre: "La fenêtre se voit de la rue", texte: "La changer modifie la façade. Il faut une déclaration préalable en mairie, l’accord de la copropriété et, près d’un monument historique, l’avis de l’architecte des Bâtiments de France.", chemin: "/metiers/menuiserie/fenetres/", lien: "Fenêtres et double vitrage" },
    { titre: "Le dimanche, silence", texte: "Les travaux bruyants sont interdits à Paris le dimanche et les jours fériés. Beaucoup de règlements de copropriété ajoutent une pause à midi ou excluent le samedi. Nous suivons le plus strict des deux.", chemin: "/renovation-interieure/immeuble-copropriete/", lien: "Travaux en copropriété" },
    { titre: "Tout passe par l’escalier", texte: "Pas de place pour se garer, un ascenseur prévu pour trois personnes, un sixième étage. Les livraisons et l’évacuation des gravats se préparent dès la première visite, parce qu’elles pèsent sur le prix.", chemin: "/prix/renovation-appartement-paris/", lien: "Le prix au m² à Paris" },
  ],
});

export const zones = typo({
  titre: "Votre arrondissement, votre ville",
  texte: "Un immeuble du Marais et une tour des Olympiades ne se rénovent pas de la même façon. Voici ce qu’on rencontre dans chaque quartier.",
  notes: [
    "Autour du Louvre et des Halles, la moindre fenêtre passe devant les Bâtiments de France.",
    "Passages couverts et anciens ateliers du Sentier, avec de beaux volumes à reprendre en loft.",
    "Le haut Marais : poutres, planchers en pente et murs de pierre jamais d’équerre.",
    "Immeubles du XVIIe et escaliers étroits. Les livraisons se préparent longtemps à l’avance.",
    "Le Quartier latin et ses petites surfaces, souvent des studios à remettre en location.",
    "Parquets anciens et moulures à restaurer autour de Saint-Germain-des-Prés.",
    "Grands appartements haussmanniens et copropriétés attentives aux parties communes.",
    "Appartements de réception et bureaux, parfois sur le même palier.",
    "Nouvelle Athènes et haussmannien : cheminées en marbre et très hauts plafonds.",
    "Immeubles de rapport le long du canal, avec des cages d’escalier qui méritent mieux.",
    "Les ateliers du faubourg Saint-Antoine, leurs cours pavées et leurs verrières.",
    "Haussmannien côté Bastille, immeubles plus récents vers Bercy.",
    "Des tours des Olympiades aux petites maisons de la Butte-aux-Cailles.",
    "Ateliers d’artistes et immeubles des années 1930 autour d’Alésia.",
    "L’arrondissement le plus peuplé de Paris, avec beaucoup d’immeubles des années 1960 et 1970.",
    "Art déco et grands plateaux familiaux, de Passy à Auteuil.",
    "Plaine Monceau côté grand standing, Batignolles côté petites surfaces.",
    "Montmartre : des accès difficiles, des pentes, et les plus belles vues.",
    "Immeubles récents et maisons en bande de la Mouzaïa.",
    "Anciens ateliers et jardinets cachés autour de la Campagne à Paris.",
  ],
});

export const garanties = typo({
  titre: "Après les clés, dix\u00a0ans de responsabilité",
  texte:
    "Ces trois garanties sont prévues par la loi et s’imposent à toutes les entreprises du bâtiment. L’attestation décennale doit vous être remise avant l’ouverture du chantier. Demandez-la toujours, à nous comme aux autres.",
  liste: [
    { duree: 1, nom: "Parfait achèvement", texte: "Nous réparons tous les désordres signalés à la réception ou pendant l’année qui suit." },
    { duree: 2, nom: "Bon fonctionnement", texte: "Elle couvre les équipements que l’on peut démonter : robinetterie, volets, radiateurs." },
    { duree: 10, nom: "Décennale", texte: "Elle couvre ce qui menace la solidité du logement ou le rend inhabitable." },
  ],
});

export const faq = typo({
  titre: "On nous pose souvent ces questions",
  liste: [
    { q: "Combien coûte la rénovation complète d’un appartement à Paris ?", r: "L’état des réseaux, l’étage et le choix des matériaux font l’essentiel du prix. Nous préférons partir de votre budget : vous nous le donnez, nous proposons ce qui rentre dedans, et nous en discutons. Le devis est gratuit et détaillé ligne par ligne.", chemin: "/prix/", lien: "Ce qui fait le prix des travaux" },
    { q: "Combien de temps durent les travaux ?", r: "Trois à six semaines pour un rafraîchissement, trois à cinq mois pour une rénovation complète, cinq à huit mois si l’on restructure. Ajoutez le temps des autorisations lorsqu’un mur porteur ou une façade est concerné.", chemin: "/renovation-interieure/renovation-appartement-paris/", lien: "La rénovation d’appartement" },
    { q: "Faut-il l’accord de la copropriété ?", r: "Pour repeindre, changer un sol ou refaire une cuisine, non, sous réserve du règlement de copropriété. Dès que les travaux touchent un mur porteur, la façade ou une colonne commune, il faut un vote en assemblée générale.", chemin: "/renovation-interieure/immeuble-copropriete/", lien: "Travaux en copropriété" },
    { q: "Peut-on rester sur place pendant les travaux ?", r: "Pour une pièce à la fois, oui, avec un peu de patience. Pour une rénovation complète, mieux vaut partir : il y a plusieurs semaines sans eau ni électricité, et le chantier avance plus vite dans un logement vide." },
    { q: "Quel est le taux de TVA sur les travaux ?", r: "10 % pour la plupart des travaux d’amélioration et 5,5 % pour la rénovation énergétique, dans un logement achevé depuis plus de deux ans. Depuis mars 2025, une simple mention sur le devis ou la facture remplace l’ancienne attestation.", chemin: "/metiers/renovation-energetique/", lien: "La rénovation énergétique" },
    { q: "Faut-il un architecte ?", r: "La loi ne l’impose pas pour rénover l’intérieur d’un appartement. Pour une extension soumise à permis de construire, il devient obligatoire si la maison dépasse 150 m² après travaux.", chemin: "/extension-maison/permis-de-construire/", lien: "Permis de construire et déclaration préalable" },
    { q: "Est-ce que vous travaillez en banlieue ?", r: "Oui, dans toute l’Île-de-France : Hauts-de-Seine, Seine-Saint-Denis, Val-de-Marne, Yvelines, Essonne, Val-d’Oise et Seine-et-Marne. C’est là que se trouvent la plupart des extensions de maison.", chemin: "/zones-intervention/", lien: "Nos zones d’intervention" },
  ] as { q: string; r: string; chemin?: string; lien?: string }[],
});

export const devis = typo({
  titre: "Racontez-nous votre chantier",
  texte: "Touchez ce qui vous correspond, laissez vos coordonnées, et nous vous rappelons pour convenir d’une visite. Le devis est gratuit et ne vous engage à rien.",
});
