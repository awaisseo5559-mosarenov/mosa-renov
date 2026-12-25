import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Entete, Illustre, Reperes, Tableau } from "@/components/Service";
import { B, EAU, ELEC, P, R, SOLS, Z } from "@/content/liens";

export const chemin = B + "salle-de-bain-cle-en-main/";

export const meta: Contenu["meta"] = {
  titre: "Salle de bain clé en main à Paris et Île-de-France | Mosa Renov",
  description:
    "Salle de bain clé en main à Paris et en Île-de-France : dessin, achats, plomberie, carrelage, une seule équipe. Planning jour par jour, dans votre budget.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Clé en main",
  titre: "Salle de bain clé en main",
  texte: "Vous choisissez les matières, nous faisons le reste. Un devis, un interlocuteur, une date, et une salle de bain prête le jour dit.",
  ancre: "#planning",
  lien: "Voir les quinze jours de chantier",
  photo: "salle-de-bain-grise-complete",
  alt: "Salle de bain grise terminée avec baignoire, meuble vasque, miroir rond et grande douche vitrée",
});

export const bref: Bref = typo({
  texte:
    "Une salle de bain clé en main, c’est une seule entreprise qui dessine, commande, pose et nettoie. À Paris, comptez quatre à huit semaines entre la visite et le premier jour, puis deux à trois semaines sur place. Vous prenez une dizaine de décisions au départ, et plus aucune ensuite.",
  reperes: [
    ["Chez vous", "Deux à trois semaines de travaux"],
    ["Avant", "Quatre à huit semaines pour dessiner et commander"],
    ["Vos décisions", "Une dizaine, toutes prises avant de commencer"],
    ["Budget", "Fixé au départ, options chiffrées à part"],
  ],
});

export const planning: Entete & { jours: { nom: string; metier: string; texte: string }[] } = typo({
  titre: "Quinze jours, et ce qui se passe chaque matin",
  texte: "Choisissez un jour. Vous voyez qui vient et ce qui avance. Le soir, l’eau de la cuisine est toujours rendue.",
  note: "Planning type pour une salle de bain de 5 à 6 m² entièrement refaite. Le vôtre est joint au devis.",
  jours: [
    { nom: "Protéger et déposer", metier: "Toute l’équipe", texte: "Sol du couloir bâché, porte étanche à la poussière. La baignoire, le meuble et les faïences partent avant le soir." },
    { nom: "Finir la dépose", metier: "Maçon", texte: "On arrive au mur nu. C’est là que l’on voit l’état réel des tuyaux et du sol. Vous recevez des photos." },
    { nom: "Passer l’eau", metier: "Plombier", texte: "Arrivées et évacuations aux places du plan. L’eau de l’appartement est coupée quelques heures seulement." },
    { nom: "Passer l’électricité", metier: "Électricien", texte: "Circuit dédié, spots, prise pour le miroir, sèche-serviettes, extraction d’air." },
    { nom: "Fermer les murs", metier: "Plaquiste", texte: "Plaques pour pièces humides, niches de douche, renforts pour le meuble et le WC." },
    { nom: "Dresser le sol", metier: "Maçon", texte: "Forme de pente de la douche et sol parfaitement plat ailleurs. Il faut le laisser sécher." },
    { nom: "Étancher", metier: "Carreleur", texte: "Première couche de résine, bandes dans les angles. La pièce est fermée pour la journée." },
    { nom: "Étancher encore", metier: "Carreleur", texte: "Deuxième couche, puis essai en eau. Nous ne carrelons pas tant qu’il n’est pas concluant." },
    { nom: "Carreler les murs", metier: "Carreleur", texte: "On commence par le mur que l’on voit en entrant. Les coupes vont dans les coins." },
    { nom: "Carreler la suite", metier: "Carreleur", texte: "Derniers murs et niche. Vous passez valider l’alignement avant les joints." },
    { nom: "Carreler le sol", metier: "Carreleur", texte: "On finit par la porte. Personne n’entre jusqu’au lendemain." },
    { nom: "Faire les joints", metier: "Carreleur", texte: "La couleur a été choisie sur un échantillon sec, car un joint mouillé paraît plus foncé." },
    { nom: "Peindre", metier: "Peintre", texte: "Plafond et murs hors d’eau, avec une peinture qui supporte la vapeur." },
    { nom: "Poser", metier: "Plombier", texte: "Meuble, vasque, WC, robinetterie, paroi. La pièce ressemble enfin au dessin." },
    { nom: "Régler et rendre", metier: "Chef de chantier", texte: "Silicone, essais, ménage complet. On fait le tour avec vous, liste en main, et l’on corrige ce qui doit l’être." },
  ],
});

export const partage: Tableau = typo({
  titre: "Qui fait quoi",
  texte: "Le clé en main ne veut pas dire que l’on décide sans vous.",
  colonnes: ["Étape", "Vous", "Nous"],
  lignes: [
    { nom: "Le dessin", a: "Dire comment vous vivez, qui se lève à quelle heure", b: "Relever, proposer deux plans à l’échelle, placer chaque prise" },
    { nom: "Les choix", a: "Carrelage, robinets, couleur du meuble", b: "Vous montrer des échantillons qui tiennent dans le budget et vérifier les délais" },
    { nom: "Les commandes", a: "Valider une liste", b: "Commander, contrôler à la réception, stocker, échanger ce qui arrive cassé" },
    { nom: "Les démarches", a: "Signer la lettre au syndic si besoin", b: "La rédiger, prévenir les voisins, protéger l’escalier", chemin: R + "immeuble-copropriete/" },
    { nom: "Le chantier", a: "Laisser un jeu de clés", b: "Tous les métiers dans l’ordre, une photo chaque soir" },
    { nom: "Après", a: "Nous appeler si quelque chose vous gêne", b: "Revenir. La garantie décennale couvre l’étanchéité et les réseaux encastrés" },
  ],
});

export const choix: Illustre = typo({
  titre: "Trois ambiances pour commencer",
  texte: "Il est plus facile de réagir à une image qu’à une page blanche. Nous partons souvent de l’une de celles-ci.",
  photo: "baignoire-rose-beton",
  alt: "Baignoire ovale devant un mur en béton teinté rose, sol à motifs et palmier en pot",
  liste: [
    { nom: "Minérale", texte: "Un grand carreau mat du sol au plafond, un seul ton, une paroi claire. Reposante et facile à entretenir.", chemin: SOLS + "carrelage/carrelage-salle-de-bain/", lien: "Le carrelage de salle de bain" },
    { nom: "Parisienne", texte: "Carreaux métro, sol à damier, robinetterie rétro. Elle va de soi dans un immeuble ancien.", chemin: R + "renovation-appartement-paris/renovation-appartement-haussmannien/", lien: "L’appartement haussmannien" },
    { nom: "Chaleureuse", texte: "Du bois, de la terre cuite, une lumière basse. Le bois reste loin de la douche, ou devient carrelage.", chemin: ELEC + "eclairage-spots-led/", lien: "Penser l’éclairage" },
  ],
});

export const surfaces: Reperes = typo({
  titre: "Ce que l’on obtient selon la surface",
  texte: "Des repères pour imaginer la vôtre avant la première visite.",
  liste: [
    { nom: "3 m²", valeur: "Douche et vasque", texte: "Une douche de 120 × 80, un meuble de 60, le WC si la porte coulisse.", chemin: B + "renovation-salle-d-eau-wc/", lien: "La salle d’eau" },
    { nom: "4 à 5 m²", valeur: "L’essentiel, au large", texte: "Grande douche, meuble de 90, WC suspendu et sèche-serviettes. C’est la salle de bain parisienne la plus courante." },
    { nom: "6 m²", valeur: "Baignoire ou double vasque", texte: "On choisit entre les deux. Le lave-linge peut se cacher dans une colonne." },
    { nom: "8 m² et plus", valeur: "Les deux", texte: "Baignoire, douche séparée, double vasque, et un banc où poser ses affaires. Le WC gagne à sortir de la pièce." },
  ],
});

export const budget: Budget = typo({
  titre: "Un prix global que vous avez choisi",
  texte: "Clé en main ne veut pas dire hors de prix. Comme nous gérons tout, nous pouvons déplacer l’argent d’un poste à l’autre.",
  postes: [
    { nom: "Les achats groupés", note: "Tout commander au même endroit permet de négocier. La remise se lit sur votre devis." },
    { nom: "Le plan", note: "Garder chaque appareil à sa place évite de rouvrir le sol.", chemin: EAU + "plomberie-renovation/" },
    { nom: "Le carrelage", note: "Un beau carreau sur le mur de la douche, un modèle simple et bien posé partout ailleurs.", chemin: SOLS + "carrelage/" },
    { nom: "Les équipements", note: "Une gamme moyenne de bonne marque se répare. Le très bas de gamme se remplace." },
    { nom: "Les options", note: "Chiffrées à part : miroir éclairant, sol chauffant, niche. Vous les ajoutez ou non.", chemin: EAU + "plancher-chauffant/" },
    { nom: "La date", note: "Si vous êtes souple sur le calendrier, dites-le. Cela compte dans la discussion." },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur le clé en main",
  liste: [
    { q: "Que comprend une salle de bain clé en main ?", r: "Le relevé, le plan, l’aide au choix, les commandes, la dépose, la plomberie, l’électricité, l’étanchéité, le carrelage, la peinture, la pose des appareils et le nettoyage. Tout figure dans le devis, ligne par ligne. Ce qui n’y est pas est signalé." },
    { q: "Quel prix pour une salle de bain clé en main de 6 m² ?", r: "Il dépend du carrelage, des appareils et de l’état des tuyaux, bien plus que des mètres carrés. Donnez-nous le montant que vous voulez y consacrer. Nous construisons la salle de bain autour, avec des options chiffrées à part.", chemin: P + "renovation-salle-de-bain/", lien: "Ce qui fait bouger le prix" },
    { q: "Combien de temps sans salle de bain ?", r: "Deux à trois semaines. L’eau reste disponible dans la cuisine le soir. Si c’est votre seule salle de bain, nous pouvons installer une douche provisoire ou caler le chantier sur vos vacances." },
    { q: "Peut-on acheter soi-même le carrelage ou les robinets ?", r: "Oui. Nous vérifions les références et les quantités avant que vous ne payiez. Sachez que la TVA est de 20 % sur vos achats, contre 10 % quand l’entreprise fournit et pose dans un logement de plus de deux ans." },
    { q: "Quelle garantie après les travaux ?", r: "La garantie de parfait achèvement court un an, celle des équipements deux ans, et la décennale dix ans pour ce qui touche à la solidité ou à l’étanchéité. Demandez toujours l’attestation d’assurance avant de signer, à nous comme aux autres." },
    { q: "Intervenez-vous autour de chez moi ?", r: "Nous travaillons à Paris et dans toute l’Île-de-France. Pour une salle de bain, la première visite permet aussi de vérifier l’accès, le stationnement et l’étage.", chemin: "/zones-intervention/", lien: "Nos zones d’intervention" },
    { q: "Faut-il un architecte pour une salle de bain ?", r: "Non, dans la grande majorité des cas. Un relevé précis, deux plans et des échantillons suffisent. Un architecte devient utile si la salle de bain change de place ou si tout l’appartement est redessiné." },
  ],
});

export const suite: Contenu["suite"] = { titre: "Composer votre salle de bain", texte: "Chaque élément a sa page, si vous voulez entrer dans le détail." };
export const cheminsVoisins = [
  B + "douche-italienne/", B + "remplacement-baignoire-par-douche/", B + "pose-wc-suspendu/", B + "renovation-salle-d-eau-wc/", SOLS + "carrelage/carrelage-salle-de-bain/", B, "/metiers/", P + "renovation-salle-de-bain/", R + "locaux-professionnels/renovation-hotel/",
  Z + "paris-5/", Z + "paris-7/", Z + "paris-11/", "/zones-intervention/hauts-de-seine-92/",
];
