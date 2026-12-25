import { typo } from "@/lib/typo";
import type { Bref, Budget, LienListe } from "@/components/Blocs";
import type { Question } from "@/components/Questions";

const A = "/renovation-interieure/renovation-appartement-paris/";
export const chemin = A + "renovation-appartement-haussmannien/";

export const meta = {
  titre: "Rénovation d’appartement haussmannien à Paris | Mosa Renov",
  description:
    "Rénovation d’appartement haussmannien à Paris : moulures, parquet, cheminée, électricité. Ce qu’on restaure, ce qu’on modernise, et comment tenir votre budget.",
};

export const entree = typo({
  titre: "Rénovation d’appartement haussmannien à\u00a0Paris",
  texte: "Des moulures à sauver, un parquet qui grince, une cuisine au bout du couloir. Nous modernisons votre appartement sans lui enlever ce qui vous l’a fait choisir.",
  alt: "Pièce haussmannienne avec boiseries claires, bibliothèque encastrée, cheminée en marbre, lustre et parquet ancien",
});

export const bref: Bref = typo({
  texte:
    "La rénovation d’un appartement haussmannien à Paris demande quatre à six mois pour 80 m² entièrement refaits. Ce qui prend du temps, ce n’est pas le luxe. Ce sont les mètres de moulures, les grandes hauteurs et tout ce que l’on répare au lieu de le jeter. Réparer est aussi la meilleure façon de tenir un budget.",
  reperes: [
    ["Budget", "Pièce par pièce ou d’un seul tenant, selon vos moyens"],
    ["Durée", "Quatre à six mois pour 80 m², plus un mois de marge"],
    ["Accord", "Un vote en assemblée générale pour un mur porteur ou une colonne commune"],
    ["Avant 1949", "Recherche de plomb dans les peintures, et d’amiante avant de casser"],
  ],
});

export type Etage = { id: string; bouton: string; titre: string; texte: string; h: number; hauteur: string; balcon: "filant" | "simple" | "aucun"; pente?: boolean; riche?: boolean; miroir?: boolean; chemin: string; lien: string };
export const etages = typo({
  titre: "À quel étage êtes-vous ?",
  texte: "Dans un immeuble haussmannien, l’étage décide de tout : la hauteur, le balcon, la richesse du décor. Choisissez le vôtre, la pièce se redessine à l’échelle.",
  liste: [
    { id: "noble", bouton: "2e étage", titre: "L’étage noble", h: 3.2, hauteur: "2,80 à 3,20 m, jusqu’à 3,50 m", balcon: "filant", riche: true, miroir: true, texte: "Les propriétaires vivaient ici, un seul étage à monter après l’entresol. C’est là que les corniches sont les plus chargées et les réceptions en enfilade. On restaure beaucoup, et l’on chauffe un grand volume.", chemin: "/metiers/platrerie-placo/platre-moulures/", lien: "Restaurer les moulures" },
    { id: "courant", bouton: "3e et 4e", titre: "Les étages courants", h: 3, hauteur: "Autour de 3 m", balcon: "simple", miroir: true, texte: "Même plan, décor plus sobre, un garde-corps à chaque fenêtre. Ce sont souvent les appartements les plus simples à moderniser : assez de hauteur pour cacher les réseaux, moins d’ornements à reprendre.", chemin: "/metiers/electricite/renovation-electrique/", lien: "Refaire l’électricité" },
    { id: "balcon", bouton: "5e étage", titre: "Le deuxième balcon", h: 2.8, hauteur: "Autour de 2,80 m", balcon: "filant", texte: "Un balcon filant comme au deuxième, la lumière en plus. Avant l’ascenseur, personne n’en voulait. Les fenêtres y sont très exposées : c’est souvent par elles que l’on commence.", chemin: "/metiers/menuiserie/fenetres/", lien: "Changer les fenêtres" },
    { id: "toit", bouton: "6e, sous le toit", titre: "Sous le zinc", h: 2.5, hauteur: "2,50 à 2,70 m, moins sous la pente", balcon: "aucun", pente: true, texte: "Les anciennes chambres de service, petites et mal isolées. On gagne surtout en confort d’été en isolant le rampant. Réunir deux chambres demande l’accord de la copropriété si l’on prend un bout de couloir.", chemin: A + "renovation-chambre-de-bonne-paris/", lien: "Rénover une chambre de bonne" },
  ] as Etage[],
  note: "Les hauteurs sont celles que l’on rencontre le plus souvent dans les immeubles construits entre 1853 et 1870. Le vôtre peut s’en écarter, surtout s’il est plus tardif.",
  sources: [{ nom: "Home Select, l’appartement haussmannien", url: "https://homeselect.paris/blog/appartement-haussmannien-paris-guide/" }],
});

export const garder = typo({
  titre: "Restaurer d’abord, remplacer ensuite",
  texte: "Un décor d’origine réparé coûte presque toujours moins cher que sa copie. Voici par quoi nous commençons.",
  alt: "Salon d’appartement haussmannien : boiseries crème, porte-fenêtre à ferronnerie et canapé en cuir fauve",
  liste: [
    { nom: "Les moulures et les corniches", texte: "On gratte les couches de peinture qui ont mangé le dessin, puis on rebouche. S’il manque un morceau, on prend une empreinte sur la partie saine et on le recoule en staff.", chemin: "/metiers/platrerie-placo/platre-moulures/", lien: "Plâtre et moulures" },
    { nom: "Le parquet en point de Hongrie", texte: "Poncé puis vitrifié ou huilé, il repart pour des années. S’il s’enfonce sous le pied, ce n’est pas le parquet qui est en cause mais une lambourde ou une solive, et cela se répare par-dessous.", chemin: "/metiers/sols/parquet/parquet-point-de-hongrie/", lien: "Le point de Hongrie" },
    { nom: "Les portes et les boiseries", texte: "Décapées, recalées, repeintes à la main. Une double porte d’époque ferme bien quand ses charnières sont reprises.", chemin: "/metiers/peinture/peinture-boiseries-moulures/", lien: "Peindre les boiseries" },
    { nom: "La cheminée", texte: "Le marbre se nettoie et se recolle. Avant d’y refaire du feu, il faut un tubage, un ramonage et l’accord du règlement de copropriété. Même éteinte, elle reste le centre de la pièce.", chemin: "/metiers/maconnerie/", lien: "Maçonnerie" },
  ] as LienListe[],
});

/** Avant et après, pièce par pièce. Exemple type, pas un chantier livré. */
export const passage = typo({
  titre: "Un haussmannien, avant et après",
  texte: "Le plan d’origine était fait pour recevoir devant et servir derrière. Voici les cinq changements qui reviennent le plus souvent.",
  lignes: [
    { piece: "La cuisine", avant: "Au bout du couloir, sur cour, loin de la table", apres: "Contre la salle à manger, reliée par une verrière ou une ouverture", chemin: "/renovation-interieure/renovation-cuisine/cuisine-ouverte/" },
    { piece: "Le couloir", avant: "Dix mètres de passage sans lumière", apres: "Des placards toute hauteur, et une salle d’eau prise sur le fond", chemin: "/metiers/menuiserie/placards-bibliotheques/" },
    { piece: "La salle de bain", avant: "Une seule, étroite, ajoutée après coup", apres: "Une pour les parents, une pour les enfants, toutes deux près de la colonne", chemin: "/renovation-interieure/renovation-salle-de-bain/" },
    { piece: "L’électricité", avant: "Des fils sous baguette et une prise par pièce", apres: "Un tableau neuf, des câbles passés dans les plinthes et derrière les corniches", chemin: "/metiers/electricite/mise-aux-normes-electrique/" },
    { piece: "Les fenêtres", avant: "Un simple vitrage qui laisse passer le boulevard", apres: "Un double vitrage acoustique, avec les mêmes petits bois côté rue", chemin: "/metiers/menuiserie/fenetres/" },
  ],
  note: "Exemple type d’un appartement familial, à adapter au vôtre.",
});

export const budget: Budget = typo({
  titre: "Le caractère, dans votre budget",
  texte: "Un haussmannien peut se rénover par étapes. Voici comment chaque poste s’allège sans abîmer les lieux.",
  postes: [
    { nom: "Moulures", note: "On nettoie et l’on répare. On ne recrée que les morceaux disparus.", chemin: "/metiers/platrerie-placo/platre-moulures/" },
    { nom: "Parquet", note: "Un vieux chêne se ponce et repart pour longtemps. Les lames abîmées se remplacent une par une.", chemin: "/metiers/sols/parquet/poncage-parquet/" },
    { nom: "Électricité", note: "On passe derrière les plinthes et par les combles des couloirs, sans ouvrir les murs à moulures.", chemin: "/metiers/electricite/renovation-electrique/" },
    { nom: "Plomberie", note: "On regroupe les pièces d’eau près des colonnes existantes.", chemin: "/metiers/plomberie-chauffage/plomberie-renovation/" },
    { nom: "Portes et boiseries", note: "Une porte ancienne se décape et se rajuste. La neuve qui l’imite coûte plus cher.", chemin: "/metiers/peinture/peinture-boiseries-moulures/" },
    { nom: "Peinture", note: "Les pièces de réception d’abord, les chambres quand vous voulez.", chemin: "/metiers/peinture/peinture-interieure/" },
  ],
});

export const temps = typo({
  titre: "De la première visite aux clés",
  texte: "Dans l’ancien, ce qui se passe avant le chantier compte autant que le chantier.",
  liste: [
    { quand: "Deux à trois semaines", texte: "Visite, relevé des moulures et des sols, sondages dans les murs et les planchers. Les diagnostics plomb et amiante partent en même temps." },
    { quand: "Le temps du vote", texte: "Mur porteur, colonne d’eau ou de chauffage, façade : la copropriété se prononce en assemblée générale. Souvent une seule par an, alors on prépare le dossier tôt." },
    { quand: "Quatre à six mois", texte: "Le décor est protégé, puis on dépose, on passe les réseaux, on referme et on restaure. Gardez un mois de marge : un mur de 1860 réserve presque toujours quelque chose." },
    { quand: "Le dernier mois", texte: "Parquet, boiseries, peinture à la main, cuisine. C’est le moment où l’appartement se ressemble à nouveau, en mieux." },
  ],
});

export const faq = typo({
  titre: "Vos questions sur l’appartement haussmannien",
  liste: [
    { q: "Combien coûte la rénovation d’un appartement haussmannien à Paris ?", r: "Le prix dépend surtout de ce que l’on garde. Une moulure nettoyée, un parquet poncé, une porte réparée coûtent bien moins que leur remplacement. Donnez-nous votre budget : nous classons les travaux par priorité, et le reste peut se faire plus tard sans rien casser.", chemin: "/prix/renovation-appartement-paris/", lien: "Ce qui fait bouger le prix" },
    { q: "Comment moderniser un appartement haussmannien sans le dénaturer ?", r: "En séparant deux choses. Ce qui se voit et qui est d’origine se restaure : moulures, parquet, cheminées, portes. Ce qui sert se refait à neuf : cuisine, salles de bain, électricité, chauffage. On évite le faux plafond dans les pièces de réception et l’on fait passer les réseaux dans les plinthes, le couloir et les placards." },
    { q: "Faut-il un architecte pour rénover un haussmannien ?", r: "Ce n’est pas obligatoire pour des travaux intérieurs. Un architecte devient utile quand on redessine tout le plan ; ses honoraires représentent en général 10 à 15 % du montant des travaux. En revanche, l’ouverture d’un mur porteur demande toujours l’étude d’un ingénieur structure.", chemin: "/metiers/maconnerie/ouverture-mur-porteur/", lien: "Ouvrir un mur porteur" },
    { q: "Peut-on abattre les murs d’un appartement haussmannien ?", r: "Les cloisons entre deux pièces, souvent. Le grand mur parallèle à la façade, celui qui sépare les réceptions du couloir, est en général porteur : il faut une étude et un vote de la copropriété. Une ouverture faite sans accord peut devoir être refermée, à vos frais.", chemin: "/renovation-interieure/immeuble-copropriete/", lien: "Travaux en copropriété" },
    { q: "Mon parquet grince et s’enfonce, faut-il le changer ?", r: "Rarement. Un grincement vient d’une lame qui bouge, un affaissement vient de ce qui la porte. On dépose la zone, on reprend la lambourde ou la solive, puis on repose les mêmes lames. Le ponçage vient après.", chemin: "/metiers/sols/parquet/", lien: "Le parquet" },
    { q: "Y a-t-il du plomb dans les appartements haussmanniens ?", r: "C’est fréquent dans les immeubles d’avant 1949, où l’on peignait à la céruse, un pigment au plomb. Le danger vient des écailles et des poussières, donc du ponçage. On fait un diagnostic avant, puis on recouvre ou on retire dans les règles." },
    { q: "Comment isoler un appartement haussmannien ?", r: "En commençant par les fenêtres et l’air : double vitrage, joints, ventilation. Viennent ensuite les murs sur rue, doublés par l’intérieur là où il n’y a pas de décor à perdre. Au dernier étage, la toiture passe en premier.", chemin: "/metiers/renovation-energetique/", lien: "Rénovation énergétique" },
  ] as Question[],
});

export const voisines = typo({ titre: "Autour de votre haussmannien", texte: "Les métiers de l’ancien, et les quartiers où ces immeubles sont les plus nombreux." });
export const cheminsVoisins = [
  "/metiers/platrerie-placo/platre-moulures/", "/metiers/sols/parquet/parquet-point-de-hongrie/", "/metiers/peinture/peinture-boiseries-moulures/", A + "renovation-appartement-ancien/", A + "renovation-appartement-luxe-paris/", "/renovation-interieure/immeuble-copropriete/renovation-cage-escalier/", A,
  "/zones-intervention/paris/paris-8/", "/zones-intervention/paris/paris-9/", "/zones-intervention/paris/paris-16/", "/zones-intervention/paris/paris-17/", "/conseils/moulures-parquet-cheminee/", "/conseils/planning-renovation-appartement/"
];
