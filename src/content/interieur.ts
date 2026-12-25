import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Question } from "@/components/Questions";

export const chemin = "/renovation-interieure/";
const A = chemin + "renovation-appartement-paris/";
const B = chemin + "renovation-salle-de-bain/";
const C = chemin + "renovation-cuisine/";
const P = chemin + "locaux-professionnels/";

export const meta = {
  titre: "Rénovation intérieure à Paris et en Île-de-France | Mosa Renov",
  description:
    "Entreprise de rénovation intérieure à Paris et en Île-de-France : appartement, maison, cuisine, salle de bain, bureaux. Un devis bâti autour de votre budget.",
};

export const entree = typo({
  titre: "Rénovation intérieure à Paris et en Île-de-France",
  texte: "Une seule pièce ou tout l’appartement, une maison, un bureau. Entrez par la pièce qui vous occupe, ou dites-nous simplement ce que vous voulez changer.",
});

export const pieces = typo([
  { id: "sejour", nom: "Appartement", chemin: A, image: "sejour-moulures-bleu", alt: "Séjour d’appartement rénové, murs bleus, moulures au plafond, lustre et parquet" },
  { id: "cuisine", nom: "Cuisine", chemin: C, image: "cuisine-ouverte-sejour", alt: "Cuisine blanche rénovée, ouverte sur le séjour" },
  { id: "bain", nom: "Salle de bain", chemin: B, image: "pomme-de-douche", alt: "Douche rénovée avec mosaïque grise et pomme de pluie" },
  { id: "studio", nom: "Studio", chemin: A + "renovation-studio-paris/", image: "lecture-fenetre-paris", alt: "Lecteur assis près de la fenêtre d’un petit appartement parisien" },
  { id: "maison", nom: "Maison", chemin: chemin + "renovation-maison/", image: "extension-vitree-jardin", alt: "Maison avec extension vitrée éclairée, côté jardin" },
]);

export const bref: Bref = typo({
  texte:
    "Une rénovation intérieure à Paris va du simple rafraîchissement, en trois semaines, à la restructuration complète, en huit mois. Nous prenons en charge tous les métiers, de la démolition à la peinture, pour que vous n’ayez qu’un devis à lire et une personne à appeler.",
  reperes: [
    ["Lieux", "Appartements, maisons, bureaux, boutiques, immeubles"],
    ["Budget", "Le vôtre, annoncé dès le départ"],
    ["Durée", "De trois semaines à huit mois"],
    ["Secteur", "Paris et toute l’Île-de-France"],
  ],
});

export type Niveau = { nom: string; semaines: [number, number]; duree: string; accord: string; economie: string };
export type Lieu = { id: string; nom: string; chemin: string; lien: string; surface: [number, number, number]; niveaux: Niveau[] };
export const comparer = typo({
  titre: "Votre projet, en temps et en formalités",
  texte: "Choisissez le logement et le niveau de travaux. Vous voyez la durée, les accords à demander, et par où faire baisser la note.",
  lieux: [
    { id: "appartement", nom: "Appartement", chemin: A, lien: "La rénovation d’appartement", surface: [25, 200, 60], niveaux: [
      { nom: "Rafraîchir", semaines: [3, 6], duree: "Trois à six semaines", accord: "Aucun vote. On prévient le syndic et les voisins.", economie: "Videz les pièces avant nous : le chantier avance nettement plus vite." },
      { nom: "Tout refaire", semaines: [13, 22], duree: "Trois à cinq mois", accord: "Un vote si l’on touche à une colonne commune.", economie: "Garder la cuisine et la salle de bain à leur place." },
      { nom: "Changer le plan", semaines: [22, 35], duree: "Cinq à huit mois", accord: "Un vote en assemblée générale pour un mur porteur.", economie: "Déplacer les cloisons plutôt que les porteurs." },
    ] },
    { id: "haussmannien", nom: "Haussmannien", chemin: A + "renovation-appartement-haussmannien/", lien: "L’appartement haussmannien", surface: [40, 250, 80], niveaux: [
      { nom: "Rafraîchir", semaines: [4, 8], duree: "Un à deux mois", accord: "Aucun vote. Diagnostic plomb avant de poncer.", economie: "Nettoyer les moulures au lieu de les refaire." },
      { nom: "Tout refaire", semaines: [17, 26], duree: "Quatre à six mois", accord: "Un vote si l’on touche à une colonne ou à un mur porteur.", economie: "Restaurer le parquet et les portes d’origine." },
      { nom: "Haut de gamme", semaines: [26, 39], duree: "Six mois et plus", accord: "Un dossier d’architecte, présenté en assemblée générale.", economie: "Le sur-mesure dans les pièces de réception seulement." },
    ] },
    { id: "studio", nom: "Studio", chemin: A + "renovation-studio-paris/", lien: "La rénovation de studio", surface: [9, 35, 20], niveaux: [
      { nom: "Rafraîchir", semaines: [2, 6], duree: "Deux à six semaines", accord: "Aucun vote. On prévient le syndic et les voisins.", economie: "Un seul sol et une seule couleur partout." },
      { nom: "Tout refaire", semaines: [8, 13], duree: "Deux à trois mois", accord: "Un vote si l’on déplace l’eau vers une autre colonne.", economie: "Garder la salle d’eau contre sa colonne." },
    ] },
    { id: "maison", nom: "Maison", chemin: chemin + "renovation-maison/", lien: "La rénovation de maison", surface: [50, 250, 100], niveaux: [
      { nom: "Rafraîchir", semaines: [4, 9], duree: "Un à deux mois", accord: "Aucun tant que l’extérieur ne change pas.", economie: "Une pièce à la fois, pendant que vous habitez le reste." },
      { nom: "Tout refaire", semaines: [13, 26], duree: "Trois à six mois", accord: "Déclaration préalable pour les fenêtres ou la façade.", economie: "Isoler avant de choisir le chauffage, pour en prendre un plus petit." },
      { nom: "Rénovation lourde", semaines: [17, 39], duree: "Quatre à neuf mois", accord: "Déclaration ou permis, selon la surface créée.", economie: "Grouper les travaux qui partagent le même échafaudage." },
    ] },
  ] as Lieu[],
});

export const repertoire = typo({
  titre: "Toutes nos rénovations intérieures",
  texte: "Un sujet par page, avec les règles, les délais et les façons de tenir votre budget.",
  groupes: [
    { nom: "Appartements", chemin: A, texte: "Du studio au grand haussmannien, avec les règles de la copropriété." },
    { nom: "Salle de bain", chemin: B, texte: "Douche, étanchéité, carrelage, et une pièce qui vieillit bien." },
    { nom: "Cuisine", chemin: C, texte: "Le plan, les réseaux, la pose, et la lumière au bon endroit." },
    { nom: "Maison", chemin: chemin + "renovation-maison/", texte: "De la toiture à la cuisine, dans l’ordre qui évite de refaire.", plus: ["/extension-maison/", "/extension-maison/amenagement-combles/", "/renovation-exterieure/"] },
    { nom: "Locaux professionnels", chemin: P, texte: "Bureaux, boutiques, restaurants, hôtels, avec le moins de jours fermés possible." },
    { nom: "Immeubles", chemin: chemin + "immeuble-copropriete/", texte: "Parties communes et cages d’escalier, pendant que les habitants y vivent." },
  ] as { nom: string; chemin: string; texte: string; plus?: string[] }[],
});

export const budget: Budget = typo({
  titre: "Votre budget, notre point de départ",
  texte: "Une rénovation se règle comme une recette : on ajuste les quantités sans changer le plat. Voici les réglages les plus efficaces.",
  postes: [
    { nom: "Les pièces d’eau", note: "Cuisine et salle de bain restent près des colonnes. C’est l’économie la plus nette d’un chantier.", chemin: B },
    { nom: "L’existant", note: "Un parquet se ponce, une porte se rajuste, un radiateur en fonte se repeint. Garder coûte moins que jeter.", chemin: "/metiers/sols/parquet/" },
    { nom: "L’ordre des travaux", note: "Un métier qui ne repasse pas est un métier qu’on ne paie qu’une fois.", chemin: chemin + "#methode" },
    { nom: "Les matériaux", note: "Le beau là où la main se pose, le solide ailleurs.", chemin: "/metiers/sols/" },
    { nom: "Les étapes", note: "On fait tout de suite ce qui est dans les murs, et plus tard ce qui est dessus.", chemin: A },
    { nom: "Votre part", note: "Vider, démonter, peindre une chambre : ce que vous faites sort du devis.", chemin: "/metiers/peinture/peinture-interieure/" },
  ],
});

export const methode = typo({
  titre: "Comment se passent les travaux",
  texte: "La même méthode pour quinze mètres carrés ou pour deux cents.",
  liste: [
    { quand: "On vient voir", texte: "On mesure, on ouvre les trappes, on cherche les colonnes et les murs porteurs. Vous dites ce que vous voulez garder." },
    { quand: "On chiffre ligne par ligne", texte: "Quantités, matériaux, marques : le devis se lit sans traducteur. Les options sont à part, pour que vous puissiez trancher." },
    { quand: "On travaille dans l’ordre", texte: "Démolition, structure, réseaux, cloisons, sols, peinture, meubles. Un métier ne repasse pas derrière un autre." },
    { quand: "On vous rend les clés", texte: "On fait le tour ensemble. Ce qui ne va pas est écrit puis repris, et les garanties légales commencent ce jour-là." },
  ],
});

export const faq = typo({
  titre: "Vos questions sur la rénovation intérieure",
  liste: [
    { q: "Combien coûte une rénovation intérieure à Paris ?", r: "Le prix dépend de l’état des réseaux, de ce que l’on déplace et des matériaux. Plutôt qu’un tarif au m² qui ne tient jamais, nous partons de votre budget. Vous recevez un devis ligne par ligne, avec les options à part, et nous en discutons jusqu’à ce qu’il vous convienne.", chemin: "/prix/", lien: "Ce qui fait le prix des travaux" },
    { q: "Par quoi commencer des travaux de rénovation intérieure ?", r: "Par les diagnostics et le plan, puis la démolition. Viennent ensuite la structure, la plomberie et l’électricité, les cloisons et l’isolation, la salle de bain, les sols, la peinture et enfin la cuisine et les placards.", chemin: "/#deroulement", lien: "Un planning semaine par semaine" },
    { q: "Faut-il un architecte d’intérieur ou une entreprise de rénovation ?", r: "Un architecte d’intérieur dessine le projet et suit le chantier, contre des honoraires qui représentent en général 10 à 15 % des travaux. Une entreprise générale réalise les travaux et coordonne les métiers. Pour une cuisine, une salle de bain ou une rénovation sans grand changement de plan, l’entreprise suffit souvent." },
    { q: "Comment choisir une entreprise de rénovation intérieure ?", r: "Demandez l’attestation d’assurance décennale et vérifiez que chaque métier prévu y figure. Exigez un devis détaillé avec les quantités. Regardez qui sera votre interlocuteur une fois le chantier commencé, et méfiez-vous d’un acompte supérieur à 30 %.", chemin: "/prix/", lien: "Lire un devis ligne par ligne" },
    { q: "Peut-on rester chez soi pendant les travaux ?", r: "Pour une seule pièce ou des peintures, oui. Pour une rénovation complète, mieux vaut partir : il y a des jours sans eau, sans courant et sans cuisine, et le chantier avance plus vite dans un logement vide." },
    { q: "Faut-il une autorisation pour rénover l’intérieur d’un appartement ?", r: "Non pour la peinture, les sols, l’électricité ou une cuisine refaite à la même place. Il faut un vote de la copropriété pour un mur porteur ou une colonne commune, et une déclaration en mairie si la façade ou les fenêtres changent.", chemin: A + "#autorisations", lien: "Le tableau des autorisations" },
    { q: "Quel taux de TVA pour une rénovation intérieure ?", r: "10 % si le logement a plus de deux ans, et 5,5 % pour les travaux qui améliorent la performance énergétique. Les matériaux que vous achetez vous-même restent à 20 %." },
  ] as Question[],
});
