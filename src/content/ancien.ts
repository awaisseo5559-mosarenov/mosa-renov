import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Illustre, Tableau } from "@/components/Service";
import { A, BOIS, EAU, ELEC, MACON, P, PEINTURE, PLACO, SOLS, X, Z } from "@/content/liens";

export const chemin = A + "renovation-appartement-ancien/";

export const meta: Contenu["meta"] = {
  titre: "Rénovation d’appartement ancien : par où commencer | Mosa Renov",
  description:
    "Rénovation d’appartement ancien à Paris et en Île-de-France : ce que cachent les murs selon l’époque, isolation, ordre des travaux. Devis selon votre budget.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Appartement ancien",
  titre: "Rénovation d’appartement ancien",
  texte: "Sols qui penchent, murs épais, fils en coton derrière les plinthes. Un appartement ancien se comprend avant de se refaire. C’est là que nous commençons.",
  ancre: "#epoque",
  lien: "De quand date le vôtre ?",
  photo: "piece-vide-parquet-ancien",
  alt: "Pièce vide d’un appartement ancien avec parquet, murs défraîchis et double fenêtre à petits carreaux",
});

export const bref: Bref = typo({
  texte:
    "La rénovation d’un appartement ancien commence par un diagnostic, pas par une couleur de peinture. On regarde dans cet ordre : l’humidité, la structure, l’électricité, l’eau, l’isolation, et enfin le décor. Comptez trois à six mois pour une remise à neuf complète, en gardant ce qui tient encore.",
  reperes: [
    ["Par où commencer", "L’eau et la structure, avant tout le reste"],
    ["Plomb", "À chercher si l’immeuble date d’avant 1949"],
    ["Amiante", "À chercher si le permis date d’avant juillet 1997"],
    ["Budget", "Réparer plutôt que remplacer, et avancer par étapes"],
  ],
});

export const epoque: Entete = typo({
  titre: "De quand date votre immeuble ?",
  texte: "Chaque époque a construit ses murs à sa façon, avec ses qualités et ses pièges. Déplacez l’année : le mur se coupe en deux et montre ce qu’il contient.",
  note: "Coupes simplifiées de façades courantes à Paris. Les immeubles ont souvent été modifiés depuis : seul un sondage donne la réponse exacte.",
});

export const deroule: Deroule = typo({
  titre: "Par où commencer une rénovation dans l’ancien",
  texte: "Repeindre un mur humide, c’est le repeindre deux fois. L’ordre fait gagner de l’argent.",
  etapes: [
    { nom: "Chercher l’eau", duree: "D’abord", texte: "Fuites, remontées, condensation. On trouve la cause et on laisse sécher. Rien d’autre ne commence avant.", chemin: MACON + "traitement-humidite/", lien: "Traiter l’humidité" },
    { nom: "Contrôler la structure", duree: "Ensuite", texte: "Planchers qui plient, linteaux fendus, murs que l’on voudrait ouvrir. Un bureau d’études donne son avis par écrit.", chemin: MACON + "ouverture-mur-porteur/", lien: "Ouvrir un mur porteur" },
    { nom: "Refaire les réseaux", duree: "Murs ouverts", texte: "Électricité et plomberie en même temps. C’est le moment où l’on regrette de ne pas avoir tout fait, ou celui où l’on est tranquille pour longtemps.", chemin: ELEC + "renovation-electrique/", lien: "Refaire l’électricité" },
    { nom: "Isoler", duree: "Avant les enduits", texte: "Fenêtres, murs sur rue, plancher. On choisit des matériaux qui laissent passer la vapeur, pour ne pas enfermer l’eau dans la pierre.", chemin: PLACO + "doublage-isolation-interieure/", lien: "Isoler par l’intérieur" },
    { nom: "Remettre droit", duree: "Puis", texte: "Sols, plafonds, cloisons. Pas toujours parfaitement : un vieux parquet a le droit de pencher un peu.", chemin: SOLS + "ragreage-chape/", lien: "Reprendre un sol" },
    { nom: "Décorer", duree: "Enfin", texte: "Peintures, papiers, luminaires. C’est la partie courte, celle que tout le monde remarque.", chemin: PEINTURE + "peinture-interieure/", lien: "La peinture intérieure" },
  ],
});

export const avantApres: Tableau = typo({
  titre: "Avant, après : ce qui change vraiment",
  texte: "Les mêmes murs, les mêmes fenêtres, une autre vie.",
  colonnes: ["Élément", "Avant", "Après"],
  lignes: [
    { nom: "Le sol", a: "Moquette collée, lames qui bougent, trous de clous", b: "Parquet d’origine refixé, poncé et verni mat", chemin: SOLS + "parquet/poncage-parquet/" },
    { nom: "Le plafond", a: "Fissures, dalles en polystyrène, ampoule seule", b: "Enduit entoilé, moulures dégagées, éclairage en plusieurs points", chemin: PEINTURE + "peinture-plafond/" },
    { nom: "Les murs", a: "Cinq papiers peints superposés", b: "Murs repris à la chaux ou au plâtre, peinture mate", chemin: PEINTURE + "enduit-lissage-murs/" },
    { nom: "Les fenêtres", a: "Simple vitrage, courant d’air, rue très présente", b: "Menuiserie refaite au même dessin, double vitrage, calme", chemin: BOIS + "fenetres/" },
    { nom: "L’électricité", a: "Trois prises, pas de terre, fusibles en porcelaine", b: "Circuits séparés, protections récentes, prises là où l’on vit", chemin: ELEC + "mise-aux-normes-electrique/" },
    { nom: "Le bruit du dessus", a: "On connaît les horaires du voisin", b: "Plafond suspendu sur fixations souples, laine dense", chemin: PLACO + "isolation-phonique/" },
  ],
});

export const isoler: Illustre = typo({
  titre: "Isoler sans abîmer",
  texte: "Un mur ancien respire. Si on l’enferme derrière un plastique, il garde l’eau et finit par pourrir les bois. Nous choisissons donc les matériaux avec lui, pas contre lui.",
  photo: "chantier-porte-ancienne",
  alt: "Appartement ancien en chantier, encadrement de porte ouvert et enduits déposés",
  liste: [
    { nom: "Les murs sur rue", texte: "Laine de bois ou chanvre, avec un enduit à la chaux. On perd six à dix centimètres le long de la façade, rien ailleurs.", chemin: PLACO + "doublage-isolation-interieure/", lien: "L’isolation par l’intérieur" },
    { nom: "Les fenêtres", texte: "Changer un simple vitrage est souvent ce qui se ressent le plus vite, au chaud comme au bruit. Le dessin doit rester celui de l’immeuble.", chemin: BOIS + "fenetres/", lien: "Remplacer les fenêtres" },
    { nom: "Le plancher", texte: "Entre les solives, on remplit de laine ou de liège. On allège au passage le vieux gravats qui pèse sur la structure.", chemin: SOLS, lien: "Les sols" },
    { nom: "L’air", texte: "Un logement rendu étanche doit être ventilé. Sans cela, l’humidité de la cuisine et de la douche se dépose sur le mur le plus froid.", chemin: "/metiers/renovation-energetique/", lien: "La rénovation énergétique" },
  ],
});

export const budget: Budget = typo({
  titre: "Rénover l’ancien avec le budget que vous avez",
  texte: "L’ancien récompense ceux qui réparent. Voici ce qui se garde, et ce qu’il vaut mieux ne pas remettre à plus tard.",
  postes: [
    { nom: "Les réseaux", note: "À faire une fois, murs ouverts. Rouvrir deux ans après coûte plus cher que de tout passer maintenant.", chemin: EAU + "plomberie-renovation/" },
    { nom: "Le parquet", note: "On répare avec des lames de récupération et l’on ponce. Presque tous les vieux chênes le supportent.", chemin: SOLS + "parquet/poncage-parquet/" },
    { nom: "Les murs", note: "Une toile à peindre rattrape un mur fatigué quand un enduit complet n’est pas nécessaire.", chemin: PEINTURE + "pose-toile-de-verre/" },
    { nom: "Les portes", note: "Décapées et ajustées, avec de nouvelles poignées. C’est une demi-journée par porte, pas un achat.", chemin: BOIS + "portes/" },
    { nom: "Les aides", note: "Isolation, fenêtres et chauffage peuvent être aidés selon vos revenus. Le dossier se dépose avant le devis signé.", chemin: "/metiers/renovation-energetique/" },
    { nom: "La réserve", note: "Gardez 10 à 15 % de côté pour ce que les murs cachent. Si rien ne sort, la somme reste à vous." },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur l’appartement ancien",
  liste: [
    { q: "Par où commencer pour rénover un appartement ancien ?", r: "Par l’humidité, puis la structure, puis les réseaux. L’isolation vient ensuite, et la décoration en dernier. Cet ordre évite de casser ce que l’on vient de finir." },
    { q: "Comment isoler un appartement ancien par l’intérieur ?", r: "On double les murs qui donnent sur l’extérieur avec un isolant qui laisse passer la vapeur d’eau, puis on soigne les jonctions avec le plancher et les fenêtres. Une ventilation est indispensable. L’isolation par l’extérieur reste une décision de copropriété.", chemin: X + "ravalement-facade/isolation-exterieure-ite/", lien: "L’isolation extérieure" },
    { q: "Comment améliorer l’isolation phonique ?", r: "On traite d’abord le chemin du bruit. Pour les pas du dessus, un plafond suspendu sur fixations souples. Pour la rue, les fenêtres. Pour le voisin, une contre-cloison désolidarisée du mur.", chemin: PLACO + "isolation-phonique/", lien: "L’isolation phonique" },
    { q: "Que faire d’un sol qui penche ?", r: "On mesure d’abord s’il bouge encore. Un plancher stable se met à niveau avec un lambourdage léger ou une chape sèche. Les chapes lourdes sont à éviter sur du bois. Si la pente est faible, on peut aussi l’accepter.", chemin: SOLS + "ragreage-chape/", lien: "Ragréage et chape" },
    { q: "Comment rénover un plafond ancien ?", r: "Un enduit fissuré se gratte, s’entoile et se repeint. S’il sonne creux, le plâtre se décolle des lattes et il faut le déposer. On évite de cacher des moulures sous un faux plafond sans les avoir regardées.", chemin: PLACO + "platre-moulures/", lien: "Plâtre et moulures" },
    { q: "Le plomb et l’amiante sont-ils dangereux ?", r: "Intacts et recouverts, ils présentent peu de risque. C’est le ponçage et la casse qui libèrent des poussières. On fait donc chercher le plomb dans les immeubles d’avant 1949 et l’amiante quand le permis date d’avant juillet 1997, avant toute démolition.", chemin: MACON + "demolition-curage/", lien: "Dépose et curage" },
    { q: "Combien coûte la rénovation d’un appartement ancien ?", r: "L’état des réseaux et des sols compte plus que la surface. Après une visite, nous séparons l’urgent, l’utile et le joli. Vous choisissez jusqu’où aller avec votre budget, et nous en discutons ligne par ligne.", chemin: P + "renovation-appartement-paris/", lien: "Ce qui fait bouger le prix" },
  ],
});

export const suite: Contenu["suite"] = { titre: "Pages voisines", texte: "Les styles d’appartements anciens et les métiers qui les remettent d’aplomb." };
export const cheminsVoisins = [
  A + "renovation-appartement-haussmannien/", PLACO + "doublage-isolation-interieure/", PLACO + "isolation-phonique/", SOLS + "parquet/poncage-parquet/", MACON + "traitement-humidite/", A + "renovation-chambre-de-bonne-paris/", A, "/metiers/", "/renovation-interieure/immeuble-copropriete/renovation-cage-escalier/",
  Z + "paris-3/", Z + "paris-4/", Z + "paris-9/", Z + "paris-18/", "/conseils/moulures-parquet-cheminee/", "/conseils/autorisation-travaux-copropriete/"
];
