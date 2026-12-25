import { typo } from "@/lib/typo";
import type { Question } from "@/components/Questions";

const B = "/renovation-interieure/renovation-salle-de-bain/";
export const chemin = B;

export const meta = {
  titre: "Rénovation de salle de bain à Paris et Île-de-France | Mosa Renov",
  description:
    "Rénovation de salle de bain à Paris et en Île-de-France, en deux à trois semaines : douche, étanchéité, carrelage. Devis gratuit, adapté à votre budget.",
};

export const entree = typo({
  titre: "Rénovation de salle\u00a0de\u00a0bain à Paris et en Île-de-France",
  texte: "Dépose, plomberie, étanchéité, carrelage, meubles : une seule équipe, dans le bon ordre. Vous retrouvez une pièce qui marche aussi bien qu’elle se regarde.",
  alt: "Salle de bain rénovée : douche en marbre blanc, robinetterie noire, miroir ovale et meuble vasque en bois",
});

export const bref = typo({
  texte:
    "À Paris, la rénovation complète d’une salle de bain de 5 m² demande deux à trois semaines de travaux. Le carrelage fait la différence à l’œil. L’étanchéité, elle, fait la différence chez le voisin du dessous.",
  reperes: [
    ["Budget", "Vous donnez le vôtre, nous proposons autour"],
    ["Durée", "Deux à trois semaines sur place, une fois les matériaux livrés"],
    ["Accord", "Aucun si l’on garde les mêmes évacuations, un vote dès qu’on touche à une colonne commune"],
    ["Minimum", "80 cm sur 80 pour une douche, 60 cm de passage devant la vasque"],
  ] as [string, string][],
});

export const couches = typo({
  titre: "Une douche, couche par couche",
  texte: "On choisit un carrelage en dix minutes. Ce qui se trouve derrière décide si la douche tiendra dix ans. Faites défiler pour la construire.",
  etapes: [
    { court: "Ossature", titre: "On ouvre, et on regarde", texte: "Tout est déposé jusqu’au support. C’est le moment de vérifier si le plancher est en béton ou en bois, s’il est de niveau et s’il a déjà pris l’eau. Le reste du chantier en dépend.", liens: ["/metiers/maconnerie/demolition-curage/"] },
    { court: "Réseaux", titre: "Les tuyaux passent en premier", texte: "Arrivées d’eau neuves et évacuation en pente vers la colonne, d’un à trois centimètres par mètre. Le réseau est mis en pression et contrôlé avant que l’on referme quoi que ce soit.", liens: ["/metiers/plomberie-chauffage/plomberie-renovation/"] },
    { court: "Supports", titre: "Des plaques qui ne craignent pas l’eau", texte: "Les murs reçoivent des plaques hydrofuges et le sol un receveur dont la pente est déjà formée. Si le plancher est trop mince pour une douche à fleur de sol, un receveur extra-plat ne demande que quelques centimètres.", liens: ["/metiers/platrerie-placo/cloison-placo/"] },
    { court: "Étanchéité", titre: "La couche qu’on ne verra plus", texte: "Le carrelage et ses joints ne sont pas étanches. Une résine en deux passes l’est, avec des bandes dans les angles et autour de la bonde. Elle sèche douze à vingt-quatre heures entre les couches, et ce délai ne se négocie pas.", liens: [B + "douche-italienne/"] },
    { court: "Carrelage", titre: "Le calepinage, puis la colle", texte: "On dessine d’abord où tombent les coupes, pour qu’aucune tranche de deux centimètres ne se retrouve en face de la porte. Des petits carreaux au sol, parce qu’ils suivent la pente et accrochent mieux le pied.", liens: ["/metiers/sols/carrelage/carrelage-salle-de-bain/"] },
    { court: "Finitions", titre: "Et l’eau coule", texte: "Robinetterie, paroi en verre, joints souples dans les angles. On laisse couler longtemps, on regarde la pente travailler, puis on vérifie que tout est sec là où ça doit l’être.", liens: [B + "salle-de-bain-cle-en-main/"] },
  ],
});

export const plan = typo({
  titre: "Qu’est-ce qui tient dans la vôtre ?",
  texte: "Donnez vos deux dimensions. Le plan se redessine à l’échelle et vous dit ce qui passe, avec le dégagement qu’il faut pour vivre dedans.",
  note: "Repères de calcul : douche de 80 cm au moins, 60 cm libres devant les appareils, 20 cm de chaque côté des WC. Une gaine, un radiateur ou une fenêtre peuvent changer le résultat, la visite sert à cela.",
});

export const choisir = typo({
  titre: "Les trois questions qu’on vous posera",
  liste: [
    { nom: "Douche ou baignoire ?", texte: "La douche libère un mètre carré et se passe de rebord à enjamber. La baignoire garde son intérêt avec des enfants, ou si c’est la seule du logement et que vous pensez revendre.", chemin: B + "remplacement-baignoire-par-douche/", lien: "Remplacer la baignoire par une douche" },
    { nom: "De plain-pied ou avec receveur ?", texte: "La douche à l’italienne demande de la hauteur sous le sol pour la pente et la bonde. Sur une dalle mince ou un plancher en bois, le receveur extra-plat fait presque le même effet sans prendre de risque.", chemin: B + "douche-italienne/", lien: "La douche à l’italienne" },
    { nom: "WC posés ou suspendus ?", texte: "Suspendus, le sol se nettoie d’un geste et la chasse disparaît dans un coffrage d’une vingtaine de centimètres. Ce coffrage prend un peu de place, mais il offre une tablette.", chemin: B + "pose-wc-suspendu/", lien: "Les WC suspendus" },
  ],
  alt: "Douche de plain-pied avec paroi en verre, robinetterie en laiton, niche murale et caniveau au sol",
});

export const budget = typo({
  titre: "Une salle de bain dans votre budget",
  texte: "Tous les métiers passent sur quelques mètres carrés. C’est là que les bons choix se sentent le plus sur la facture.",
  postes: [
    { nom: "Plomberie et étanchéité", note: "On garde la douche et la vasque près des arrivées d’eau. L’étanchéité, elle, ne se négocie pas." },
    { nom: "Douche", note: "Un receveur extra-plat demande moins d’heures qu’un sol carrelé en pente.", chemin: "/prix/douche-a-l-italienne/" },
    { nom: "Baignoire remplacée par une douche", note: "On repart de l’évacuation de la baignoire et l’on ne touche qu’aux murs concernés.", chemin: "/prix/remplacement-baignoire-par-douche/" },
    { nom: "Carrelage", note: "Un beau carreau derrière la douche, une peinture pour pièce humide ailleurs.", chemin: "/prix/pose-carrelage/" },
    { nom: "Meuble vasque", note: "Un meuble standard bien choisi, avec un robinet et un miroir qui changent tout." },
    { nom: "WC", note: "À la même place, la pose est rapide. Un WC récent peut aussi rester.", chemin: "/prix/pose-wc-suspendu/" },
    { nom: "Électricité et ventilation", note: "On regroupe les points lumineux et l’on garde le tableau s’il est aux normes." },
  ],
});

/** Planning type, quinze jours ouvrés. */
export const agenda = typo({
  titre: "Trois semaines, jour par jour",
  texte: "Un exemple pour 5 m² entièrement refaits dans un immeuble ancien. Prévoyez une autre douche entre le premier lundi et le dernier jeudi.",
  legende: { bruit: "Bruyant", sec: "Ça sèche", eau: "L’eau revient" },
  semaines: [
    [
      { t: "Protections, puis dépose", e: "bruit" }, { t: "Dépose et évacuation", e: "bruit" }, { t: "Évacuations en pente" }, { t: "Arrivées d’eau, mise en pression" }, { t: "Électricité et ventilation" },
    ],
    [
      { t: "Plaques hydrofuges" }, { t: "Receveur et bandes d’angle" }, { t: "Résine, deux passes", e: "sec" }, { t: "Séchage et essai d’eau", e: "sec" }, { t: "Carrelage des murs", e: "bruit" },
    ],
    [
      { t: "Carrelage du sol" }, { t: "Joints", e: "sec" }, { t: "Peinture du plafond" }, { t: "Meuble, WC, robinetterie", e: "eau" }, { t: "Paroi, silicone, réception" },
    ],
  ] as { t: string; e?: "bruit" | "sec" | "eau" }[][],
});

export const volumes = typo({
  titre: "Où met-on les prises ?",
  texte: "L’eau et l’électricité se partagent la pièce selon la norme NF C 15-100. Elle découpe l’espace autour de la douche en volumes, et chacun a ses interdits.",
  liste: [
    { id: "0", nom: "Dans le receveur", texte: "Rien d’électrique, sauf un éclairage en très basse tension de 12 volts prévu pour cela." },
    { id: "1", nom: "Au-dessus, jusqu’à 2,25 m", texte: "Toujours pas de prise ni d’interrupteur. Un spot en 12 volts, avec son transformateur à l’extérieur." },
    { id: "2", nom: "Les 60 cm autour", texte: "Un luminaire ou un sèche-serviettes de classe II, et la prise rasoir. Pas de prise ordinaire." },
    { id: "hors", nom: "Au-delà", texte: "Les prises, l’interrupteur et le lave-linge sont ici. L’ensemble est protégé par un différentiel de 30 mA." },
  ],
  sources: [
    { nom: "Schneider Electric", url: "https://www.se.com/fr/fr/work/support/local/reglementation/norme-nfc15-100/salle-de-bain/" },
    { nom: "Legrand", url: "https://www.legrand.fr/questions-frequentes/quelle-est-la-norme-nf-c-15-100-pour-la-salle-de-bain-en-2026" },
  ],
});

export const faq = typo({
  titre: "Vos questions sur la salle de bain",
  liste: [
    { q: "Combien coûte la rénovation d’une salle de bain à Paris ?", r: "Le prix tient à trois choses : l’état de la plomberie, le choix du carrelage et de la robinetterie, et le fait de déplacer ou non les évacuations. La surface compte moins qu’on ne croit. Donnez-nous votre budget, nous vous disons ce qu’il permet et nous cherchons ensemble où économiser.", chemin: "/prix/renovation-salle-de-bain/", lien: "Ce qui fait bouger le prix" },
    { q: "Combien de temps durent les travaux ?", r: "Deux à trois semaines sur place pour une rénovation complète. Le délai qui compte est celui d’avant : un carrelage, une paroi ou un meuble sur mesure peuvent demander plusieurs semaines. On ne commence à casser que lorsque tout est livré." },
    { q: "Peut-on remplacer une baignoire par une douche sans autorisation ?", r: "Oui, tant que l’on garde l’évacuation existante et que l’on ne touche pas à une colonne commune. Sinon, il faut un vote en assemblée générale. Pensez aussi au bruit : le nouveau sol ne doit pas isoler moins bien que l’ancien.", chemin: B + "remplacement-baignoire-par-douche/", lien: "Baignoire ou douche" },
    { q: "La douche à l’italienne est-elle possible en appartement ?", r: "Souvent, à condition d’avoir assez de hauteur sous le sol pour la pente et la bonde, et un plancher qui ne bouge pas. Sur un plancher en bois, on ajoute une natte d’étanchéité, ou l’on choisit un receveur extra-plat.", chemin: B + "douche-italienne/", lien: "Les conditions à réunir" },
    { q: "Faut-il garder le carrelage existant ?", r: "On peut carreler par-dessus si l’ancien sonne plein et si la hauteur le permet. Dans la zone de douche, nous préférons déposer : c’est la seule façon de voir le support et de refaire l’étanchéité.", chemin: "/metiers/sols/carrelage/carrelage-salle-de-bain/", lien: "Carrelage et faïence" },
    { q: "Existe-t-il une aide pour installer une douche de plain-pied ?", r: "Oui, MaPrimeAdapt’. Elle paie 50 ou 70 % des travaux, dans la limite de 22 000 € hors taxes, pour les ménages modestes à partir de 70 ans, ou plus tôt en cas de perte d’autonomie ou de handicap. La demande se dépose avant de signer le devis.", chemin: B + "salle-de-bain-cle-en-main/", lien: "La salle de bain clé en main" },
    { q: "Quel taux de TVA s’applique ?", r: "10 % sur la fourniture et la pose si le logement a plus de deux ans. Si vous achetez vous-même le carrelage ou la robinetterie, vous les payez avec une TVA à 20 %. Cela vaut la peine de comparer les deux." },
  ] as Question[],
});

export const suite = typo({ titre: "Pour aller plus loin" });
