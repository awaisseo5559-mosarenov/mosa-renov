import { typo } from "@/lib/typo";
import type { Accord, Bref, Budget, LienListe } from "@/components/Blocs";
import type { Question } from "@/components/Questions";

const X = "/renovation-exterieure/";
const M = "/metiers/";
export const chemin = "/renovation-interieure/renovation-maison/";

export const meta = {
  titre: "Rénovation de maison à Paris et en Île-de-France | Mosa Renov",
  description:
    "Rénovation de maison à Paris et en Île-de-France : par quoi commencer, permis, aides. Meulière, pavillon, maison ancienne. Un devis construit autour de votre budget.",
};

export const entree = typo({
  titre: "Rénovation de maison à Paris et en Île-de-France",
  texte: "Meulière, pavillon des années 30, maison des années 70 : nous rénovons de la toiture à la cuisine, avec un seul devis et dans l’ordre qui évite de refaire deux fois.",
  alt: "Maison ancienne en brique rénovée, reliée à sa dépendance par une extension vitrée, avec jardin et terrasse en pierre",
});

export const bref: Bref = typo({
  texte:
    "La rénovation complète d’une maison en Île-de-France prend trois à six mois, et jusqu’à neuf si la structure ou la toiture sont à reprendre. On commence toujours par ce qui protège de l’eau, puis par ce qui garde la chaleur. Dans cet ordre, une maison se rénove aussi par étapes, au rythme de votre budget.",
  reperes: [
    ["Budget", "En une fois ou par étapes, avec les aides déduites"],
    ["Durée", "Quatre à neuf mois pour une rénovation lourde"],
    ["Mairie", "Une déclaration préalable dès que l’extérieur change"],
    ["Imprévus", "10 à 15 % à garder de côté, 20 % avant 1950"],
  ],
});

export const ordre = typo({
  titre: "Rénovation de maison : par quoi commencer ?",
  texte: "De haut en bas, et de l’extérieur vers l’intérieur. Faites défiler pour suivre le chantier, et voir la chaleur rester dans la maison.",
  etapes: [
    { court: "Constat", titre: "On regarde par où elle fuit", texte: "Une maison d’avant 1974 jamais isolée perd sa chaleur de tous les côtés, et d’abord par le haut. On inspecte la charpente, les murs, les réseaux et la cave avant de choisir un carrelage.", liens: [M + "renovation-energetique/"] },
    { court: "Toiture", titre: "Le toit passe en premier", texte: "Tuiles, zinc, gouttières, et l’isolant tant que tout est ouvert. C’est le poste qui fait gagner le plus, et celui qui protège tous les autres. Rien de neuf ne se pose sous un toit qui goutte.", liens: [X + "toiture/renovation-toiture/", "/extension-maison/amenagement-combles/"] },
    { court: "Murs", titre: "Des murs secs, puis isolés", texte: "On traite l’humidité, on ouvre les murs porteurs, on consolide. L’isolant vient ensuite, dehors ou dedans. Sur la pierre et la brique anciennes, il doit laisser passer la vapeur d’eau.", liens: [M + "maconnerie/traitement-humidite/", X + "ravalement-facade/"] },
    { court: "Fenêtres", titre: "La maison se referme", texte: "Fenêtres, porte d’entrée, volets. Une fois la maison étanche à l’air, elle a besoin d’une vraie ventilation, sinon l’humidité reste dedans avec vous.", liens: [M + "menuiserie/fenetres/"] },
    { court: "Réseaux", titre: "Le chauffage après l’isolation", texte: "Une maison isolée demande une machine plus petite. Pompe à chaleur, eau, électricité et ventilation passent maintenant, pendant que les cloisons sont ouvertes. On isole aussi le plafond de la cave.", liens: [M + "plomberie-chauffage/pompe-a-chaleur/", M + "electricite/renovation-electrique/"] },
    { court: "Intérieur", titre: "Et l’on s’installe", texte: "Cloisons fermées, sols, salle de bain, cuisine, peinture. C’est la partie que l’on attend depuis le début, et elle se passe bien parce que tout le reste est fait.", liens: ["/renovation-interieure/renovation-cuisine/", "/renovation-interieure/renovation-salle-de-bain/"] },
  ],
  note: "Parts de chaleur perdue par une maison d’avant 1974 non isolée. Source : ",
  sources: [{ nom: "ADEME, guide Isoler sa maison", url: "https://www.ledepartement66.fr/wp-content/uploads/2019/08/guide-pratique-isoler-sa-maison.pdf" }],
});

export type Epoque = { id: "meuliere" | "pavillon" | "trente" | "recente"; nom: string; quand: string; texte: string; debut: string };
export const epoques = typo({
  titre: "Quel âge a votre maison ?",
  texte: "L’année de construction en dit plus long que la surface. Elle annonce les matériaux, les surprises et le premier geste à faire.",
  liste: [
    { id: "meuliere", nom: "La meulière", quand: "Vers 1880 à 1930", texte: "De beaux murs en pierre, des planchers en bois, peu ou pas d’isolation. La cave respire, et il faut que cela dure.", debut: "Toiture, puis humidité" },
    { id: "pavillon", nom: "Le pavillon de brique", quand: "Années 30 à 50", texte: "Petites pièces, escalier raide, murs minces. C’est la maison qui gagne le plus à ouvrir le rez-de-chaussée sur le jardin.", debut: "Murs porteurs, puis isolation" },
    { id: "trente", nom: "La maison des années 60 et 70", quand: "Avant les premières règles d’isolation", texte: "Béton, parpaing, grandes baies en simple vitrage. La structure est saine, l’enveloppe ne vaut rien. Attention à l’amiante dans les colles, les dalles et les toitures.", debut: "Isolation par l’extérieur" },
    { id: "recente", nom: "La maison des années 80 à 2000", quand: "Déjà un peu isolée", texte: "Le plan convient souvent, le décor a vieilli. Les fenêtres, la ventilation et le chauffage arrivent en fin de vie en même temps.", debut: "Fenêtres et chauffage" },
  ] as Epoque[],
});

export const ancienne = typo({
  titre: "Ce qu’une maison ancienne vous cache",
  texte: "Rénover une maison ancienne, c’est accepter de ne pas tout savoir le premier jour. On cherche ces quatre choses avant d’établir le devis.",
  alt: "Intérieur d’une maison ancienne en travaux : murs en pierre, charpente apparente et échafaudage près de la fenêtre",
  liste: [
    { nom: "L’eau qui monte par les murs", texte: "Un enduit au ciment sur une vieille pierre enferme l’humidité. On le retire, on laisse sécher, on refait à la chaux. Cela demande des semaines, pas des produits miracles.", chemin: M + "maconnerie/traitement-humidite/", lien: "Traiter l’humidité" },
    { nom: "Les bois fatigués", texte: "Une solive encastrée dans un mur humide finit par pourrir au bout, là où personne ne regarde. On sonde au poinçon avant de poser un sol neuf.", chemin: X + "toiture/", lien: "Charpente et toiture" },
    { nom: "Les murs qui portent", texte: "Dans un pavillon, des cloisons minces portent parfois un morceau de plancher. Une étude de structure fixe la poutre, les poteaux et l’ordre des étais.", chemin: M + "maconnerie/ouverture-mur-porteur/", lien: "Ouvrir un mur porteur" },
    { nom: "L’amiante et le plomb", texte: "Le plomb concerne les peintures d’avant 1949, l’amiante les matériaux posés avant juillet 1997. Le diagnostic se fait avant de casser, parce qu’après il est trop tard.", chemin: M + "maconnerie/demolition-curage/", lien: "Dépose et curage" },
  ] as LienListe[],
});

export const budget: Budget = typo({
  titre: "Une maison rénovée à votre rythme",
  texte: "Tout n’a pas besoin d’être fait la même année. Voici comment alléger chaque poste, et ce qu’il vaut mieux ne pas repousser.",
  postes: [
    { nom: "Toiture", note: "Des tuiles saines se gardent. On change les mauvaises et l’on reprend les points d’eau.", chemin: X + "toiture/renovation-toiture/" },
    { nom: "Isolation", note: "Les combles d’abord : c’est le geste le moins cher et celui qui se sent le plus.", chemin: M + "platrerie-placo/doublage-isolation-interieure/" },
    { nom: "Façade", note: "Si le ravalement est à faire, l’isolation extérieure se pose avec le même échafaudage.", chemin: X + "ravalement-facade/isolation-exterieure-ite/" },
    { nom: "Fenêtres", note: "On commence par les pièces froides et le côté rue. Certaines menuiseries anciennes acceptent un nouveau vitrage.", chemin: M + "menuiserie/fenetres/" },
    { nom: "Électricité", note: "Le tableau et la terre d’abord. Les circuits sains restent.", chemin: "/prix/renovation-electrique-maison/" },
    { nom: "Chauffage", note: "Une maison isolée se contente d’un appareil plus petit. On attend donc la fin de l’isolation.", chemin: M + "plomberie-chauffage/pompe-a-chaleur/" },
    { nom: "Intérieur", note: "Pièce par pièce, pendant que vous habitez le reste.", chemin: "/renovation-interieure/" },
  ],
});

export const mairie = typo({
  titre: "Faut-il un permis de construire ?",
  texte: "À l’intérieur, vous êtes chez vous. Dès que la maison change d’aspect ou de surface, la mairie a son mot à dire.",
  lignes: [
    { travaux: "Refaire l’intérieur, les réseaux, les sols", accord: "Aucun", note: "Y compris un mur porteur dans une maison individuelle. L’étude de structure reste indispensable." },
    { travaux: "Changer les fenêtres, la porte ou les volets", accord: "Déclaration préalable", note: "Dès que l’aspect change. La réponse arrive en un mois.", chemin: M + "menuiserie/fenetres/" },
    { travaux: "Refaire la toiture ou poser une fenêtre de toit", accord: "Déclaration préalable", note: "La mairie peut imposer la couleur et la forme des tuiles.", chemin: X + "toiture/" },
    { travaux: "Isoler par l’extérieur, ravaler", accord: "Déclaration préalable", note: "Près d’un monument historique, l’architecte des Bâtiments de France donne aussi son avis.", chemin: X + "ravalement-facade/" },
    { travaux: "Transformer le garage en pièce", accord: "Déclaration préalable", note: "Vérifiez le nombre de places de stationnement exigé par le PLU.", chemin: "/extension-maison/transformation-garage/" },
    { travaux: "Agrandir ou surélever", accord: "Selon la surface", note: "Au-delà de 20 m², c’est un permis. En zone urbaine couverte par un PLU, une déclaration suffit en général jusqu’à 40 m². L’instruction du permis dure deux mois.", chemin: "/extension-maison/permis-de-construire/" },
    { travaux: "Dépasser 150 m² au total", accord: "Permis et architecte", note: "Au-delà de 150 m² de surface de plancher, les plans doivent être signés par un architecte." },
  ] as Accord[],
  sources: [
    { nom: "Service-Public, déclaration préalable", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F17578" },
    { nom: "Service-Public, permis de construire", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1986" },
    { nom: "PAP, extension jusqu’à 40 m²", url: "https://www.pap.fr/patrimoine/renover-ameliorer/extension-jusqua-40-m-pas-besoin-de-permis-de-construire/a24235" },
  ],
});

export const aides = typo({
  titre: "Les aides de l’État pour une maison",
  texte: "MaPrimeRénov’ finance une rénovation d’ampleur, celle qui fait gagner au moins deux classes au diagnostic énergie.",
  taux: [
    { v: "80 %", nom: "Revenus très modestes", texte: "Le taux le plus élevé, sur le montant hors taxes des travaux." },
    { v: "60 %", nom: "Revenus modestes", texte: "Même dossier, mêmes travaux. Seul le revenu fiscal change." },
    { v: "45 %", nom: "Revenus intermédiaires", texte: "Les plafonds de revenus sont plus hauts en Île-de-France qu’ailleurs." },
    { v: "10 %", nom: "Revenus supérieurs", texte: "La TVA à 5,5 % sur les travaux d’énergie s’ajoute dans tous les cas." },
  ],
  note: "Taux appliqués à 30 000 € de travaux hors taxes pour deux classes gagnées, 40 000 € pour trois ou plus. Le logement doit avoir plus de 15 ans, être classé E, F ou G, et les entreprises doivent être certifiées RGE. Le rendez-vous avec un conseiller France Rénov’ est gratuit et obligatoire avant de commencer. Vérifié en décembre 2026 : ",
  sources: [{ nom: "Service-Public, MaPrimeRénov’", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F35083" }],
});

export const faq = typo({
  titre: "Vos questions sur la rénovation de maison",
  liste: [
    { q: "Combien coûte la rénovation d’une maison de 100 m² en Île-de-France ?", r: "Tout dépend de la toiture, de l’isolation et des réseaux. Une maison saine se rafraîchit pour un budget modeste, une maison qui prend l’eau demande davantage. Dites-nous ce que vous pouvez investir cette année : nous proposons un ordre de travaux, les aides possibles, et le prix se discute.", chemin: "/prix/renovation-maison/", lien: "Ce qui fait bouger le prix" },
    { q: "Par quoi commencer pour rénover une maison ancienne ?", r: "Par la toiture et l’humidité, toujours. Ensuite la structure, les façades et les fenêtres, puis les réseaux et le chauffage, et enfin l’intérieur. Commencer par la cuisine parce qu’elle est laide coûte cher : il faudra la démonter pour passer les tuyaux.", chemin: X + "toiture/renovation-toiture/", lien: "Rénover la toiture" },
    { q: "Peut-on habiter la maison pendant les travaux ?", r: "Oui pour un rafraîchissement ou un étage à la fois. Non pour une rénovation lourde : sans eau, sans cuisine et sans chauffage, le chantier s’allonge et tout le monde s’épuise. Prévoyez un relogement au moins pendant la démolition et les réseaux." },
    { q: "Faut-il un architecte pour rénover une maison ?", r: "Pas pour des travaux intérieurs. Il devient obligatoire quand un permis de construire porte la maison au-delà de 150 m² de surface de plancher. En dessous, un plan bien fait et une étude de structure suffisent souvent.", chemin: "/extension-maison/permis-de-construire/", lien: "Permis et déclaration" },
    { q: "Vaut-il mieux rénover ou agrandir ?", r: "Rénover d’abord ce qui existe. Ouvrir le rez-de-chaussée, aménager les combles ou transformer le garage donne souvent la pièce qui manque, pour moins cher que de construire à côté.", chemin: "/extension-maison/", lien: "Les extensions de maison" },
    { q: "Comment isoler une maison en pierre ou en meulière ?", r: "Avec des isolants qui laissent passer la vapeur d’eau, comme la fibre de bois, le chanvre ou la ouate de cellulose, et un enduit à la chaux. Un isolant étanche enferme l’humidité dans le mur. Sur une belle façade en meulière, on isole par l’intérieur.", chemin: M + "platrerie-placo/doublage-isolation-interieure/", lien: "Isoler par l’intérieur" },
    { q: "Intervenez-vous en dehors de Paris ?", r: "Oui, dans toute l’Île-de-France : Hauts-de-Seine, Seine-Saint-Denis, Val-de-Marne, Seine-et-Marne, Yvelines, Essonne et Val-d’Oise.", chemin: "/zones-intervention/", lien: "Nos zones d’intervention" },
  ] as Question[],
});

export const cheminsVoisins = [
  "/extension-maison/", "/extension-maison/amenagement-combles/", X + "toiture/", X + "ravalement-facade/", M + "renovation-energetique/", "/metiers/", "/prix/renovation-maison/",
  "/zones-intervention/hauts-de-seine-92/", "/zones-intervention/val-de-marne-94/", "/zones-intervention/seine-saint-denis-93/", "/zones-intervention/yvelines-78/", "/zones-intervention/essonne-91/", "/zones-intervention/val-d-oise-95/",
];
