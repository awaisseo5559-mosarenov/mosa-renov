import { B, EAU, M, PEINTURE, PLACO, R, SOLS } from "@/content/liens";
import { typo } from "@/lib/typo";

/**
 * Les vraies photos de chantier de l'entreprise, prises au téléphone.
 * Les légendes décrivent ce que l'on voit, rien d'autre : ni lieu, ni date, ni client.
 */
export type Famille = "bain" | "sols" | "peinture" | "placo" | "eau";
export type PhotoChantier = { legende: string; alt: string; chemin: string; famille: Famille; large?: boolean };

const COMBLES = "/extension-maison/amenagement-combles/";

export const photos = typo({
  "douche-carrelage-grand-format-niche": { famille: "bain", chemin: `${B}douche-italienne/`, legende: "Une douche habillée en grands carreaux, avec sa niche à étages.", alt: "Douche carrelée en grand format effet marbre bleu nuit, avec une niche bordée de profilés métalliques" },
  "niche-douche-profiles-metal": { famille: "bain", chemin: `${SOLS}carrelage/carrelage-salle-de-bain/`, legende: "La même niche de près : chaque arête est protégée par un profilé.", alt: "Niche de douche en carrelage effet marbre, arêtes finies par des profilés en métal" },
  "douche-carrelage-effet-pierre": { famille: "bain", chemin: `${B}remplacement-baignoire-par-douche/`, legende: "Grands carreaux effet pierre. Les joints se suivent d’un mur à l’autre.", alt: "Angle de douche en carrelage grand format effet pierre, joints alignés sur les deux murs" },
  "meuble-double-vasque-miroir": { famille: "bain", chemin: B, legende: "Meuble double vasque et grand miroir, étiquettes encore collées.", alt: "Meuble de salle de bain double vasque en décor bois, sous un grand miroir avec applique" },
  "meuble-vasque-carrelage-grand-format": { famille: "bain", chemin: `${B}renovation-salle-d-eau-wc/`, legende: "Une salle d’eau carrelée du sol au plafond, le jour du nettoyage.", alt: "Salle d’eau carrelée en grand format clair, avec un meuble vasque en bois à trois tiroirs" },
  "seche-serviettes-carrelage": { famille: "bain", chemin: `${EAU}chauffage/`, legende: "Sèche-serviettes raccordé à l’eau chaude, avant la pose de la plinthe.", alt: "Sèche-serviettes blanc fixé sur un mur de carrelage beige" },
  "wc-repeint-sol-carreaux-verts": { famille: "bain", chemin: `${B}renovation-salle-d-eau-wc/`, legende: "Murs et boiseries repeints, petits carreaux verts au sol.", alt: "WC aux murs et boiseries blancs, sol en petits carreaux verts bordés d’une frise noire" },
  "bati-support-wc-suspendu": { famille: "bain", chemin: `${B}pose-wc-suspendu/`, legende: "Le bâti-support d’un WC suspendu, avant d’être caché par la cloison.", alt: "Bâti-support rouge de WC suspendu fixé devant des plaques de plâtre hydrofuges vertes" },

  "escalier-carrele-nez-de-marche": { famille: "sols", chemin: `${SOLS}carrelage/`, legende: "Escalier carrelé, marches et contremarches, avec nez de marche en métal.", alt: "Escalier entièrement habillé de carrelage gris effet pierre, nez de marche métalliques" },
  "carrelage-grand-format-pose": { famille: "sols", chemin: `${SOLS}carrelage/`, legende: "Grands carreaux pendant la pose. Les cales noires les gardent au même niveau.", alt: "Sol en carrelage grand format en cours de pose, avec des cales de nivellement noires dans les joints" },
  "pose-lames-bois-clair": { famille: "sols", chemin: `${SOLS}parquet/pose-parquet/`, legende: "Les lames avancent vers la porte, la sous-couche se voit encore.", alt: "Sol en lames de bois clair en cours de pose, sous-couche visible près de la porte" },
  "sejour-sol-bois-fin-de-chantier": { famille: "sols", chemin: `${R}renovation-maison/`, legende: "Fin de chantier dans un séjour : on aspire avant d’enlever les bâches.", alt: "Séjour en fin de travaux, sol en lames de bois, meubles sous film et aspirateur de chantier" },
  "terrasse-dalles-effet-ardoise": { famille: "sols", chemin: "/renovation-exterieure/amenagement-exterieur/", legende: "Une terrasse en dalles effet ardoise, le long du jardin.", alt: "Terrasse extérieure en dalles effet ardoise bleutée, bordée d’un muret et de jeunes lauriers" },

  "mur-bleu-canard": { famille: "peinture", chemin: `${PEINTURE}peinture-interieure/`, legende: "Un seul mur en couleur, des angles nets, le reste en blanc.", alt: "Mur peint en bleu canard dans un séjour blanc au sol carrelé" },
  "sejour-mur-bleu-canard": { famille: "peinture", chemin: PEINTURE, legende: "Le mur bleu canard, une fois les meubles revenus.", alt: "Séjour avec un mur bleu canard, un buffet en bois et un canapé d’angle beige" },
  "peinture-deux-tons-spots": { famille: "peinture", chemin: `${R}locaux-professionnels/`, legende: "Un bas de mur gris, le haut en blanc, des spots encastrés au plafond.", alt: "Grande pièce repeinte en deux tons, gris en bas et blanc en haut, avec spots encastrés et comptoir" },
  "sejour-protege-avant-peinture": { famille: "peinture", chemin: `${PEINTURE}enduit-lissage-murs/`, legende: "Avant la peinture, on couvre le sol et on emballe ce qui reste en place.", alt: "Séjour en travaux, sol sous film de protection, escabeaux et matériel de ponçage" },
  "escalier-filme-avant-peinture": { famille: "peinture", chemin: PEINTURE, legende: "Un escalier emballé marche par marche pendant que l’on peint autour.", alt: "Escalier entièrement filmé pour le protéger pendant les travaux" },

  "ossature-doublage-mur-brique": { famille: "placo", chemin: `${PLACO}doublage-isolation-interieure/`, legende: "L’ossature métallique d’un doublage, devant l’ancien mur en brique.", alt: "Montants métalliques de doublage posés devant un mur en briques rouges mis à nu" },
  "coffrage-placo-plafond": { famille: "placo", chemin: `${PLACO}faux-plafond/`, legende: "Un coffrage en plaques de plâtre monte le long du plafond.", alt: "Coffrage en plaques de plâtre en cours de montage entre le mur et le plafond" },
  "cloison-peinte-faux-plafond-dalles": { famille: "placo", chemin: `${PLACO}cloison-placo/`, legende: "Cloison peinte, et faux plafond à dalles en train de se refermer.", alt: "Cloison blanche percée d’une petite fenêtre, sous un faux plafond à dalles en cours de pose" },
  "angle-sous-pente-isolation": { famille: "placo", chemin: `${PLACO}doublage-isolation-interieure/`, legende: "Pendant : la cloison est ouverte, l’isolant est en place entre les rails.", alt: "Angle sous la pente du toit, laine isolante visible entre les rails métalliques" },
  "angle-sous-pente-termine": { famille: "placo", chemin: COMBLES, legende: "Après : tout est fermé, enduit et peint. Une trappe laisse l’accès.", alt: "Le même angle sous pente, cloison fermée et peinte, avec une trappe de visite" },

  "nourrice-eau-en-cours": { famille: "eau", chemin: `${EAU}plomberie-renovation/`, legende: "Pendant : le sol est ouvert, chaque tuyau rejoint la nourrice.", alt: "Nourrice d’eau fixée au mur, tubes gainés plongeant dans une ouverture du sol" },
  "nourrice-eau-terminee": { famille: "eau", chemin: `${EAU}plomberie-renovation/`, legende: "Après : le sol est rebouché, les tuyaux sont droits et fixés.", alt: "La même nourrice d’eau terminée, sol refermé au mortier et tubes alignés sur leurs colliers" },
  "collecteur-eau-evacuations-pvc": { famille: "eau", large: true, chemin: `${EAU}plomberie-renovation/`, legende: "Une vanne par départ d’eau, et les évacuations en PVC à côté.", alt: "Collecteur d’eau à plusieurs départs avec vannes rouges, et tuyaux d’évacuation gris en PVC" },
  "mitigeur-douche-encastre": { famille: "eau", chemin: `${B}douche-italienne/`, legende: "Le corps d’un mitigeur de douche encastré : chaud en rouge, froid en bleu.", alt: "Boîtier jaune de mitigeur de douche à encastrer, raccordé à des gaines rouges et bleues" },
  "compteur-vannes-reducteur-pression": { famille: "eau", chemin: `${EAU}recherche-de-fuite/`, legende: "Arrivée d’eau avec compteur, réducteur de pression et vannes d’arrêt.", alt: "Compteur d’eau bleu entre deux vannes vertes, avec un réducteur de pression" },
  "chaudiere-murale": { famille: "eau", chemin: `${EAU}chauffage/`, legende: "Une chaudière murale posée dans un angle, sortie des fumées vers le haut.", alt: "Chaudière murale blanche installée dans un angle, avec conduit vertical" },
  "chaudiere-murale-salle-de-bain": { famille: "eau", chemin: `${EAU}chauffage/`, legende: "La chaudière est raccordée, le carrelage s’arrête autour.", alt: "Chaudière murale raccordée, à côté d’un mur de salle de bain en cours de carrelage" },
} satisfies Record<string, PhotoChantier>);

export type NomPhoto = keyof typeof photos;

export const familles: { id: Famille; nom: string }[] = [
  { id: "bain", nom: "Salle de bain et WC" },
  { id: "sols", nom: "Sols et carrelage" },
  { id: "peinture", nom: "Peinture" },
  { id: "placo", nom: "Placo et isolation" },
  { id: "eau", nom: "Plomberie et chauffage" },
];

/** Les mêmes endroits, photographiés à deux moments. */
export const paires: { titre: string; texte: string; avant: NomPhoto; apres: NomPhoto }[] = typo([
  { titre: "Un angle sous le toit", texte: "L’isolant prend place entre les rails, puis la cloison se referme et reçoit l’enduit et la peinture.", avant: "angle-sous-pente-isolation", apres: "angle-sous-pente-termine" },
  { titre: "Une arrivée d’eau", texte: "Le sol est ouvert pour passer les tuyaux, puis rebouché. Une vanne coupe toute l’eau froide d’un geste.", avant: "nourrice-eau-en-cours", apres: "nourrice-eau-terminee" },
]);
export const ouverture: NomPhoto[] = ["douche-carrelage-grand-format-niche", "mur-bleu-canard", "terrasse-dalles-effet-ardoise"];

/** Trois photos par page, toujours sur le sujet de la page. */
export const parPage: Record<string, { titre: string; photos: NomPhoto[] }> = typo({
  "/": { titre: "Vu sur nos chantiers", photos: ["douche-carrelage-grand-format-niche", "mur-bleu-canard", "escalier-carrele-nez-de-marche"] },
  [B]: { titre: "Des salles de bain vues sur nos chantiers", photos: ["meuble-double-vasque-miroir", "douche-carrelage-grand-format-niche", "seche-serviettes-carrelage"] },
  [`${B}douche-italienne/`]: { titre: "Des douches vues sur nos chantiers", photos: ["douche-carrelage-grand-format-niche", "mitigeur-douche-encastre", "niche-douche-profiles-metal"] },
  [`${B}remplacement-baignoire-par-douche/`]: { titre: "Des douches vues sur nos chantiers", photos: ["douche-carrelage-effet-pierre", "niche-douche-profiles-metal", "mitigeur-douche-encastre"] },
  [`${B}pose-wc-suspendu/`]: { titre: "Ce qui se cache derrière la cloison", photos: ["bati-support-wc-suspendu", "nourrice-eau-terminee", "compteur-vannes-reducteur-pression"] },
  [`${B}salle-de-bain-cle-en-main/`]: { titre: "Des salles de bain vues sur nos chantiers", photos: ["meuble-double-vasque-miroir", "meuble-vasque-carrelage-grand-format", "douche-carrelage-effet-pierre"] },
  [`${B}renovation-salle-d-eau-wc/`]: { titre: "Petites pièces, vues sur nos chantiers", photos: ["wc-repeint-sol-carreaux-verts", "meuble-vasque-carrelage-grand-format", "bati-support-wc-suspendu"] },
  [`${R}renovation-maison/`]: { titre: "Des maisons pendant et après les travaux", photos: ["sejour-sol-bois-fin-de-chantier", "escalier-carrele-nez-de-marche", "terrasse-dalles-effet-ardoise"] },
  [M]: { titre: "Nos métiers, vus sur les chantiers", photos: ["carrelage-grand-format-pose", "ossature-doublage-mur-brique", "nourrice-eau-terminee"] },
  [SOLS]: { titre: "Des sols vus sur nos chantiers", photos: ["pose-lames-bois-clair", "carrelage-grand-format-pose", "escalier-carrele-nez-de-marche"] },
  [`${SOLS}carrelage/`]: { titre: "Du carrelage vu sur nos chantiers", photos: ["carrelage-grand-format-pose", "escalier-carrele-nez-de-marche", "terrasse-dalles-effet-ardoise"] },
  [`${SOLS}carrelage/carrelage-salle-de-bain/`]: { titre: "Du carrelage de salle de bain, sur nos chantiers", photos: ["niche-douche-profiles-metal", "douche-carrelage-effet-pierre", "meuble-vasque-carrelage-grand-format"] },
  [PEINTURE]: { titre: "De la peinture vue sur nos chantiers", photos: ["escalier-filme-avant-peinture", "sejour-mur-bleu-canard", "peinture-deux-tons-spots"] },
  [`${PEINTURE}peinture-interieure/`]: { titre: "Des pièces repeintes sur nos chantiers", photos: ["sejour-protege-avant-peinture", "mur-bleu-canard", "peinture-deux-tons-spots"] },
  [PLACO]: { titre: "Du placo vu sur nos chantiers", photos: ["ossature-doublage-mur-brique", "coffrage-placo-plafond", "cloison-peinte-faux-plafond-dalles"] },
  [`${PLACO}doublage-isolation-interieure/`]: { titre: "Un doublage, étape par étape", photos: ["ossature-doublage-mur-brique", "angle-sous-pente-isolation", "angle-sous-pente-termine"] },
  [EAU]: { titre: "De la plomberie vue sur nos chantiers", photos: ["nourrice-eau-terminee", "compteur-vannes-reducteur-pression", "chaudiere-murale"] },
  [`${EAU}plomberie-renovation/`]: { titre: "De la plomberie vue sur nos chantiers", photos: ["nourrice-eau-en-cours", "nourrice-eau-terminee", "mitigeur-douche-encastre"] },
  [`${EAU}chauffage/`]: { titre: "Du chauffage vu sur nos chantiers", photos: ["chaudiere-murale", "seche-serviettes-carrelage", "chaudiere-murale-salle-de-bain"] },
  [COMBLES]: { titre: "Sous la pente, pendant et après", photos: ["angle-sous-pente-isolation", "angle-sous-pente-termine", "ossature-doublage-mur-brique"] },
});
