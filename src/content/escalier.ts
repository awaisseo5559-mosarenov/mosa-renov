import { typo } from "@/lib/typo";
import type { Accord, Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Illustre, Tableau } from "@/components/Service";
import { A, BOIS, ELEC, I, PEINTURE, PLACO, R, SOLS, X, Z } from "@/content/liens";

export const chemin = I + "renovation-cage-escalier/";

export const meta: Contenu["meta"] = {
  titre: "Rénovation de cage d’escalier à Paris : peinture | Mosa Renov",
  description:
    "Rénovation de cage d’escalier et de parties communes à Paris et en Île-de-France : peinture, couleurs, sol, éclairage, vote. Essayez vos teintes. Devis gratuit.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Cage d’escalier",
  titre: "Rénovation de cage d’escalier",
  texte: "C’est la première pièce de chaque appartement, et celle dont personne ne s’occupe. Trois semaines suffisent pour en être fier.",
  ancre: "#teintes",
  lien: "Essayer des couleurs",
  photo: "escalier-spirale-vu-d-en-bas",
  alt: "Escalier en spirale d’un immeuble vu d’en bas, murs ocre et rampe en fer",
});

export const bref: Bref = typo({
  texte:
    "La rénovation d’une cage d’escalier prend deux à quatre semaines pour un immeuble parisien de cinq étages, peinture, sol et lumière compris. Les habitants montent et descendent pendant toute la durée du chantier. En copropriété, repeindre relève de l’entretien : la majorité simple suffit. Avant de poncer, on vérifie toujours le plomb et l’amiante.",
  reperes: [
    ["Durée", "Deux à quatre semaines pour cinq étages"],
    ["Passage", "Possible matin, midi et soir, chaque jour"],
    ["Vote", "Majorité simple pour l’entretien"],
    ["Budget", "Divisé par le nombre d’appartements"],
  ],
});

export const teintes: Entete = typo({
  titre: "Quelle couleur pour la cage d’escalier ?",
  texte: "Choisissez le bas, le haut, le tapis et la lumière. Cette image aide beaucoup en assemblée : on vote mieux ce que l’on voit.",
  note: "Dessin d’ambiance. Nous peignons deux échantillons d’un mètre carré sur le palier avant le choix définitif, car la lumière change tout.",
});

export const methode: Illustre = typo({
  titre: "Un escalier ancien mérite mieux qu’un coup de blanc",
  texte: "Sous six couches de peinture, il y a souvent un faux marbre, une frise ou une belle rampe.",
  photo: "hall-immeuble-voutes",
  alt: "Passage ancien avec voûte sculptée, buste et grande porte en bois",
  liste: [
    { nom: "Les murs", texte: "Les chocs et les fissures se réparent avant tout. Une toile fine cache les reprises et retient les anciennes peintures.", chemin: PEINTURE + "pose-toile-de-verre/", lien: "La toile de verre" },
    { nom: "Le soubassement", texte: "Une peinture satinée et lessivable jusqu’à 1,20 m. Les sacs, les vélos et les enfants passent par là.", chemin: PEINTURE + "peinture-interieure/", lien: "La peinture intérieure" },
    { nom: "Les marches", texte: "Le bois se ponce et se vitrifie en finition mate antidérapante. On fait une marche sur deux, pour que chacun rentre chez soi.", chemin: SOLS + "parquet/poncage-parquet/", lien: "Le ponçage" },
    { nom: "La rampe", texte: "Le fer se gratte, se traite et se laque. La main courante en bois se ponce et se cire : c’est elle que tout le monde touche." },
    { nom: "Les moulures et les corniches", texte: "Un staffeur refait ce qui manque à partir d’une empreinte. Trois mètres de corniche changent tout un hall.", chemin: PLACO + "platre-moulures/", lien: "Plâtre et moulures" },
  ],
});

export const elements: Tableau = typo({
  titre: "Moderniser sans abîmer",
  texte: "Un escalier moderne n’est pas un escalier gris. Voici ce que nous changeons, et ce que nous gardons.",
  colonnes: ["Élément", "Ce qui vieillit mal", "Ce que nous proposons"],
  lignes: [
    { nom: "La lumière", a: "La minuterie qui s’éteint entre deux étages", b: "Des appliques LED avec détecteur, qui baissent au lieu de s’éteindre", chemin: ELEC + "eclairage-spots-led/" },
    { nom: "Le sol du hall", a: "Un carrelage collé sur l’ancien", b: "Retrouver les carreaux d’origine, les nettoyer, refaire les manquants", chemin: SOLS + "carrelage/" },
    { nom: "Le tapis", a: "Des bords décousus, dangereux", b: "Un tapis neuf tenu par des barres, ou le bois nu avec un sol silencieux sur les paliers", chemin: SOLS + "sols-souples/" },
    { nom: "Les câbles", a: "Des goulottes en plastique à chaque étage", b: "Une seule gaine peinte comme le mur, ou cachée derrière une moulure", chemin: ELEC + "renovation-electrique/" },
    { nom: "Les boîtes aux lettres", a: "Dépareillées, trop petites pour un colis", b: "Un ensemble aux normes, encastré si le mur le permet", chemin: BOIS },
    { nom: "Les portes palières", a: "Chacun sa couleur", b: "Une seule teinte côté palier, votée par l’assemblée", chemin: BOIS + "portes/" },
  ],
});

export const deroule: Deroule = typo({
  titre: "Le chantier, palier par palier",
  texte: "On part du haut. La poussière descend, la peinture fraîche reste derrière nous.",
  etapes: [
    { nom: "Prévenir", duree: "Quinze jours avant", texte: "Une affiche, un mot dans les boîtes et un numéro de téléphone. Les livraisons et les déménagements sont notés." },
    { nom: "Analyser", duree: "Avant de poncer", texte: "Le plomb est fréquent dans les peintures d’avant 1949, l’amiante dans les matériaux d’avant juillet 1997. Le syndic a souvent déjà les rapports." },
    { nom: "Protéger et réparer", duree: "Une semaine", texte: "Marches couvertes, portes filmées, fissures ouvertes et rebouchées. Un échafaudage étroit ou des plateformes pour le vide central." },
    { nom: "Peindre", duree: "Une à deux semaines", texte: "Plafonds, murs, soubassement, rampe. Des peintures sans odeur, car on vit derrière chaque porte." },
    { nom: "Sol, lumière, nettoyage", duree: "Quelques jours", texte: "Marches une sur deux, appliques, tapis. La visite se fait avec le conseil syndical, du sixième à la rue." },
  ],
});

export const autorisations: { titre: string; texte: string; lignes: Accord[]; sources: { nom: string; url: string }[] } = typo({
  titre: "Ce que l’assemblée doit voter",
  texte: "Plus le projet est clair, plus le vote est facile. Nous fournissons un dessin, un prix par lot et un planning d’une page.",
  lignes: [
    { travaux: "Repeindre et réparer l’existant", accord: "Majorité simple", note: "Article 24 : la majorité des voix des présents et représentés." },
    { travaux: "Changer le sol, refaire l’éclairage", accord: "Majorité simple", note: "Tant qu’il s’agit d’entretenir ou de remplacer." },
    { travaux: "Transformer le hall, agrandir la loge ou l’entrée", accord: "Majorité absolue", note: "Article 25 : la majorité de toutes les voix. Un second vote est possible si le projet en a réuni un tiers." },
    { travaux: "Installer un ascenseur", accord: "Majorité absolue", note: "Avec une étude de structure. La trémie de l’escalier n’est pas toujours assez large.", chemin: I },
  ],
  sources: [
    { nom: "ANIL", url: "https://www.anil.org/copropriete-travaux-majorites/" },
    { nom: "Bailfacile", url: "https://www.bailfacile.fr/guides/cage-escalier-immeuble" },
  ],
});

export const budget: Budget = typo({
  titre: "Un bel escalier, divisé par tous",
  texte: "Partagé entre vingt lots, un escalier neuf coûte moins à chacun qu’une cuisine. Voici comment réduire encore.",
  postes: [
    { nom: "Le soubassement", note: "Repeindre seulement le bas et le hall redonne un air propre pour quelques années.", chemin: PEINTURE },
    { nom: "Deux teintes", note: "Pas plus. Chaque couleur en plus ajoute des découpes à tous les étages." },
    { nom: "Les marches", note: "Poncer et vitrifier revient souvent moins cher qu’un tapis neuf, et dure plus longtemps.", chemin: SOLS + "parquet/vitrification-parquet/" },
    { nom: "La lumière", note: "Des LED avec détecteur font baisser la facture des parties communes dès le premier mois.", chemin: ELEC + "eclairage-spots-led/" },
    { nom: "Le bon moment", note: "Après les colonnes et l’interphone, jamais avant. On ne repeint pas pour percer.", chemin: I },
    { nom: "Plusieurs escaliers", note: "Escalier principal et escalier de service ensemble : même équipe, même matériel." },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur la cage d’escalier",
  liste: [
    { q: "Quelle couleur choisir pour une cage d’escalier ?", r: "Un ton moyen en bas, un ton clair au-dessus, et une seule couleur vive, sur les portes ou le tapis. Le blanc pur se salit en un an et durcit la lumière électrique. Dans un immeuble ancien, les beiges, les verts et les gris chauds vont avec la pierre et le bois." },
    { q: "Qui doit payer la rénovation de la cage d’escalier ?", r: "Tous les copropriétaires concernés par cet escalier, selon la répartition du règlement. Le locataire ne paie pas les travaux ; il participe seulement aux charges courantes, comme le nettoyage et l’électricité." },
    { q: "Quelle majorité pour repeindre la cage d’escalier ?", r: "La majorité simple des présents et représentés, car c’est de l’entretien. Si le projet transforme les lieux, la majorité absolue est demandée.", chemin: I, lien: "Simuler le vote" },
    { q: "Combien de temps dure la peinture d’une cage d’escalier ?", r: "Deux semaines pour cinq étages en bon état, trois à quatre si les murs sont fissurés ou si l’on ajoute le sol et l’éclairage. On peut rentrer chez soi tous les soirs." },
    { q: "À quelle fréquence faut-il refaire les parties communes ?", r: "Tous les dix à quinze ans pour les peintures, plus souvent pour le hall, qui reçoit le plus de passage. Un nettoyage complet des murs au bout de cinq ans repousse l’échéance." },
    { q: "Peut-on rénover l’escalier d’une maison ou d’un duplex ?", r: "Oui : ponçage, marches recouvertes, garde-corps en verre ou en acier, peinture de la cage. C’est l’affaire de quelques jours, et il n’y a pas de vote.", chemin: R + "renovation-maison/", lien: "La rénovation de maison" },
    { q: "Quel budget pour rénover une cage d’escalier ?", r: "Le nombre d’étages, l’état des murs et l’accès au vide central font le prix. Dites-nous combien l’immeuble veut y mettre. Nous préparons deux versions, avec le montant par lot, et nous les ajustons avec le conseil syndical." },
  ],
});

export const suite: Contenu["suite"] = { titre: "Autour de l’escalier", texte: "Les métiers qui s’y croisent, le reste de l’immeuble et nos quartiers." };
export const cheminsVoisins = [
  I, PEINTURE + "peinture-interieure/", PEINTURE + "peinture-boiseries-moulures/", ELEC + "eclairage-spots-led/", SOLS + "parquet/poncage-parquet/", A + "renovation-appartement-haussmannien/", X + "ravalement-facade/", R,
  Z + "paris-5/", Z + "paris-6/", Z + "paris-12/", Z + "paris-13/",
];
