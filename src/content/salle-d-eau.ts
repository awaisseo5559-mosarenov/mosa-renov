import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Entete, Reperes, Tableau } from "@/components/Service";
import { B, BOIS, EAU, I, P, PEINTURE, PLACO, R, SOLS, Z } from "@/content/liens";

export const chemin = B + "renovation-salle-d-eau-wc/";

export const meta: Contenu["meta"] = {
  titre: "Rénovation de WC et salle d’eau à Paris, 1 à 4 m² | Mosa Renov",
  description:
    "Rénovation de WC et de salle d’eau à Paris et en Île-de-France : plans de 1 à 4 m², lave-mains, sous pente, PMR. Devis gratuit, adapté à votre budget.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Salle d’eau et WC",
  titre: "Rénovation de WC et de salle d’eau",
  texte: "Deux mètres carrés mal pensés gâchent une journée. Bien dessinés, ils se font oublier. Les petites pièces sont notre exercice préféré.",
  ancre: "#plans",
  lien: "Voir les plans à l’échelle",
  photo: "petite-salle-d-eau-blanche",
  alt: "Petite salle d’eau blanche avec lavabo, miroir, fenêtre et plantes suspendues",
});

export const bref: Bref = typo({
  texte:
    "La rénovation de WC prend deux à quatre jours, celle d’une salle d’eau de 3 m² une à deux semaines. Une salle d’eau a une douche, une salle de bain a une baignoire : c’est la seule différence. Dans ces surfaces, dix centimètres comptent. On commence donc par la porte et par l’évacuation.",
  reperes: [
    ["WC", "Deux à quatre jours, peinture comprise"],
    ["Salle d’eau", "Une à deux semaines pour 2 à 4 m²"],
    ["Le minimum", "Une douche et un lavabo tiennent dans 2 m²"],
    ["Budget", "Une petite pièce, donc vite abordable"],
  ],
});

export type Meuble = { id: string; nom: string; x: number; y: number; l: number; h: number };
export type PlanEau = { id: string; nom: string; l: number; h: number; porte: { cote: "bas" | "droite"; a: number; l: number; coulisse?: boolean }; meubles: Meuble[]; titre: string; texte: string };
export const plans: Entete & { liste: PlanEau[] } = typo({
  titre: "Six plans qui marchent",
  texte: "Tous sont dessinés à la même échelle. Trouvez celui qui ressemble à votre pièce.",
  note: "Cotes en centimètres, murs finis. Pour les personnes à mobilité réduite, nous prévoyons un espace libre de 80 × 130 cm à côté de la cuvette.",
  liste: [
    { id: "wc", nom: "WC, 1 m²", l: 90, h: 130, porte: { cote: "bas", a: 10, l: 70 }, titre: "Le WC seul", texte: "Quatre-vingt-dix centimètres de large sont confortables, quatre-vingts suffisent. La porte s’ouvre vers l’extérieur, toujours.", meubles: [{ id: "wc", nom: "WC", x: 26, y: 0, l: 38, h: 70 }] },
    { id: "lave", nom: "WC et lave-mains", l: 90, h: 160, porte: { cote: "bas", a: 10, l: 70 }, titre: "Avec un lave-mains", texte: "Posé sur le côté, il ne prend que vingt-deux centimètres. L’eau passe derrière l’habillage du WC suspendu.", meubles: [{ id: "wc", nom: "WC", x: 26, y: 0, l: 38, h: 70 }, { id: "eau", nom: "", x: 0, y: 88, l: 22, h: 40 }] },
    { id: "deux", nom: "Salle d’eau, 2 m²", l: 110, h: 185, porte: { cote: "bas", a: 24, l: 63, coulisse: true }, titre: "Deux mètres carrés", texte: "Une douche de 110 × 80 au fond, un lavabo étroit, une porte coulissante. On se lave sans se cogner.", meubles: [{ id: "bain", nom: "Douche", x: 0, y: 0, l: 110, h: 80 }, { id: "eau", nom: "Vasque", x: 0, y: 92, l: 36, h: 60 }] },
    { id: "trois", nom: "En longueur, 3 m²", l: 120, h: 250, porte: { cote: "bas", a: 48, l: 63 }, titre: "Tout en longueur", texte: "La douche prend toute la largeur au fond et allonge la pièce. Vasque et WC s’alignent du même côté, le passage reste droit.", meubles: [{ id: "bain", nom: "Douche", x: 0, y: 0, l: 120, h: 90 }, { id: "wc", nom: "WC", x: 0, y: 108, l: 54, h: 38 }, { id: "eau", nom: "Vasque", x: 0, y: 164, l: 42, h: 70 }] },
    { id: "pente", nom: "Sous pente, 4 m²", l: 210, h: 190, porte: { cote: "droite", a: 100, l: 73 }, titre: "Sous la pente du toit", texte: "Le WC va sous la partie basse, car on s’y assoit. La douche et le miroir gardent la hauteur. Il faut deux mètres au-dessus de la tête, pas plus.", meubles: [{ id: "bain", nom: "Douche", x: 120, y: 0, l: 90, h: 90 }, { id: "wc", nom: "WC", x: 0, y: 24, l: 54, h: 38 }, { id: "eau", nom: "Vasque", x: 40, y: 144, l: 80, h: 46 }] },
    { id: "pmr", nom: "Accessible, 4,5 m²", l: 215, h: 210, porte: { cote: "droite", a: 108, l: 93 }, titre: "Une salle d’eau accessible", texte: "Douche de plain-pied, place pour un fauteuil à côté du WC, passage de 90. Pensée ainsi, elle est simplement agréable pour tout le monde.", meubles: [{ id: "bain", nom: "Douche", x: 0, y: 0, l: 120, h: 90 }, { id: "wc", nom: "WC", x: 0, y: 145, l: 54, h: 38 }, { id: "eau", nom: "Vasque", x: 135, y: 0, l: 80, h: 50 }] },
  ],
});

export const avant: Tableau = typo({
  titre: "Rénover des WC : avant, après",
  texte: "Une pièce d’un mètre carré se refait entièrement en quelques jours. C’est le meilleur rapport entre l’effort et le plaisir.",
  colonnes: ["Élément", "Avant", "Après"],
  lignes: [
    { nom: "La cuvette", a: "Posée au sol, réservoir bruyant", b: "Suspendue, réservoir caché, sol dégagé", chemin: B + "pose-wc-suspendu/" },
    { nom: "Les murs", a: "Crépi, tuyaux peints", b: "Un papier fort ou une couleur profonde, tuyaux habillés", chemin: PEINTURE + "pose-papier-peint/" },
    { nom: "Le sol", a: "Vinyle décollé", b: "Deux mètres carrés d’un carreau que l’on n’oserait pas ailleurs", chemin: SOLS + "carrelage/" },
    { nom: "La lumière", a: "Une ampoule au plafond", b: "Une applique et un détecteur, pour la nuit", chemin: "/metiers/electricite/eclairage-spots-led/" },
    { nom: "Le rangement", a: "Des rouleaux par terre", b: "Un placard au-dessus du bâti, jusqu’au plafond", chemin: BOIS + "placards-bibliotheques/" },
    { nom: "L’eau", a: "La vasque est dans une autre pièce", b: "Un lave-mains étroit, alimenté derrière le WC", chemin: EAU + "plomberie-renovation/" },
  ],
});

export const creer: Reperes = typo({
  titre: "Créer un WC ou une salle d’eau là où il n’y en a pas",
  texte: "Un deuxième WC change la vie d’une famille. Tout dépend de la distance jusqu’à la colonne.",
  sources: [{ nom: "Ville de Paris, WC broyeur", url: "https://www.paris.fr/pages/installer-un-wc-broyeur-dans-votre-logement-27225" }],
  liste: [
    { nom: "Près de la colonne", valeur: "Facile", texte: "Un tuyau de 100 mm avec un à trois centimètres de pente par mètre. Sous trois mètres, il se cache presque toujours dans un socle ou un placard." },
    { nom: "Loin de la colonne", valeur: "Possible", texte: "On surélève le sol, ou l’on change de pièce. Le raccordement à une colonne commune se vote.", chemin: I, lien: "Travaux en copropriété" },
    { nom: "Le WC broyeur", valeur: "Très encadré", texte: "Interdit s’il existe déjà un WC ou si un modèle classique peut être posé. Il faut l’accord de la copropriété, un raccordement direct à la colonne et une isolation contre le bruit." },
    { nom: "Sous l’escalier", valeur: "Bonne idée", texte: "La cuvette sous la partie basse, la porte du côté haut. Il faut environ 1,90 m là où l’on se tient debout." },
    { nom: "L’air", valeur: "Obligatoire", texte: "Sans fenêtre, une extraction est indispensable. On la raccorde à la ventilation de l’immeuble ou à une sortie propre, jamais dans les combles." },
  ],
});

export const budget: Budget = typo({
  titre: "Petite pièce, petit budget, vrai résultat",
  texte: "Peu de mètres carrés, donc peu de matière. On peut se faire plaisir sur un détail et rester raisonnable sur le reste.",
  postes: [
    { nom: "L’évacuation", note: "Garder le WC à sa place. C’est la règle qui fait économiser le plus.", chemin: EAU },
    { nom: "Le carrelage", note: "Les fins de série suffisent pour deux mètres carrés. On trouve de très beaux carreaux à prix doux.", chemin: SOLS + "carrelage/" },
    { nom: "Les murs", note: "Peinture ou papier partout, carrelage seulement autour du lavabo et dans la douche.", chemin: PEINTURE },
    { nom: "La douche", note: "Un receveur standard et une vitre fixe. La taille standard évite la découpe.", chemin: B + "remplacement-baignoire-par-douche/" },
    { nom: "La porte", note: "Inverser le sens d’ouverture coûte peu et rend plus de place qu’une cloison déplacée.", chemin: BOIS + "portes/" },
    { nom: "Deux pièces ensemble", note: "WC et salle d’eau refaits en même temps : un seul déplacement par métier." },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur les WC et la salle d’eau",
  liste: [
    { q: "Quelle est la différence entre une salle d’eau et une salle de bain ?", r: "La salle d’eau a une douche, la salle de bain a une baignoire. C’est le vocabulaire des annonces immobilières, et il compte au moment de vendre. Les travaux, eux, se ressemblent beaucoup.", chemin: B, lien: "La salle de bain" },
    { q: "Quelle surface minimum pour une salle d’eau ?", r: "Deux mètres carrés suffisent pour une douche et un lavabo, trois pour ajouter un WC. En dessous, la porte devient le problème principal : on la fait coulisser." },
    { q: "Comment aménager des WC étroits ?", r: "On choisit une cuvette compacte de 48 cm, on garde les murs clairs sur les côtés et une couleur forte au fond. Le lave-mains se pose en angle ou au-dessus du réservoir. À partir de 80 cm de large, on est à l’aise." },
    { q: "Comment installer un lave-mains dans les WC ?", r: "L’eau froide est déjà là, pour la chasse. On ajoute une évacuation qui rejoint celle du WC. Avec un bâti-support, tous les tuyaux passent derrière l’habillage.", chemin: B + "pose-wc-suspendu/", lien: "Le WC suspendu" },
    { q: "Peut-on mettre une salle d’eau sous une pente ?", r: "Oui. La douche et le miroir vont sous la partie haute, le WC et les rangements sous la partie basse. Il faut environ deux mètres au-dessus du receveur pour se laver debout." },
    { q: "Les WC peuvent-ils donner dans la cuisine ?", r: "Un logement décent doit avoir un WC séparé de la cuisine et de la pièce où l’on mange. Une vraie cloison et une porte sont donc nécessaires.", chemin: PLACO + "cloison-placo/", lien: "Créer une cloison" },
    { q: "Combien coûte la rénovation de WC ?", r: "Le choix entre une cuvette posée et un modèle suspendu pèse le plus, puis l’habillage des murs. Comme la pièce est petite, le total reste raisonnable. Donnez-nous votre budget, nous composons avec.", chemin: P + "pose-wc-suspendu/", lien: "Ce qui fait bouger le prix" },
  ],
});

export const suite: Contenu["suite"] = { titre: "Pages utiles", texte: "Pour équiper une petite pièce d’eau, et les quartiers où elles sont fréquentes." };
export const cheminsVoisins = [
  B + "pose-wc-suspendu/", B + "remplacement-baignoire-par-douche/", B + "douche-italienne/", B + "salle-de-bain-cle-en-main/", R + "renovation-appartement-paris/renovation-studio-paris/", B, EAU, R,
  Z + "paris-3/", Z + "paris-10/", Z + "paris-18/", Z + "paris-20/",
];
