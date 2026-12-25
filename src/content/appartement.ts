import { typo } from "@/lib/typo";

const A = "/renovation-interieure/renovation-appartement-paris/";

export const chemin = A;

export const meta = {
  titre: "Rénovation d’appartement à Paris : prix et délais | Mosa Renov",
  description:
    "Rénovation d’appartement à Paris et en Île-de-France, de la dépose aux finitions, en trois à cinq mois. Un seul interlocuteur, un devis à votre budget.",
};

export const entree = typo({
  titre: "Rénovation d’appartement à Paris",
  texte:
    "Murs, réseaux, cuisine, salle de bain, sols, peinture : nous refaisons l’appartement en entier, du studio au grand haussmannien. Vous avez un seul interlocuteur et un seul devis à lire.",
  alt: "Pièce d’un appartement ancien rénové : cheminée en marbre noir, parquet à chevrons bordé d’un filet et murs blancs",
});

export const bref = typo({
  texte:
    "À Paris, la rénovation complète d’un appartement dure trois à cinq mois, un rafraîchissement trois à six semaines. Le budget tient surtout à l’état des réseaux, à l’étage et à ce que l’on change dans le plan. Dites-nous le vôtre au premier appel : il nous sert à choisir les bons travaux, pas à remplir le devis.",
  reperes: [
    ["Budget", "Annoncé par vous, détaillé par nous, ligne par ligne"],
    ["Durée", "Trois à cinq mois, plus le temps des autorisations s’il en faut"],
    ["Accord", "Vote de la copropriété pour un mur porteur, une fenêtre ou une colonne commune"],
    ["Garantie", "Décennale sur ce qui touche à la solidité ou rend le logement inhabitable"],
  ] as [string, string][],
});

export type Etape = { court: string; titre: string; texte: string; liens: string[] };

export const maquette = typo({
  titre: "Le même appartement, en mieux",
  texte:
    "Un trois-pièces parisien de 70 m² comme on en voit beaucoup. C’est un exemple dessiné pour cette page. Faites défiler pour suivre les travaux, avec le code couleur de nos plans : jaune pour ce qui part, rouge pour ce qu’on construit.",
  etapes: [
    {
      court: "Avant",
      titre: "Dix mètres carrés de couloir",
      texte:
        "Le plan date d’une époque où l’on cachait la cuisine. Un long couloir dessert tout, la salle à manger est petite et sombre, et les WC occupent une pièce à eux seuls côté cour.",
      liens: [A + "renovation-appartement-ancien/"],
    },
    {
      court: "Dépose",
      titre: "En jaune, ce qui part",
      texte:
        "Les cloisons du couloir, la vieille cuisine et les sanitaires s’en vont. Avant le premier coup de masse, on coupe les réseaux, on protège la cheminée et on vérifie que la cloison ne porte rien. Dans l’ancien, certaines ont fini par soutenir le plancher.",
      liens: ["/metiers/maconnerie/demolition-curage/"],
    },
    {
      court: "Mur porteur",
      titre: "En bleu, ce qui tient l’immeuble",
      texte:
        "Le mur du milieu porte les planchers et appartient à la copropriété. On l’ouvre sur deux mètres vingt entre la cuisine et le séjour, sous une poutre calculée par un bureau d’études, une fois l’assemblée générale d’accord.",
      liens: ["/metiers/maconnerie/ouverture-mur-porteur/"],
    },
    {
      court: "Réseaux",
      titre: "L’eau décide, l’électricité suit",
      texte:
        "Les évacuations descendent en pente vers la colonne de l’immeuble. C’est pour cela que la cuisine et les WC restent contre elle, et que la nouvelle douche, plus loin, est posée sur un receveur surélevé. Les câbles, eux, vont où vous voulez.",
      liens: ["/metiers/plomberie-chauffage/plomberie-renovation/", "/metiers/electricite/renovation-electrique/"],
    },
    {
      court: "Cloisons",
      titre: "En rouge, ce qu’on construit",
      texte:
        "Quatre petits bouts de cloison suffisent. Ils ferment une vraie entrée, agrandissent la salle de bain et transforment le fond du couloir en salle d’eau pour la chambre sur rue. Les sols arrivent quand les murs sont secs.",
      liens: ["/metiers/platrerie-placo/cloison-placo/", "/metiers/sols/parquet/"],
    },
    {
      court: "Après",
      titre: "Trente-trois mètres carrés de la cour à la rue",
      texte:
        "Cuisine et séjour ne font plus qu’une pièce, éclairée des deux côtés. Il y a deux chambres, une salle de bain plus grande et une salle d’eau en plus. La surface n’a pas bougé, la cheminée non plus.",
      liens: ["/renovation-interieure/renovation-cuisine/cuisine-ouverte/", "/renovation-interieure/renovation-salle-de-bain/"],
    },
  ] as Etape[],
});

export const niveaux = typo({
  titre: "Trois niveaux de travaux, un budget : le vôtre",
  texte: "Beaucoup d’appartements n’ont pas besoin de tout. Comparez, puis dites-nous la somme que vous voulez y mettre.",
  lignes: [
    { nom: "Quand le choisir", v: ["L’appartement est sain, c’est le décor qui a vieilli", "Les réseaux ont fait leur temps, la cuisine ou la salle de bain aussi", "Le plan ne va pas : trop de couloir, des pièces sombres, une salle d’eau qui manque"] },
    { nom: "Murs et sols", v: ["Enduit, peinture, parquet poncé", "Murs repris, sols refaits ou restaurés", "Tout est repris après la dépose"] },
    { nom: "Électricité et plomberie", v: ["On garde, on remplace ce qui fuit", "Refaites à neuf", "Refaites à neuf et déplacées"] },
    { nom: "Cuisine et salle de bain", v: ["On garde", "Neuves, à la même place", "Neuves, là où le plan les demande"] },
    { nom: "Cloisons", v: ["On n’y touche pas", "Une ou deux modifications", "Plan redessiné, mur porteur ouvert si besoin"] },
    { nom: "Pour payer moins", v: ["Vider les pièces avant nous, limiter les couleurs", "Garder la cuisine et la salle de bain près des colonnes", "Déplacer des cloisons plutôt que des murs porteurs"] },
    { nom: "Vivre sur place", v: ["Possible, pièce par pièce", "Non", "Non"] },
  ],
  note:
    "On peut aussi mélanger : refaire la salle de bain à neuf et rafraîchir le reste, ou commencer par les réseaux et peindre l’an prochain. Nous chiffrons chaque option à part, et le prix se discute.",
});

export const garder = typo({
  titre: "Ce qu’on garde",
  texte:
    "Une moulure arrachée ne revient pas, ou alors en staff et au prix fort. Avant de chiffrer ce que l’on change, nous faisons la liste de ce qui mérite de rester.",
  liste: [
    { nom: "Le parquet", texte: "Point de Hongrie ou bâtons rompus, il a souvent assez d’épaisseur pour être poncé encore une fois. Les lames mortes se remplacent à l’unité.", chemin: "/metiers/sols/parquet/poncage-parquet/", lien: "Ponçage de parquet" },
    { nom: "Les moulures", texte: "On les nettoie, on rebouche les saignées et on recrée les morceaux manquants à partir d’une empreinte.", chemin: "/metiers/peinture/peinture-boiseries-moulures/", lien: "Boiseries et moulures" },
    { nom: "La cheminée", texte: "Même condamnée, elle tient la pièce. On la protège dès le premier jour, sous un coffrage en bois et non sous un simple film.", chemin: A + "renovation-appartement-haussmannien/", lien: "L’appartement haussmannien" },
    { nom: "Les portes", texte: "Pleines, hautes, avec leurs ferrures. Décapées et rééquilibrées, elles ferment mieux que bien des portes neuves.", chemin: "/metiers/menuiserie/", lien: "Menuiserie" },
  ],
  alt: "Porte ancienne à panneaux ouverte sur une pièce à rénover : cheminée d’origine, soubassement en bois et carreaux de ciment",
});

export const accords = typo({
  titre: "Faut-il un accord pour vos travaux ?",
  texte:
    "Chez vous, vous êtes libre de vos travaux tant qu’ils ne touchent ni aux parties communes, ni à l’aspect de l’immeuble, ni à la tranquillité des voisins. Voici ce que cela donne en pratique.",
  lignes: [
    { travaux: "Peindre, refaire l’électricité ou la cuisine à la même place", accord: "Aucun", note: "Prévenez tout de même le syndic et les voisins. Le règlement de copropriété peut fixer des horaires." },
    { travaux: "Changer le sol", accord: "Aucun, sous condition", note: "Le nouveau sol doit isoler du bruit au moins aussi bien que l’ancien. Passer de la moquette au parquet demande une sous-couche acoustique." },
    { travaux: "Abattre une cloison", accord: "Aucun", note: "À condition qu’elle ne porte rien. On le vérifie par un sondage, jamais à l’oreille." },
    { travaux: "Ouvrir un mur porteur", accord: "Assemblée générale", note: "Vote à la majorité de l’article 25, avec l’étude de structure jointe à la demande.", chemin: "/metiers/maconnerie/ouverture-mur-porteur/" },
    { travaux: "Déplacer une cuisine ou une salle de bain", accord: "Assemblée générale, souvent", note: "Le vote devient nécessaire dès qu’on intervient sur une colonne commune.", chemin: "/metiers/plomberie-chauffage/plomberie-renovation/" },
    { travaux: "Installer un WC broyeur", accord: "Assemblée générale", note: "Interdit si le logement a déjà des WC, ou si des WC classiques sont possibles." },
    { travaux: "Changer les fenêtres ou les volets", accord: "Assemblée générale et mairie", note: "La mairie n’intervient pas pour un remplacement à l’identique.", chemin: "/metiers/menuiserie/fenetres/" },
    { travaux: "Poser une climatisation", accord: "Assemblée générale", note: "Dès qu’un élément est visible en façade ou fixé sur une partie commune." },
  ] as { travaux: string; accord: string; note: string; chemin?: string }[],
  amiante:
    "Et dans tous les cas, si le permis de construire de l’immeuble date d’avant juillet 1997, un repérage de l’amiante est à faire avant de percer ou de casser.",
  sources: [
    { nom: "Service-Public, travaux en copropriété", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31513" },
    { nom: "Ville de Paris, WC broyeur", url: "https://www.paris.fr/pages/installer-un-wc-broyeur-dans-votre-logement-27225" },
  ],
});

/** Plans miniatures, tous à la même échelle. Murs intérieurs en mètres : [x0, y0, x1, y1]. */
export const types = typo({
  titre: "Quel appartement avez-vous ?",
  texte: "Ces six plans sont dessinés à la même échelle. On ne rénove pas neuf mètres carrés comme on en rénove cent soixante.",
  liste: [
    { nom: "Rénover une chambre de bonne", chemin: A + "renovation-chambre-de-bonne-paris/", surface: "9 à 12 m²", l: 3.4, h: 3.2, murs: [[2.1, 1.9, 3.4, 1.9], [2.1, 1.9, 2.1, 2.4]], texte: "Chaque centimètre a deux usages. Pour la louer, il faut au moins 9 m² sous 2,20 m de plafond, ou un volume de 20 m³." },
    { nom: "Rénover un studio", chemin: A + "renovation-studio-paris/", surface: "18 à 30 m²", l: 5, h: 4.6, murs: [[0, 1.8, 1.3, 1.8], [2, 1.8, 2.2, 1.8], [2.2, 0, 2.2, 1.8]], texte: "Une cuisine qui disparaît, un lit qui se range, une douche au lieu de la baignoire. Le chantier dure quelques semaines." },
    { nom: "Rénover un appartement ancien", chemin: A + "renovation-appartement-ancien/", surface: "40 à 80 m²", l: 9, h: 7, murs: [[0, 3.2, 2, 3.2], [2.9, 3.2, 6, 3.2], [6.9, 3.2, 9, 3.2], [4.4, 3.2, 4.4, 7], [2.6, 0, 2.6, 2.2], [5.6, 0, 5.6, 3.2]], texte: "Planchers en pente, murs qui ne sont plus d’aplomb, réseaux de trois époques. On ouvre, on regarde, puis on chiffre." },
    { nom: "Rénover un loft", chemin: A + "renovation-loft-paris/", surface: "80 à 150 m²", l: 13, h: 8.4, murs: [[9.4, 0, 9.4, 3], [9.4, 3.9, 9.4, 8.4], [9.4, 4.6, 13, 4.6]], texte: "Le volume fait tout. Reste à le chauffer, à l’isoler et à y glisser des chambres sans perdre la lumière." },
    { nom: "Rénover un haussmannien", chemin: A + "renovation-appartement-haussmannien/", surface: "90 à 150 m²", l: 14, h: 9, murs: [[0, 5, 1.6, 5], [2.6, 5, 6, 5], [7, 5, 10.6, 5], [11.6, 5, 14, 5], [4.6, 5, 4.6, 9], [9.2, 5, 9.2, 9], [0, 3.7, 3, 3.7], [3.9, 3.7, 8, 3.7], [8.9, 3.7, 14, 3.7], [3.4, 0, 3.4, 3.7], [6.4, 0, 6.4, 3.7], [10, 0, 10, 3.7]], texte: "Parquet, moulures, cheminées, et un grand couloir vers la cour. On modernise sans effacer." },
    { nom: "Rénover un appartement de luxe", chemin: A + "renovation-appartement-luxe-paris/", surface: "130 m² et plus", l: 16, h: 10.4, murs: [[0, 5.6, 2.4, 5.6], [3.8, 5.6, 8.4, 5.6], [9.8, 5.6, 16, 5.6], [10.6, 5.6, 10.6, 10.4], [3.2, 0, 3.2, 4.2], [7.4, 0, 7.4, 5.6], [11.6, 0, 11.6, 4.4], [11.6, 4.4, 14.6, 4.4], [13.6, 0, 13.6, 4.4]], texte: "Marbre, menuiserie sur mesure, domotique discrète. Le temps passé sur les détails dépasse celui du gros œuvre." },
  ] as { nom: string; chemin: string; surface: string; l: number; h: number; murs: [number, number, number, number][]; texte: string }[],
});

export const faq = typo({
  titre: "Vos questions sur la rénovation d’appartement",
  liste: [
    { q: "Combien coûte la rénovation d’un appartement de 50 m² à Paris ?", r: "Deux appartements de 50 m² n’ont jamais le même prix. Tout dépend de l’électricité, de la plomberie, de l’étage et des matériaux. Donnez-nous votre budget : nous disons franchement ce qu’il permet, nous proposons des solutions plus simples si besoin, et le devis se discute avant de signer.", chemin: "/prix/renovation-appartement-paris/", lien: "Ce qui fait bouger le prix" },
    { q: "Combien de temps dure la rénovation d’un appartement ?", r: "Trois à six semaines pour un rafraîchissement, trois à cinq mois pour une rénovation complète, cinq à huit mois pour une restructuration. Si la copropriété doit voter, ajoutez le délai jusqu’à la prochaine assemblée générale, qui ne se réunit souvent qu’une fois par an.", chemin: "/renovation-interieure/immeuble-copropriete/", lien: "Travaux en copropriété" },
    { q: "Peut-on déplacer la cuisine ou la salle de bain ?", r: "Souvent, oui, mais pas n’importe où. Une évacuation a besoin d’un à trois centimètres de pente par mètre jusqu’à la colonne de l’immeuble. À cinq mètres, cela représente déjà cinq à quinze centimètres à cacher sous un sol ou derrière un meuble. Les WC, eux, restent près de la colonne.", chemin: "/renovation-interieure/renovation-cuisine/cuisine-ouverte/", lien: "Ouvrir sa cuisine" },
    { q: "Par quoi commencer quand on rénove un appartement ?", r: "Par ce qui ne se verra plus : la structure, puis l’eau et l’électricité, puis l’isolation et les cloisons. Viennent ensuite la salle de bain, les enduits, les sols, la peinture et enfin la cuisine et les placards. Refaire un parquet avant les murs oblige presque toujours à le refaire deux fois.", chemin: "/#deroulement", lien: "Un planning semaine par semaine" },
    { q: "Un appartement classé F ou G peut-il encore être loué ?", r: "Un logement classé G ne peut plus faire l’objet d’un nouveau bail depuis le 1er janvier 2025. La règle s’étendra à la classe F en 2028 et à la classe E en 2034. Isoler les murs sur rue, changer les fenêtres et revoir le chauffage et la ventilation sont les premiers leviers en appartement.", chemin: "/metiers/renovation-energetique/", lien: "La rénovation énergétique" },
    { q: "Quel taux de TVA pour rénover un appartement ?", r: "10 % pour la plupart des travaux et 5,5 % pour la rénovation énergétique, si le logement est achevé depuis plus de deux ans. Les fours, plaques et autres appareils électroménagers restent à 20 %, même encastrés." },
    { q: "Qu’est-ce qui fait monter le prix en cours de chantier ?", r: "Trois choses, presque toujours : une plomberie plus abîmée que prévu derrière un mur, un plancher à reprendre, et un changement d’avis après la pose. Les deux premières se limitent avec des sondages avant devis. Pour la troisième, on décide de tout sur plan, prises comprises." },
  ] as { q: string; r: string; chemin?: string; lien?: string }[],
});

export const quartiers = typo({
  titre: "Rénover dans votre arrondissement",
  texte: "L’âge des immeubles, les accès et les règles de façade changent d’un quartier à l’autre.",
});
