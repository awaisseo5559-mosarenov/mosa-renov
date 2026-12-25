import { A, B, BOIS, C, PEINTURE, D77, D78, D91, D92, D93, D94, D95, EAU, ELEC, MACON, P, PLACO, R, SOLS, X, Z } from "@/content/liens";
import { fiche, type Bloc, type FicheMetier } from "@/lib/fiche";

const E = "/metiers/renovation-energetique/";
type Ligne = [nom: string, monte: string, baisse: string, chemin?: string];
type Guide = Omit<FicheMetier, "blocs" | "ancre" | "budget" | "suite" | "faq"> & {
  objet: string;
  facteurs: [titre: string, texte: string, Ligne[]];
  points: [titre: string, texte: string, [nom: string, valeur: string, texte: string, chemin?: string, lien?: string][]];
  extra?: Bloc;
  astuces: [titre: string, texte: string, [nom: string, note: string, chemin?: string][]];
  questions: [string, string, string?, string?][];
  voisins: string[];
};

/** Un guide de prix : jamais de montant, toujours ce qui fait varier le prix et ce que nous faisons de votre budget. */
const guide = (g: Guide) => {
  const { objet, facteurs, points, extra, astuces, questions, voisins, ...reste } = g;
  const blocs: Bloc[] = [
    { b: "outil", id: "postes", titre: `Qu’est-ce qui pèse dans le prix de votre ${objet} ?`, texte: "Réglez votre projet. Les barres montrent où va l’effort, sans chiffre inventé.", craie: true, note: "Poids relatifs des postes, pour comparer des choix entre eux. Le chiffrage réel se fait après la visite." },
    { b: "tableau", id: "facteurs", titre: facteurs[0], texte: facteurs[1], colonnes: ["Le poste", "Ce qui le fait monter", "Ce qui le fait baisser"], liste: facteurs[2] },
    { b: "points", id: "lire-le-devis", titre: points[0], texte: points[1], liste: points[2] },
    ...(extra ? [extra] : []),
    { b: "etapes", titre: "Comment nous chiffrons", texte: "Pas de tarif au m² affiché. Un devis lisible, construit autour de ce que vous voulez dépenser.", liste: [
      ["La visite", "Gratuite", `Nous regardons sur place ce qui change vraiment le prix de votre ${objet}.`],
      ["Votre budget", "Dès le départ", "Vous nous donnez une somme. Nous adaptons les choix pour la tenir, et nous le disons si elle ne suffit pas."],
      ["Le devis poste par poste", "Sous une semaine", "Chaque ligne nommée, avec des variantes quand il y a un choix à faire."],
      ["Le prix tenu", "Pendant le chantier", "Ce qui change se discute et se signe avant d’être fait, jamais après."],
    ] },
  ];
  return fiche({
    ...reste, blocs,
    ancre: ["#postes", "Qu’est-ce qui pèse dans le prix ?"],
    budget: [astuces[0], astuces[1], [...astuces[2], ["Nous donner votre budget", "Le devis se construit autour, pas l’inverse.", P]]],
    faq: [`Vos questions sur le prix : ${reste.court.replace(/^Prix (d’une |d’un |de la |du |des |de |d’)?/, "").toLowerCase()}`, [...questions, ["Le devis est-il gratuit ?", "Oui. La visite et le devis sont gratuits et sans engagement, partout à Paris et en Île-de-France."]] as FicheMetier["faq"][1]],
    suite: ["Les autres repères de prix", "Et les pages pour préparer le projet.", voisins],
  });
};

export const prixCarrelage = guide({
  chemin: P + "pose-carrelage/", objet: "pose de carrelage", sujet: "prix de la pose de carrelage", travail: "les peintures et les sols",
  meta: ["Prix pose carrelage au m² à Paris et IDF | Mosa Renov", "Prix de la pose de carrelage au m² à Paris et en Île-de-France : format, support, découpes, étanchéité. Ce qui fait varier le coût, et un devis à votre budget."],
  court: "Prix de la pose de carrelage", h1: "Prix de la pose de carrelage à Paris et en Île-de-France",
  intro: "Le prix de la pose de carrelage au m² dépend moins du carreau que de ce qu’il y a dessous. Un sol plan se carrèle vite. Un sol à reprendre, une pièce d’eau ou un grand format demandent deux fois plus de soin.",
  photo: ["pose-carrelage-credence", "Carreleur posant une crédence carreau par carreau"],
  bref: "Le coût d’une pose de carrelage dépend de la préparation du support, du format des carreaux, du nombre de découpes, de l’étanchéité dans les pièces d’eau et de l’évacuation de l’ancien revêtement. Une petite surface revient plus cher au m², car l’installation et les finitions ne se divisent pas. Nous partons de votre budget, pas d’un tarif affiché.",
  reperes: [["Le plus variable", "La préparation du sol"], ["Grand format", "Plus long à poser"], ["Pièce d’eau", "Étanchéité en plus"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix du carrelage", "Le même carreau, deux chantiers très différents.", [
    ["Support", "Sol creux, fissuré, ancien carrelage à déposer", "Chape saine et plane", SOLS + "ragreage-chape/"],
    ["Format", "Très grand format, petits carreaux, mosaïque", "Format courant, 30 × 60 par exemple"],
    ["Calepinage", "Diagonale, chevrons, frises", "Pose droite, joints alignés"],
    ["Pièce", "Douche, salle de bain, beaucoup d’angles", "Grande pièce rectangulaire", SOLS + "carrelage/carrelage-salle-de-bain/"],
    ["Accès", "Étage sans ascenseur, gravats à descendre", "Rez-de-chaussée, accès direct"],
  ]],
  points: ["Ce que comprend un devis de carrelage", "Vérifiez que chaque ligne y est avant de comparer.", [
    ["La préparation", "Souvent oubliée", "Dépose, primaire, ragréage : c’est elle qui fait un sol plat.", SOLS + "ragreage-chape/", "Le ragréage"],
    ["L’étanchéité", "Dans les pièces d’eau", "Sous le carrelage de la douche, une membrane continue."],
    ["Les découpes et les finitions", "Plinthes, seuils, nez de marche", "Elles prennent du temps, surtout dans une petite pièce."],
    ["La fourniture", "À part ou comprise", "Vous pouvez choisir vos carreaux : nous chiffrons alors la pose seule."],
  ]],
  astuces: ["Carreler sans dépasser son budget", "Quelques choix pèsent plus que le prix du carreau.", [
    ["Garder un format courant", "Moins de casse, pose plus rapide."],
    ["Poser droit", "La diagonale et les chevrons demandent beaucoup de découpes."],
    ["Carreler sur l’ancien quand c’est possible", "Si le support est sain et la hauteur le permet.", SOLS + "carrelage/"],
    ["Regrouper les pièces", "Cuisine, entrée et salle de bain dans la même intervention."],
  ]],
  questions: [
    ["Quel est le prix de la pose de carrelage au m² ?", "Il dépend surtout du support, du format et de la pièce. Plutôt qu’un prix au m² qui ne tient pas compte de votre sol, donnez-nous votre budget et la surface : nous vous dirons ce qui est possible."],
    ["Peut-on poser du carrelage sur l’ancien ?", "Oui, si l’ancien est bien collé, plan et sans fissure, et si la hauteur des portes le permet. On utilise alors un primaire d’accrochage adapté."],
    ["Pourquoi le grand format coûte-t-il plus à poser ?", "Un carreau de 120 cm demande un sol parfaitement plan, une colle étalée des deux côtés et deux personnes pour le poser sans casse."],
    ["Faut-il fournir le carrelage soi-même ?", "Vous pouvez. Comptez environ 10 % de carreaux en plus pour les coupes et la casse, davantage en diagonale."],
    ["Quel taux de TVA pour la pose de carrelage ?", "Dans un logement de plus de deux ans, les travaux de rénovation sont en général à 10 %, fourniture comprise quand c’est nous qui la fournissons."],
  ],
  voisins: [P, SOLS + "carrelage/", SOLS + "carrelage/carrelage-salle-de-bain/", SOLS + "ragreage-chape/", P + "douche-a-l-italienne/", P + "renovation-salle-de-bain/", B, C + "carrelage-cuisine-credence/", Z + "paris-11/", D93, D91],
  region: ["Carreler à Paris et en Île-de-France", "À Paris, les anciens immeubles cachent souvent des planchers bois sous le carrelage : on vérifie qu’ils supportent le poids. En petite couronne, à Montreuil ou à Boulogne, beaucoup de sols de cuisine des années 1960 sont à déposer. En grande couronne, les maisons de plain-pied de l’Essonne ou de Seine-et-Marne offrent de grandes surfaces simples à carreler."],
});

export const prixPlaco = guide({
  chemin: P + "pose-placo/", objet: "pose de placo", sujet: "prix de la pose de placo", travail: "la rénovation complète",
  meta: ["Prix pose placo au m² à Paris et IDF | Mosa Renov", "Prix de la pose de placo au m² à Paris et en Île-de-France : cloison, doublage, plafond, isolant, finitions. Les postes qui comptent, devis à votre budget."],
  court: "Prix de la pose de placo", h1: "Prix de la pose de placo à Paris et en Île-de-France",
  intro: "Le prix de la pose de placo au m² change selon ce que l’on construit. Une cloison droite va vite. Un plafond, un doublage isolé ou des plaques phoniques demandent plus de matière et plus de temps.",
  photo: ["plaques-de-platre-atelier", "Plaques de plâtre empilées dans un atelier"],
  bref: "Le coût d’une pose de placo dépend de l’ouvrage (cloison, doublage ou plafond), du type de plaque (standard, hydrofuge, phonique), de l’isolant, du nombre de portes et d’angles, et du niveau de finition des bandes. Les plafonds et les grandes hauteurs coûtent plus au m². Nous construisons le devis autour de votre budget.",
  reperes: [["Le plus rapide", "Une cloison droite"], ["Plus long", "Le plafond"], ["Finition", "Prête à peindre"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix du placo", "La plaque coûte peu. Le temps passé fait la différence.", [
    ["Ouvrage", "Plafond, rampant, formes courbes", "Cloison droite de pièce à pièce", PLACO + "cloison-placo/"],
    ["Plaque", "Phonique, hydrofuge, haute dureté", "Plaque standard"],
    ["Isolant", "Laine épaisse, double ossature", "Pas d’isolant, ou isolant mince", PLACO + "doublage-isolation-interieure/"],
    ["Hauteur", "Plus de 3 m, échafaudage", "Hauteur courante"],
    ["Finition", "Lissage complet des murs", "Bandes et enduit aux joints"],
  ]],
  points: ["Ce que comprend un devis de plâtrerie", "Le prix au m² seul ne dit pas ce qui est fait.", [
    ["L’ossature", "Rails et montants", "Simple ou double, selon la hauteur et l’isolant."],
    ["Les plaques", "Une ou deux couches", "Deux couches pour l’acoustique et la solidité."],
    ["Les bandes et l’enduit", "Le vrai savoir-faire", "Trois passes pour des joints invisibles sous la peinture.", PEINTURE + "peinture-interieure/", "La peinture"],
    ["Les renforts", "Pour accrocher lourd", "Un meuble suspendu, une télévision : on les prévoit dans la cloison."],
  ]],
  astuces: ["Du placo dans votre budget", "Quelques réflexes simples.", [
    ["Des cloisons droites", "Les angles et les courbes prennent du temps."],
    ["Une plaque spéciale seulement là où il faut", "Hydrofuge dans la salle de bain, phonique entre deux chambres.", PLACO + "isolation-phonique/"],
    ["Regrouper les pièces", "Un seul passage pour l’ossature, les plaques et les bandes."],
    ["Peindre dans la foulée", "La finition prête à peindre évite une reprise.", PEINTURE + "peinture-interieure/"],
  ]],
  questions: [
    ["Quel est le prix de la pose de placo au m² ?", "Il dépend de l’ouvrage, de la plaque, de l’isolant et de la finition. Donnez-nous la surface et votre budget : nous vous proposerons la solution qui tient dedans."],
    ["Un plafond en placo coûte-t-il plus cher qu’une cloison ?", "Oui, au m². On travaille au-dessus de la tête, l’ossature est suspendue et les bandes sont plus longues à faire."],
    ["Faut-il isoler une cloison en placo ?", "Entre deux pièces de vie, une laine minérale améliore beaucoup le calme pour un coût modeste. Contre un mur extérieur, c’est un doublage isolant."],
    ["Le placo est-il livré prêt à peindre ?", "Chez nous oui : bandes, enduit et ponçage compris. Vérifiez cette ligne sur les autres devis."],
    ["Quelle TVA pour la pose de placo ?", "Dans un logement de plus de deux ans, en général 10 %. Un doublage isolant performant peut relever du taux de 5,5 % des travaux de rénovation énergétique."],
  ],
  voisins: [P, PLACO, PLACO + "cloison-placo/", PLACO + "faux-plafond/", PLACO + "doublage-isolation-interieure/", PLACO + "isolation-phonique/", P + "faux-plafond/", A, Z + "paris-17/", D92, D95],
  region: ["Le placo à Paris et en Île-de-France", "À Paris, on monte les plaques par l’escalier, souvent coupées en deux pour passer les virages : c’est compté dans la logistique. En petite couronne, beaucoup d’appartements des années 1970 ont des cloisons en carreaux de plâtre qu’on remplace. En grande couronne, l’aménagement de combles et les doublages isolants sont nos chantiers les plus courants."],
});

export const prixPorteur = guide({
  chemin: P + "ouverture-mur-porteur/", objet: "ouverture de mur porteur", sujet: "prix d’une ouverture de mur porteur", travail: "la rénovation complète",
  meta: ["Prix ouverture mur porteur à Paris et IDF | Mosa Renov", "Prix d’une ouverture de mur porteur à Paris et en Île-de-France : étude de structure, étaiement, poutre, copropriété. Devis à votre budget."],
  court: "Prix d’une ouverture de mur porteur", h1: "Prix d’une ouverture de mur porteur à Paris et en Île-de-France",
  intro: "Le prix d’une ouverture de mur porteur ne se résume pas à la largeur du trou. L’étude de structure, l’étaiement, la poutre et, en copropriété, le vote de l’assemblée font l’essentiel du chiffre.",
  photo: ["piece-etais-chantier", "Pièce en chantier soutenue par des étais"],
  bref: "Le coût d’une ouverture de mur porteur dépend de la largeur, du matériau du mur, de la charge au-dessus, de la poutre choisie et des démarches. L’étude de structure par un ingénieur est indispensable. En copropriété, il faut l’accord de l’assemblée générale. Les finitions autour de l’ouverture sont souvent sous-estimées. Nous partons de votre budget.",
  reperes: [["Toujours", "Une étude de structure"], ["En copropriété", "Un vote en assemblée"], ["Chantier", "Une à trois semaines"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix d’une ouverture", "La largeur compte, la charge au-dessus encore plus.", [
    ["Mur", "Pierre de taille, meulière, béton", "Brique, parpaing", MACON],
    ["Charge", "Plusieurs étages au-dessus, plancher lourd", "Dernier étage, toiture légère"],
    ["Poutre", "Grande portée, poutre encastrée invisible", "Poutre apparente, portée courte"],
    ["Réseaux", "Gaines, tuyaux, conduit dans le mur", "Mur libre"],
    ["Démarches", "Copropriété, assemblée générale, syndic", "Maison individuelle"],
  ]],
  points: ["Ce que comprend un devis sérieux", "Si une de ces lignes manque, posez la question.", [
    ["L’étude de structure", "Par un bureau d’études", "Elle dimensionne la poutre et les appuis. Sans elle, on ne touche à rien."],
    ["L’étaiement", "Avant de casser", "Des étais tiennent le plancher pendant tout le chantier."],
    ["La poutre et ses appuis", "Acier le plus souvent", "Posée sur des sommiers en béton ou des poteaux."],
    ["Les reprises", "Plâtre, sol, peinture", "Autour de l’ouverture, tout est à reprendre proprement.", MACON + "ouverture-mur-porteur/", "Le chantier"],
  ]],
  extra: { b: "accords", titre: "Les autorisations à prévoir", texte: "Un mur porteur est une partie commune en copropriété, même chez vous.", liste: [
    ["Maison individuelle", "Aucune autorisation", "Sauf si la façade change"],
    ["Appartement en copropriété", "Vote en assemblée générale", "Majorité de l’article 25, avec l’étude jointe", R + "immeuble-copropriete/"],
    ["Ouverture en façade", "Déclaration préalable", "Car l’aspect extérieur change"],
  ] },
  astuces: ["Ouvrir sans exploser son budget", "Quelques choix changent beaucoup la facture.", [
    ["Une poutre apparente", "Moins de reprises de plafond qu’une poutre encastrée."],
    ["Une largeur raisonnable", "Une portée plus courte, une poutre plus petite."],
    ["Préparer l’assemblée tôt", "Un vote raté, c’est six mois de perdus.", R + "immeuble-copropriete/"],
    ["Coupler avec la rénovation", "Les reprises se fondent dans les autres travaux.", A],
  ]],
  questions: [
    ["Combien coûte l’ouverture d’un mur porteur ?", "Cela dépend de la largeur, du mur, de la charge et des démarches. Nous ne donnons pas de chiffre au hasard : après l’étude, le prix est précis. Donnez-nous votre budget pour commencer."],
    ["L’étude de structure est-elle obligatoire ?", "Elle est indispensable pour dimensionner la poutre et engager la responsabilité de chacun. Aucune entreprise sérieuse n’ouvre un porteur sans elle."],
    ["Faut-il l’accord de la copropriété ?", "Oui. Le mur porteur est une partie commune : il faut un vote en assemblée générale, à la majorité de l’article 25, avec l’étude de structure jointe."],
    ["Combien de temps dure le chantier ?", "Une à trois semaines sur place, après l’étude et le vote. La poutre est souvent posée en une journée."],
    ["Poutre en acier ou en bois ?", "L’acier est le plus courant : fin, solide, rapide à poser. Le bois ou le béton se discutent selon le mur et le style."],
  ],
  voisins: [P, MACON + "ouverture-mur-porteur/", MACON, C + "cuisine-ouverte/", R + "immeuble-copropriete/", A, R + "renovation-maison/", P + "renovation-appartement-paris/", Z + "paris-9/", D92, D94],
  region: ["Ouvrir un mur à Paris et autour", "À Paris, la plupart des ouvertures se font en copropriété, dans des murs de refend en brique ou en moellons : le vote d’assemblée rythme le projet. En petite couronne, les pavillons en meulière ont des murs épais et lourds. En grande couronne, les maisons des années 1970 ont souvent un refend en parpaing, plus simple à ouvrir."],
});

export const prixItalienne = guide({
  chemin: P + "douche-a-l-italienne/", objet: "douche à l’italienne", sujet: "prix d’une douche à l’italienne", travail: "la salle de bain",
  meta: ["Prix douche à l’italienne à Paris et IDF | Mosa Renov", "Prix d’une douche à l’italienne à Paris et en Île-de-France : évacuation, pente, étanchéité, carrelage, paroi. Les postes qui comptent, devis à votre budget."],
  court: "Prix d’une douche à l’italienne", h1: "Prix d’une douche à l’italienne à Paris et en Île-de-France",
  intro: "Le prix d’une douche à l’italienne se joue sous le carrelage. L’eau doit trouver sa pente et son évacuation sans marche : dans un plancher ancien parisien, c’est là que tout se décide.",
  photo: ["douche-italienne-carrelee", "Douche à l’italienne carrelée, de plain-pied"],
  bref: "Le coût d’une douche à l’italienne dépend de la possibilité de creuser le sol pour la pente, du type d’évacuation (siphon ou caniveau), de l’étanchéité sous carrelage, du carrelage choisi et de la paroi. Quand on ne peut pas creuser, il faut relever le sol ou poser une pompe de relevage. Nous partons de votre budget.",
  reperes: [["Le point clé", "La pente et l’évacuation"], ["Indispensable", "L’étanchéité sous carrelage"], ["Chantier", "Une à deux semaines"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix d’une douche à l’italienne", "Le sol décide d’abord.", [
    ["Sol", "Plancher bois, dalle impossible à creuser", "Dalle épaisse qu’on peut entailler", "/renovation-interieure/renovation-salle-de-bain/douche-italienne/"],
    ["Évacuation", "Caniveau long, pompe de relevage", "Siphon de sol près de la descente"],
    ["Carrelage", "Mosaïque, grand format, murs jusqu’au plafond", "Format courant, mi-hauteur"],
    ["Paroi", "Sur mesure, verre extra-clair", "Paroi fixe standard"],
    ["Robinetterie", "Encastrée, thermostatique, ciel de pluie", "Barre de douche apparente"],
  ]],
  points: ["Ce que comprend un devis de douche à l’italienne", "Comparez ces lignes, pas seulement le total.", [
    ["La forme de pente", "Vers le siphon", "Un mortier dressé au millimètre, ou un receveur à carreler."],
    ["L’étanchéité", "Sol et murs", "Une membrane sous le carrelage, remontée sur les murs."],
    ["L’évacuation", "Siphon ou caniveau", "Raccordée à la descente, avec le bon diamètre et la bonne pente.", EAU + "plomberie-renovation/", "La plomberie"],
    ["La paroi et la robinetterie", "Le confort", "Une paroi fixe suffit souvent dans une douche bien dessinée."],
  ]],
  astuces: ["Une douche à l’italienne dans votre budget", "Ce qui la rend raisonnable.", [
    ["La placer près de l’évacuation", "Moins de tuyau, plus de pente."],
    ["Un receveur à carreler", "Il fait la pente et l’étanchéité en une pièce."],
    ["Une paroi fixe", "Pas de porte, pas de joint à entretenir."],
    ["Carreler juste la douche jusqu’au plafond", "Le reste de la pièce à mi-hauteur.", P + "pose-carrelage/"],
  ]],
  questions: [
    ["Quel est le prix d’une douche à l’italienne ?", "Il dépend surtout du sol et de l’évacuation, puis du carrelage et de la paroi. Envoyez-nous une photo de la pièce et votre budget : nous vous dirons si une vraie douche de plain-pied est possible."],
    ["Peut-on faire une douche à l’italienne dans un appartement ancien ?", "Souvent oui. Si le plancher ne peut pas être creusé, on relève légèrement le sol de la salle de bain ou l’on pose une pompe de relevage."],
    ["Siphon ou caniveau ?", "Le siphon central est simple et efficace. Le caniveau permet une seule pente et de grands carreaux, mais demande plus de précision."],
    ["Combien de temps durent les travaux ?", "Une à deux semaines pour la douche seule, séchage de l’étanchéité et des joints compris."],
    ["Une douche à l’italienne fuit-elle avec le temps ?", "Pas si l’étanchéité sous carrelage est continue et remontée sur les murs. C’est le poste à ne jamais rogner."],
  ],
  voisins: [P, "/renovation-interieure/renovation-salle-de-bain/douche-italienne/", P + "remplacement-baignoire-par-douche/", P + "renovation-salle-de-bain/", B, P + "pose-carrelage/", EAU + "plomberie-renovation/", SOLS + "carrelage/carrelage-salle-de-bain/", Z + "paris-15/", D94, D78],
  region: ["Des douches de plain-pied partout en Île-de-France", "Dans les immeubles parisiens, les planchers bois obligent souvent à relever le sol de quelques centimètres. Dans les résidences des années 1970 de Créteil ou de Sarcelles, la dalle béton se creuse mieux. En maison, de Versailles à Melun, on profite du vide sanitaire pour une évacuation facile."],
});

export const prixCuisinePose = guide({
  chemin: P + "pose-de-cuisine/", objet: "pose de cuisine", sujet: "prix de la pose d’une cuisine", travail: "la cuisine",
  meta: ["Prix pose de cuisine à Paris et en Île-de-France | Mosa Renov", "Prix de la pose de cuisine à Paris et en Île-de-France : montage, plan de travail, plomberie, électricité, crédence. Devis à votre budget."],
  court: "Prix de la pose de cuisine", h1: "Prix de la pose de cuisine à Paris et en Île-de-France",
  intro: "Le prix de la pose d’une cuisine dépend de ce qu’il faut faire autour des meubles. Monter des caissons va vite. Déplacer l’eau, créer des circuits ou découper un plan en pierre change tout.",
  photo: ["cuisine-blanche-ilot-bois", "Cuisine blanche avec un îlot en bois"],
  bref: "Le coût d’une pose de cuisine dépend du nombre de mètres de meubles, de leur livraison (montés ou en kit), du plan de travail, des raccordements d’eau et d’électricité et de la crédence. Une cuisine achetée en magasin peut être posée par nous : nous chiffrons alors la pose seule. Nous partons de votre budget.",
  reperes: [["Le plus simple", "Garder la place de l’eau"], ["Plan en pierre", "Gabarit et découpe"], ["Pose", "Deux à cinq jours"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix de la pose", "Les meubles sont la partie facile.", [
    ["Meubles", "En kit, sur mesure, murs pas d’équerre", "Livrés montés, murs droits"],
    ["Plan de travail", "Pierre, quartz, découpes d’évier sous plan", "Stratifié découpé sur place", C + "pose-plan-de-travail/"],
    ["Plomberie", "Évier ou lave-vaisselle déplacé", "Arrivées gardées en place", EAU],
    ["Électricité", "Circuits neufs pour plaque, four, hotte", "Circuits existants conformes", ELEC],
    ["Accès", "Étage sans ascenseur, grandes colonnes", "Ascenseur, rez-de-chaussée"],
  ]],
  points: ["Ce que comprend un devis de pose", "Ce qu’on oublie de compter, et qui revient ensuite.", [
    ["Le montage et le calage", "Au millimètre", "Caissons de niveau, façades alignées, fileurs ajustés."],
    ["Le plan de travail", "Découpes comprises", "Évier, plaque, chants, joints contre le mur.", C + "pose-plan-de-travail/", "Le plan de travail"],
    ["Les raccordements", "Eau, évacuation, électroménager", "Évier, lave-vaisselle, plaque, four, hotte."],
    ["La crédence", "La touche finale", "Carrelage, verre ou stratifié derrière la plaque.", C + "carrelage-cuisine-credence/", "La crédence"],
  ]],
  astuces: ["Faire poser sa cuisine au juste prix", "Les bons réflexes avant la commande.", [
    ["Nous envoyer le plan du magasin", "On vérifie les cotes avant la livraison."],
    ["Garder l’eau à sa place", "Évier près de l’arrivée existante."],
    ["Un plan stratifié de qualité", "Beau, solide, découpé sur place."],
    ["Faire l’électricité avant", "Une fois les meubles posés, c’est plus long.", ELEC + "renovation-electrique/"],
  ]],
  questions: [
    ["Combien coûte la pose d’une cuisine ?", "Elle dépend du linéaire, du plan de travail et des raccordements. Envoyez-nous le plan de votre cuisine et votre budget : nous vous dirons ce que comprend la pose."],
    ["Posez-vous une cuisine achetée en magasin ?", "Oui. Nous vérifions le plan et les cotes avant la livraison, puis nous montons, calons, raccordons et finissons."],
    ["Combien de temps dure la pose ?", "Deux à cinq jours selon la taille, plus le délai du plan en pierre s’il faut un gabarit."],
    ["Faut-il refaire l’électricité de la cuisine ?", "Souvent en partie : la plaque, le four et le lave-vaisselle ont chacun leur circuit selon la norme NF C 15-100."],
    ["Quelle TVA pour la pose de cuisine ?", "La pose dans un logement de plus de deux ans est en général à 10 %. Les meubles achetés seuls par vous restent à 20 %."],
  ],
  voisins: [P, C + "pose-cuisine/", C, C + "pose-plan-de-travail/", C + "carrelage-cuisine-credence/", P + "renovation-cuisine/", ELEC, EAU, Z + "paris-12/", D92, D77],
  region: ["Poser une cuisine en Île-de-France", "À Paris, les colonnes de 2,20 m passent mal dans les escaliers anciens : on vérifie l’accès avant de commander. En petite couronne, les cuisines des années 1970 sont souvent fermées et étroites. En grande couronne, les maisons accueillent volontiers un îlot, avec une évacuation à prévoir dans le sol."],
});

export const prixParquetPose = guide({
  chemin: P + "pose-parquet/", objet: "pose de parquet", sujet: "prix de la pose de parquet", travail: "les peintures et les sols",
  meta: ["Prix pose parquet au m² à Paris et IDF | Mosa Renov", "Prix de la pose de parquet au m² à Paris et en Île-de-France : flottant, collé, cloué, point de Hongrie, ragréage. Ce qui fait le coût, devis à votre budget."],
  court: "Prix de la pose de parquet", h1: "Prix de la pose de parquet à Paris et en Île-de-France",
  intro: "Le prix de la pose de parquet au m² varie du simple au triple selon la technique. Un flottant se clipse sur une sous-couche. Un point de Hongrie collé se trace, se coupe et s’ajuste lame par lame.",
  photo: ["parquet-pose-baie-vitree", "Parquet en cours de pose devant une baie vitrée"],
  bref: "Le coût d’une pose de parquet dépend de la technique (flottant, collé, cloué), du motif (lames droites ou point de Hongrie), de la préparation du sol, de la dépose de l’ancien revêtement et des finitions comme les plinthes et les seuils. Le point de Hongrie demande beaucoup plus de temps. Nous partons de votre budget.",
  reperes: [["Le plus rapide", "Le flottant"], ["Le plus long", "Le point de Hongrie"], ["Avant tout", "Un sol plat et sec"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix de la pose", "Le motif et la préparation font l’écart.", [
    ["Technique", "Collé en plein, cloué sur lambourdes", "Flottant sur sous-couche", SOLS + "parquet/pose-parquet/"],
    ["Motif", "Point de Hongrie, bâtons rompus, Versailles", "Lames droites", SOLS + "parquet/parquet-point-de-hongrie/"],
    ["Sol", "Ancien carrelage creux, chape à reprendre", "Chape sèche et plane", SOLS + "ragreage-chape/"],
    ["Pièces", "Beaucoup de portes, d’angles, de seuils", "Grandes pièces ouvertes"],
    ["Finition", "Parquet brut à poncer et vitrifier sur place", "Parquet déjà verni"],
  ]],
  points: ["Ce que comprend un devis de parquet", "Pour comparer deux devis, regardez ces lignes.", [
    ["La préparation", "Souvent la clé", "Dépose, ragréage, contrôle d’humidité de la chape."],
    ["La pose", "Selon la technique", "Avec le jeu de dilatation en périphérie."],
    ["Les seuils et les plinthes", "Les finitions", "Barres de seuil, plinthes, coupes sous les portes."],
    ["La finition sur place", "Si le parquet est brut", "Ponçage léger, vitrification ou huile.", P + "vitrification-parquet/", "La vitrification"],
  ]],
  astuces: ["Un beau parquet sans exploser son budget", "Les choix qui comptent.", [
    ["Lames droites larges", "Le charme du bois, sans le temps du motif."],
    ["Parquet contrecollé", "Moins cher que le massif, posé flottant ou collé.", SOLS + "parquet/"],
    ["Rénover l’ancien plutôt que remplacer", "Un ponçage redonne souvent tout son éclat.", P + "poncage-parquet/"],
    ["Toutes les pièces en une fois", "Une seule préparation, des seuils réduits."],
  ]],
  questions: [
    ["Quel est le prix de la pose de parquet au m² ?", "Il dépend de la technique, du motif et du sol. Donnez-nous la surface, le parquet envisagé et votre budget : nous vous dirons ce qui est possible."],
    ["Parquet flottant ou collé ?", "Le flottant est rapide et réversible. Le collé est plus silencieux et plus stable, et c’est souvent ce que demande le règlement de copropriété."],
    ["Pourquoi le point de Hongrie coûte-t-il plus à poser ?", "Il faut tracer, couper chaque lame en biais et ajuster le motif au millimètre : le temps de pose est bien plus long."],
    ["Peut-on poser un parquet sur un carrelage ?", "Oui, si le carrelage est bien collé et plan. On pose alors en flottant ou collé avec un primaire adapté."],
    ["Faut-il une sous-couche acoustique en appartement ?", "Oui, presque toujours. Beaucoup de règlements de copropriété imposent un niveau d’isolation aux bruits de pas."],
  ],
  voisins: [P, SOLS + "parquet/", SOLS + "parquet/pose-parquet/", SOLS + "parquet/parquet-point-de-hongrie/", P + "poncage-parquet/", P + "vitrification-parquet/", SOLS + "ragreage-chape/", A, Z + "paris-16/", D78, D92],
  region: ["Du parquet à Paris et en Île-de-France", "À Paris, beaucoup d’appartements haussmanniens gardent leur point de Hongrie d’origine : on le restaure plus qu’on ne le remplace. En petite couronne, on pose souvent du parquet sur les dalles béton des années 1960. En grande couronne, les maisons demandent de grandes surfaces en lames droites, parfois sur plancher chauffant."],
});

export const prixMaison = guide({
  chemin: P + "renovation-maison/", objet: "rénovation de maison", sujet: "prix de la rénovation d’une maison", travail: "la rénovation complète",
  meta: ["Prix rénovation maison au m² à Paris et IDF | Mosa Renov", "Prix de la rénovation d’une maison au m² en Île-de-France : rafraîchir ou tout refaire, isolation, chauffage, maison ancienne. Devis à votre budget."],
  court: "Prix de la rénovation d’une maison", h1: "Prix de rénovation de maison à Paris et en Île-de-France",
  intro: "Le prix de la rénovation d’une maison au m² n’a de sens qu’avec le niveau de travaux. Rafraîchir les murs et les sols n’a rien à voir avec refaire l’électricité, la plomberie, l’isolation et le chauffage.",
  photo: ["maison-enduit-neuf-chantier", "Maison au crépi neuf pendant les travaux"],
  bref: "Le coût d’une rénovation de maison dépend du niveau (rafraîchir, tout refaire, restructurer), de l’âge de la maison, des réseaux à reprendre, de l’isolation et du chauffage, et des pièces d’eau. Une maison d’avant 1948 demande souvent plus de reprises. Les travaux d’isolation peuvent ouvrir droit à des aides. Nous partons de votre budget.",
  reperes: [["Le plus lourd", "Les réseaux et l’isolation"], ["Maison ancienne", "Plus de reprises"], ["Aides", "Pour l’énergie"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix d’une rénovation de maison", "Le niveau de travaux décide de tout.", [
    ["Niveau", "Tout refaire, déplacer des pièces", "Peinture, sols, petites reprises", R + "renovation-maison/"],
    ["Âge", "Maison d’avant 1948, murs humides, plomb", "Maison des années 1980 saine"],
    ["Énergie", "Isolation des murs, chauffage à changer", "Maison déjà isolée", E],
    ["Pièces d’eau", "Cuisine et salle de bain neuves, déplacées", "Pièces gardées en place"],
    ["Extérieur", "Toiture, façade, menuiseries", "Intérieur seulement", X],
  ]],
  points: ["Rénover par étapes ou en une fois ?", "Les deux se défendent. Voici ce qui change.", [
    ["En une fois", "Le plus efficace", "Une seule installation de chantier, des réseaux faits dans l’ordre."],
    ["Par étapes", "Pour étaler le budget", "On commence par ce qui ne se refait pas : réseaux, isolation."],
    ["L’énergie d’abord", "Avec les aides", "Isolation et chauffage avant la décoration.", E, "La rénovation énergétique"],
    ["Les finitions ensuite", "Peinture et sols", "Elles peuvent attendre quelques mois sans risque.", P + "pose-parquet/", "Le parquet"],
  ]],
  astuces: ["Rénover sa maison dans son budget", "Les choix qui font la plus grande différence.", [
    ["Garder la place des pièces d’eau", "Moins de plomberie à refaire."],
    ["Isoler avant de décorer", "Et profiter des aides possibles.", E],
    ["Restaurer plutôt que remplacer", "Parquet, portes, menuiseries anciennes."],
    ["Un seul chantier bien ordonné", "Chaque métier passe une fois, au bon moment.", R + "renovation-maison/"],
  ]],
  questions: [
    ["Quel est le prix de la rénovation d’une maison au m² ?", "Il dépend du niveau de travaux, de l’âge et de l’état de la maison. Un chiffre au m² sans visite induit en erreur. Donnez-nous votre budget, nous vous dirons ce qu’il permet de faire, dans quel ordre."],
    ["Faut-il tout refaire d’un coup ?", "Pas forcément. On peut étaler, à condition de commencer par ce qui touche les murs : réseaux, isolation, plomberie."],
    ["Existe-t-il des aides pour rénover une maison ?", "Pour la rénovation énergétique, oui : MaPrimeRénov’, certificats d’économies d’énergie, éco-prêt à taux zéro, sous conditions. Ces aides demandent une entreprise RGE pour les travaux concernés.", "/aides-financement/", "Les aides en 2026"],
    ["Combien de temps dure la rénovation d’une maison ?", "Deux à six mois selon le niveau, plus si l’on touche à la structure ou à la toiture."],
    ["Quelle TVA pour rénover une maison ?", "En général 10 % pour une maison de plus de deux ans, et 5,5 % pour les travaux d’amélioration énergétique et ceux qui leur sont liés."],
  ],
  voisins: [P, R + "renovation-maison/", E, X, P + "renovation-electrique-maison/", P + "renovation-toiture/", P + "renovation-salle-de-bain/", P + "renovation-cuisine/", D77, D91, D95],
  region: ["Rénover une maison en Île-de-France", "Meulières de la petite couronne, pavillons de l’entre-deux-guerres à Colombes ou au Perreux, maisons des années 1970 de l’Essonne et du Val-d’Oise, longères de Seine-et-Marne : chaque époque a ses points faibles. Nous les connaissons, et le chiffrage en tient compte dès la visite."],
});

export const prixDressing = guide({
  chemin: P + "dressing-sur-mesure/", objet: "dressing sur mesure", sujet: "prix d’un dressing sur mesure", travail: "autre chose",
  meta: ["Prix dressing sur mesure à Paris et IDF | Mosa Renov", "Prix d’un dressing sur mesure à Paris et en Île-de-France : façades, portes coulissantes, aménagement, éclairage, sous pente. Devis à votre budget."],
  court: "Prix d’un dressing sur mesure", h1: "Prix d’un dressing sur mesure à Paris et en Île-de-France",
  intro: "Le prix d’un dressing sur mesure se lit en mètres de façade et en heures d’ajustement. Un mur droit se meuble vite. Une pente, un angle ou des murs anciens jamais d’équerre demandent un vrai travail d’atelier.",
  photo: ["dressing-bois-eclaire", "Dressing en bois éclairé de l’intérieur"],
  bref: "Le coût d’un dressing sur mesure dépend de sa longueur, des façades (mélaminé, laqué, bois), du type d’ouverture (battante ou coulissante), de l’aménagement intérieur (tiroirs, penderies, accessoires), de l’éclairage et de la complexité de la pièce. Nous partons de votre budget.",
  reperes: [["Le plus visible", "Les façades"], ["Le plus utile", "L’aménagement"], ["Pose", "Un à trois jours"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix d’un dressing", "Le caisson est simple. Ce qui l’entoure fait le prix.", [
    ["Façades", "Laque, bois massif, poignées intégrées", "Mélaminé de bonne qualité", BOIS + "dressing-sur-mesure/"],
    ["Ouverture", "Coulissantes grande hauteur, sans rail au sol", "Portes battantes"],
    ["Intérieur", "Tiroirs, porte-pantalons, chaussures", "Étagères et penderies"],
    ["Pièce", "Sous pente, en angle, murs anciens", "Mur droit, hauteur standard"],
    ["Lumière", "LED dans chaque niche, détecteurs", "Un éclairage de plafond"],
  ]],
  points: ["Ce que comprend un devis de dressing", "Les lignes à comparer.", [
    ["La prise de cotes", "Sur place", "Nous mesurons murs, plafond et faux aplombs."],
    ["Les caissons et les façades", "Fabriqués sur mesure", "Panneaux de 19 mm, chants assortis."],
    ["L’aménagement", "Selon vos habitudes", "Longues robes, chemises, chaussures : chaque niche a sa place."],
    ["La pose", "Ajustée au mur", "Fileurs et joues de finition pour un résultat intégré.", BOIS + "placards-bibliotheques/", "Les placards"],
  ]],
  astuces: ["Un dressing sur mesure dans votre budget", "Ce qui garde le prix raisonnable.", [
    ["Mélaminé pour l’intérieur", "Laque ou bois seulement en façade."],
    ["Des portes battantes", "Plus simples et moins chères que les coulissantes."],
    ["Des étagères plutôt que des tiroirs", "On ajoute des tiroirs là où ils servent vraiment."],
    ["Profiter des recoins", "Une niche, un dessous d’escalier, une soupente.", BOIS + "placards-bibliotheques/"],
  ]],
  questions: [
    ["Combien coûte un dressing sur mesure ?", "Il dépend de la longueur, des façades et de l’aménagement. Donnez-nous les dimensions du mur et votre budget : nous proposerons une composition qui tient dedans."],
    ["Dressing sur mesure ou en kit ?", "Le kit coûte moins mais laisse des vides contre les murs anciens. Le sur mesure prend toute la hauteur et toute la largeur."],
    ["Portes battantes ou coulissantes ?", "Battantes si vous avez la place de les ouvrir. Coulissantes dans une chambre étroite, au prix d’un rail et d’une quincaillerie plus chère."],
    ["Combien de temps pour fabriquer un dressing ?", "Trois à six semaines de fabrication après validation du plan, puis un à trois jours de pose."],
    ["Peut-on faire un dressing sous les combles ?", "Oui, c’est même là que le sur mesure se justifie le plus : chaque caisson suit la pente du toit."],
  ],
  voisins: [P, BOIS + "dressing-sur-mesure/", BOIS + "placards-bibliotheques/", BOIS, "/extension-maison/amenagement-combles/", A, P + "pose-placo/", ELEC + "eclairage-spots-led/", Z + "paris-7/", D78, D94],
  region: ["Des dressings à Paris et autour", "À Paris, les plafonds de 3 m et les murs de travers des immeubles anciens rendent le sur mesure presque obligatoire. Dans les appartements des années 1970 de petite couronne, on transforme souvent un placard d’origine. En grande couronne, les dressings sous combles sont nos demandes les plus fréquentes."],
});

export const prixFauxPlafond = guide({
  chemin: P + "faux-plafond/", objet: "faux plafond", sujet: "prix d’un faux plafond", travail: "la rénovation complète",
  meta: ["Prix faux plafond au m² à Paris et IDF | Mosa Renov", "Prix d’un faux plafond au m² à Paris et en Île-de-France : plaques, isolant, spots, caissons, grande hauteur. Ce qui fait varier le coût, devis à votre budget."],
  court: "Prix d’un faux plafond", h1: "Prix d’un faux plafond à Paris et en Île-de-France",
  intro: "Le prix d’un faux plafond au m² dépend de ce qu’on lui demande. Cacher un plafond fissuré, isoler du bruit, encastrer des spots ou dessiner une gorge lumineuse : ce ne sont pas les mêmes heures.",
  photo: ["plafond-spots-verrieres", "Plafond avec spots encastrés et verrières"],
  bref: "Le coût d’un faux plafond dépend de la surface, de la hauteur sous plafond, de la forme (plat, caisson, gorge lumineuse), du type de plaque, de l’isolant et des spots à encastrer. Les grandes hauteurs demandent un échafaudage. Nous partons de votre budget.",
  reperes: [["Le plus simple", "Plat, sans spots"], ["En plus", "Isolant et spots"], ["Grande hauteur", "Échafaudage"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix d’un faux plafond", "Le plafond plat est la base. Le reste s’ajoute.", [
    ["Forme", "Caissons, gorges lumineuses, décrochés", "Plafond plat", PLACO + "faux-plafond/"],
    ["Hauteur", "Plus de 3 m, cage d’escalier", "Hauteur courante"],
    ["Plaque", "Phonique, hydrofuge, coupe-feu", "Plaque standard"],
    ["Isolant", "Laine épaisse, suspentes antivibratiles", "Sans isolant", PLACO + "isolation-phonique/"],
    ["Électricité", "Nombreux spots, détecteurs, bandeaux LED", "Un point lumineux central", ELEC + "eclairage-spots-led/"],
  ]],
  points: ["Ce que comprend un devis de faux plafond", "Les lignes qui font la qualité.", [
    ["L’ossature suspendue", "Réglée au laser", "Un plafond parfaitement plan, même si l’ancien ne l’est pas."],
    ["Les plaques et les bandes", "Prêt à peindre", "Trois passes d’enduit aux joints."],
    ["Les réservations", "Pour les spots", "Prévues avant la pose, câbles tirés."],
    ["L’isolant", "Si besoin", "Contre le bruit du voisin du dessus, ou le froid sous un comble.", PLACO + "isolation-phonique/", "L’isolation phonique"],
  ]],
  astuces: ["Un faux plafond dans votre budget", "Les bons choix.", [
    ["Un plafond plat", "Les caissons seulement là où ils servent."],
    ["Moins de spots, mieux placés", "Un éclairage bien pensé en demande moins.", ELEC + "eclairage-spots-led/"],
    ["L’isolant au bon endroit", "Sous un voisin bruyant, pas partout."],
    ["Avec les autres travaux", "Le plafond se fait avant les sols et la peinture.", PLACO],
  ]],
  questions: [
    ["Quel est le prix d’un faux plafond au m² ?", "Il dépend de la forme, de la hauteur, de l’isolant et des spots. Donnez-nous la surface et votre budget : nous proposerons la solution qui tient dedans."],
    ["Un faux plafond isole-t-il du bruit ?", "Oui, avec un isolant et des suspentes antivibratiles. Il réduit nettement les bruits aériens du dessus ; les bruits de pas restent plus difficiles."],
    ["Combien de hauteur perd-on ?", "Quelques centimètres sans isolant, une dizaine avec. Dans un haussmannien de 3 m, cela ne se remarque pas."],
    ["Peut-on garder les moulures ?", "Oui : on peut s’arrêter sous la corniche ou recréer une moulure en plâtre en bordure.", PLACO + "platre-moulures/"],
    ["Combien de temps pour poser un faux plafond ?", "Deux à cinq jours pour une pièce, séchage des bandes compris."],
  ],
  voisins: [P, PLACO + "faux-plafond/", PLACO, PLACO + "isolation-phonique/", ELEC + "eclairage-spots-led/", P + "pose-placo/", PLACO + "platre-moulures/", A, Z + "paris-10/", D93, D92],
  region: ["Des faux plafonds en Île-de-France", "À Paris, on pose surtout des faux plafonds pour cacher un plafond fissuré ou isoler d’un voisin, en gardant les moulures. Dans les bureaux de La Défense et de Saint-Denis, ce sont des plafonds techniques. En maison, ils servent souvent à encastrer l’éclairage d’une cuisine ouverte."],
});

export const prixBain = guide({
  chemin: P + "renovation-salle-de-bain/", objet: "salle de bain", sujet: "prix de la rénovation d’une salle de bain", travail: "la salle de bain",
  meta: ["Prix rénovation salle de bain à Paris et IDF | Mosa Renov", "Prix de la rénovation d’une salle de bain à Paris et en Île-de-France : plomberie, étanchéité, carrelage, équipements. Devis à votre budget."],
  court: "Prix de la rénovation d’une salle de bain", h1: "Prix de rénovation de salle de bain à Paris et en Île-de-France",
  intro: "Le prix de la rénovation d’une salle de bain tient surtout à une question : l’eau reste-t-elle où elle est ? Garder les arrivées et l’évacuation en place, c’est souvent la moitié du budget gardée.",
  photo: ["salle-de-bain-grise-complete", "Salle de bain grise entièrement rénovée"],
  bref: "Le coût d’une salle de bain rénovée dépend de la plomberie (gardée ou déplacée), du choix entre baignoire et douche à l’italienne, de la surface carrelée, de l’étanchéité, de l’électricité et des équipements. Une petite salle de bain revient plus cher au m², car la plomberie et la dépose ne se divisent pas. Nous partons de votre budget.",
  reperes: [["La clé", "Garder la place de l’eau"], ["Indispensable", "L’étanchéité"], ["Chantier", "Deux à quatre semaines"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix d’une salle de bain", "La plomberie d’abord, le carrelage ensuite.", [
    ["Plomberie", "Douche, WC ou vasque déplacés", "Tout reste à sa place", EAU + "plomberie-renovation/"],
    ["Douche", "À l’italienne, caniveau, pompe", "Receveur extra-plat", P + "douche-a-l-italienne/"],
    ["Carrelage", "Du sol au plafond, grand format, mosaïque", "Mi-hauteur, format courant", P + "pose-carrelage/"],
    ["Équipements", "Double vasque, WC suspendu, radiateur sèche-serviettes", "Équipements simples et durables"],
    ["Accès", "Étage sans ascenseur, gravats", "Accès facile"],
  ]],
  points: ["Ce que comprend un devis de salle de bain", "Les lignes qu’un devis bon marché oublie.", [
    ["La dépose et l’évacuation", "Le premier jour", "Baignoire, carrelage, gravats descendus."],
    ["L’étanchéité", "Sous le carrelage", "Sol et murs de la douche, avec les angles renforcés."],
    ["L’électricité", "Les volumes de sécurité", "Prises, éclairage et ventilation conformes.", ELEC + "mise-aux-normes-electrique/", "La mise aux normes"],
    ["Les finitions", "Joints, silicone, accessoires", "Ce qui fait une salle de bain qui dure.", B, "La salle de bain"],
  ]],
  astuces: ["Une salle de bain dans votre budget", "Là où l’on gagne sans rien sacrifier.", [
    ["Garder l’eau à sa place", "C’est le premier poste d’économie."],
    ["Carreler seulement les zones humides", "Peinture spéciale pièce d’eau ailleurs."],
    ["Un meuble vasque de série", "Bien posé, il vaut un sur mesure."],
    ["Remplacer la baignoire par une douche", "Souvent plus simple qu’une rénovation complète.", P + "remplacement-baignoire-par-douche/"],
  ]],
  questions: [
    ["Combien coûte la rénovation d’une salle de bain ?", "Cela dépend surtout de la plomberie, de la douche et du carrelage. Donnez-nous la surface, une photo et votre budget : nous vous dirons ce qu’il permet."],
    ["Combien de temps dure la rénovation d’une salle de bain ?", "Deux à quatre semaines selon la taille, séchages compris. On prévoit une solution pour se laver pendant ce temps."],
    ["Peut-on déplacer la douche ?", "Oui, si l’évacuation peut garder sa pente jusqu’à la descente. Sinon, on relève le sol ou l’on pose une pompe."],
    ["Faut-il refaire l’électricité de la salle de bain ?", "Il faut au moins respecter les volumes de sécurité autour de la douche et de la baignoire, et une protection différentielle de 30 mA."],
    ["Quelle TVA pour une salle de bain ?", "En général 10 % dans un logement de plus de deux ans, fournitures posées par nous comprises."],
  ],
  voisins: ["/devis-gratuit/salle-de-bain/", P, B, P + "douche-a-l-italienne/", P + "remplacement-baignoire-par-douche/", P + "pose-wc-suspendu/", P + "pose-carrelage/", B + "salle-de-bain-cle-en-main/", EAU, Z + "paris-18/", D94, D91],
  region: ["Des salles de bain partout en Île-de-France", "À Paris, la salle de bain est souvent minuscule et l’évacuation loin : chaque centimètre se dessine. Dans les résidences des années 1970 de petite couronne, les colonnes communes imposent leur place. En maison, en grande couronne, on peut plus facilement agrandir ou déplacer."],
});

export const prixCuisine = guide({
  chemin: P + "renovation-cuisine/", objet: "cuisine", sujet: "prix de la rénovation d’une cuisine", travail: "la cuisine",
  meta: ["Prix rénovation cuisine à Paris et en IDF | Mosa Renov", "Prix de la rénovation d’une cuisine à Paris et en Île-de-France : meubles, plan, plomberie, électricité, ouverture. Devis à votre budget."],
  court: "Prix de la rénovation d’une cuisine", h1: "Prix de rénovation de cuisine à Paris et en Île-de-France",
  intro: "Le prix de la rénovation d’une cuisine se partage entre les meubles, que l’on voit, et les réseaux, que l’on ne voit plus. Changer de disposition ou ouvrir sur le séjour pèse souvent plus que le choix des façades.",
  photo: ["cuisine-ouverte-ilot-tabourets", "Cuisine ouverte avec îlot et tabourets"],
  bref: "Le coût d’une rénovation de cuisine dépend de la longueur de meubles, des façades, du plan de travail, de l’électroménager, de la plomberie et de l’électricité à reprendre, et d’une éventuelle ouverture sur le séjour. Garder la disposition existante est la plus grande source d’économie. Nous partons de votre budget.",
  reperes: [["La clé", "Garder la disposition"], ["Ouvrir sur le séjour", "Un chantier en plus"], ["Durée", "Deux à quatre semaines"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix d’une cuisine", "La disposition d’abord, les finitions ensuite.", [
    ["Disposition", "Évier et plaque déplacés, îlot avec eau", "On garde l’implantation"],
    ["Meubles", "Sur mesure, laque, bois massif", "Caissons standard, belles façades", C],
    ["Plan de travail", "Pierre, quartz, céramique", "Stratifié ou bois", C + "pose-plan-de-travail/"],
    ["Ouverture", "Mur abattu, porteur à ouvrir", "Cuisine fermée gardée", C + "cuisine-ouverte/"],
    ["Électricité", "Tableau à reprendre, circuits neufs", "Installation récente", ELEC],
  ]],
  points: ["Ce que comprend une rénovation de cuisine", "Pour comparer, regardez au-delà des meubles.", [
    ["La dépose", "Meubles, carrelage, gravats", "Et la protection du reste de l’appartement."],
    ["Les réseaux", "Eau et électricité", "Circuits dédiés pour plaque, four, lave-vaisselle.", ELEC + "renovation-electrique/", "L’électricité"],
    ["Les meubles et le plan", "Le cœur du projet", "Montés, calés, raccordés.", P + "pose-de-cuisine/", "Le prix de la pose"],
    ["Les murs et le sol", "Crédence, peinture, carrelage", "La cuisine finie, pas seulement posée.", C + "carrelage-cuisine-credence/", "La crédence"],
  ]],
  astuces: ["Rénover sa cuisine sans exploser le budget", "Les décisions qui comptent le plus.", [
    ["Garder la place de l’eau", "Moins de plomberie, moins de saignées."],
    ["Des caissons standard, de belles façades", "La qualité se voit sur les façades."],
    ["Un plan stratifié de qualité", "Beau et solide, pour une fraction du prix de la pierre."],
    ["Garder l’électroménager récent", "On l’intègre dans les nouveaux meubles."],
  ]],
  questions: [
    ["Combien coûte la rénovation d’une cuisine ?", "Elle dépend de la longueur, des façades, du plan et des réseaux. Donnez-nous un plan, des photos et votre budget : nous vous dirons ce qui est faisable."],
    ["Faut-il ouvrir la cuisine sur le séjour ?", "C’est un choix de vie autant que de budget. Si le mur est porteur, il faut une étude et, en copropriété, un vote.", P + "ouverture-mur-porteur/", "Le prix d’un mur porteur"],
    ["Combien de temps dure une rénovation de cuisine ?", "Deux à quatre semaines selon l’ampleur, plus le délai de fabrication des meubles."],
    ["Peut-on garder ses meubles et changer les façades ?", "Oui, si les caissons sont sains. C’est une rénovation légère efficace."],
    ["Quelle TVA pour une cuisine ?", "Les travaux dans un logement de plus de deux ans sont en général à 10 %, meubles posés par nous compris. Les meubles achetés seuls restent à 20 %."],
  ],
  voisins: [P, C, C + "cuisine-ouverte/", C + "pose-cuisine/", P + "pose-de-cuisine/", P + "ouverture-mur-porteur/", C + "pose-plan-de-travail/", ELEC, Z + "paris-11/", D92, D78],
  region: ["Des cuisines à Paris et en Île-de-France", "À Paris, les cuisines haussmanniennes sont souvent au bout d’un couloir : on les rapproche du séjour ou on les ouvre. En petite couronne, les cuisines fermées des années 1970 s’ouvrent volontiers. En grande couronne, les maisons accueillent des îlots et de grandes cuisines familiales."],
});

export const prixPoncage = guide({
  chemin: P + "poncage-parquet/", objet: "ponçage de parquet", sujet: "prix du ponçage de parquet", travail: "les peintures et les sols",
  meta: ["Prix ponçage parquet au m² à Paris et IDF | Mosa Renov", "Prix du ponçage de parquet au m² à Paris et en Île-de-France : état du bois, motif, réparations, teinte, finition. Devis à votre budget."],
  court: "Prix du ponçage de parquet", h1: "Prix du ponçage de parquet à Paris et en Île-de-France",
  intro: "Le prix du ponçage de parquet au m² dépend de l’état du bois et du motif. Un parquet en lames droites peu abîmé se ponce en une journée. Un point de Hongrie noirci, avec des lames à changer, demande plus de passes et plus de soin.",
  photo: ["ponceuse-bois-clair", "Ponceuse sur un parquet en bois clair"],
  bref: "Le coût d’un ponçage de parquet dépend de la surface, de l’état du bois (taches, vernis épais, cire), du motif (lames droites ou point de Hongrie), des réparations, de la teinte éventuelle et de la finition choisie (vitrificateur, huile). Nous partons de votre budget.",
  reperes: [["Le plus rapide", "Lames droites saines"], ["Plus long", "Point de Hongrie"], ["Durée", "Deux à quatre jours"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix du ponçage", "L’état du bois décide du nombre de passes.", [
    ["État", "Taches noires, cire épaisse, anciens vernis", "Vernis usé sans tache profonde", SOLS + "parquet/poncage-parquet/"],
    ["Motif", "Point de Hongrie, bâtons rompus", "Lames droites"],
    ["Réparations", "Lames à remplacer, clous à chasser", "Parquet sain"],
    ["Finition", "Teinte, huile, trois couches", "Vitrificateur incolore, deux couches", P + "vitrification-parquet/"],
    ["Pièces", "Beaucoup de petites pièces, escalier", "Grandes pièces vides"],
  ]],
  points: ["Ce que comprend un ponçage", "Un ponçage complet, ce n’est pas une seule passe.", [
    ["Trois grains", "Du gros au fin", "Pour effacer les marques sans creuser le bois."],
    ["Les bordures", "À la bordureuse", "Le long des plinthes et dans les angles."],
    ["Les joints", "Rebouchés", "Pâte à bois ou mélange de sciure et de résine."],
    ["La finition", "Vitrificateur ou huile", "Choisie selon le passage de la pièce.", P + "vitrification-parquet/", "La vitrification"],
  ]],
  astuces: ["Poncer son parquet au juste prix", "Ce qui fait gagner du temps, donc de l’argent.", [
    ["Vider les pièces avant", "Le mobilier déplacé se paie."],
    ["Toutes les pièces en une fois", "Une seule installation, une seule finition."],
    ["Un vitrificateur incolore", "La teinte ajoute une étape."],
    ["Poncer plutôt que remplacer", "Un parquet ancien se ponce plusieurs fois dans sa vie.", SOLS + "parquet/"],
  ]],
  questions: [
    ["Quel est le prix du ponçage de parquet au m² ?", "Il dépend de l’état, du motif et de la finition. Envoyez-nous quelques photos, la surface et votre budget : nous vous dirons ce que nous ferons."],
    ["Combien de fois peut-on poncer un parquet ?", "Un parquet massif ou un contrecollé à couche d’usure épaisse se ponce plusieurs fois. Un parquet stratifié ne se ponce pas."],
    ["Faut-il quitter le logement ?", "Pour la pièce concernée oui, le temps du ponçage et du séchage. Nos ponceuses sont reliées à un aspirateur, la poussière reste limitée."],
    ["Combien de temps dure un ponçage ?", "Deux à quatre jours pour un appartement, séchage du vitrificateur compris."],
    ["Peut-on changer la couleur du parquet ?", "Oui, avec une teinte après ponçage, avant le vernis ou l’huile."],
  ],
  voisins: [P, SOLS + "parquet/poncage-parquet/", SOLS + "parquet/vitrification-parquet/", P + "vitrification-parquet/", P + "pose-parquet/", SOLS + "parquet/", "/renovation-interieure/renovation-appartement-paris/renovation-appartement-haussmannien/", A, Z + "paris-6/", D92, D94],
  region: ["Poncer un parquet à Paris et autour", "Les parquets en chêne des immeubles parisiens, du 6e au 17e, ont souvent plus d’un siècle et supportent très bien le ponçage. En petite couronne, beaucoup de parquets mosaïque des années 1960 attendent sous la moquette. En maison, les escaliers en bois s’ajoutent souvent au chantier."],
});

export const prixWc = guide({
  chemin: P + "pose-wc-suspendu/", objet: "pose de WC suspendu", sujet: "prix de la pose d’un WC suspendu", travail: "la salle de bain",
  meta: ["Prix pose WC suspendu à Paris et IDF | Mosa Renov", "Prix de la pose d’un WC suspendu à Paris et en Île-de-France : bâti-support, évacuation, coffrage, carrelage, lave-mains. Devis à votre budget."],
  court: "Prix de la pose d’un WC suspendu", h1: "Prix de pose de WC suspendu à Paris et en Île-de-France",
  intro: "Le prix de la pose d’un WC suspendu dépend de ce qui se cache derrière le mur. Un bâti-support contre un mur solide, avec l’évacuation en place, se pose en une journée. Une évacuation à déplacer ou un coffrage carrelé ajoutent du temps.",
  photo: ["wc-suspendu-bois-gris", "WC suspendu dans un coffrage en bois gris"],
  bref: "Le coût d’un WC suspendu dépend du bâti-support (contre un mur porteur ou autoportant), de l’évacuation (en place ou déplacée), du coffrage et de sa finition, de la dépose de l’ancien WC et d’un éventuel lave-mains. Nous partons de votre budget.",
  reperes: [["Pose", "Une à deux journées"], ["La clé", "L’évacuation en place"], ["Coffrage", "Placo hydrofuge"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix d’un WC suspendu", "Le bâti et l’évacuation font l’écart.", [
    ["Bâti", "Autoportant, cloison légère", "Fixé sur un mur porteur", "/renovation-interieure/renovation-salle-de-bain/pose-wc-suspendu/"],
    ["Évacuation", "À déplacer, sanibroyeur à supprimer", "Reste en place"],
    ["Coffrage", "Carrelé jusqu’au plafond, niche", "Coffrage simple à peindre"],
    ["Pièce", "Très petite, accès difficile", "Pièce dégagée"],
    ["Options", "Lave-mains, abattant frein de chute", "Cuvette et plaque simples"],
  ]],
  points: ["Ce que comprend la pose", "Ce que vous devez trouver sur le devis.", [
    ["Le bâti-support", "Le cœur du système", "Avec son réservoir encastré et sa plaque de commande."],
    ["Les raccordements", "Eau et évacuation", "Avec le bon diamètre et la bonne pente.", EAU + "plomberie-renovation/", "La plomberie"],
    ["Le coffrage", "Placo hydrofuge", "Avec une trappe d’accès derrière la plaque."],
    ["La finition", "Peinture ou carrelage", "Et la pose de la cuvette réglée à votre hauteur."],
  ]],
  astuces: ["Un WC suspendu au juste prix", "Simple et durable.", [
    ["Garder l’évacuation en place", "C’est le premier poste d’économie."],
    ["Un bâti de marque courante", "Pièces détachées faciles à trouver."],
    ["Un coffrage peint", "Le carrelage seulement derrière la cuvette."],
    ["Avec la salle de bain", "Un seul chantier pour la plomberie.", P + "renovation-salle-de-bain/"],
  ]],
  questions: [
    ["Combien coûte la pose d’un WC suspendu ?", "Elle dépend du bâti, de l’évacuation et du coffrage. Envoyez une photo de vos toilettes et votre budget : nous vous dirons ce que comprend la pose."],
    ["Peut-on poser un WC suspendu sur une cloison en placo ?", "Oui, avec un bâti autoportant qui repose sur le sol et se fixe au mur. La cloison seule ne porte pas la cuvette."],
    ["Combien de temps dure la pose ?", "Une à deux journées, plus le temps de finir le coffrage si on le carrelle."],
    ["Un WC suspendu est-il solide ?", "Oui. Un bâti bien posé supporte largement le poids d’un adulte, souvent jusqu’à 400 kg selon les fabricants."],
    ["Comment accéder au réservoir en cas de panne ?", "Par la plaque de commande, qui se démonte. Tout le mécanisme se change par là."],
  ],
  voisins: [P, "/renovation-interieure/renovation-salle-de-bain/pose-wc-suspendu/", B, B + "renovation-salle-d-eau-wc/", P + "renovation-salle-de-bain/", EAU + "plomberie-renovation/", P + "pose-carrelage/", PLACO, Z + "paris-19/", D93, D95],
  region: ["Des WC suspendus partout en Île-de-France", "À Paris, beaucoup de toilettes sont minuscules : le WC suspendu fait gagner quelques centimètres précieux. Dans les immeubles des années 1960 et 1970, on remplace souvent un sanibroyeur. En maison, on profite des travaux pour ajouter un lave-mains."],
});

const T = X + "toiture/";

export const prixToiture = guide({
  chemin: P + "renovation-toiture/", objet: "toiture", sujet: "prix de la rénovation d’une toiture", travail: "la façade ou la toiture",
  meta: ["Prix rénovation toiture au m² à Paris et IDF | Mosa Renov", "Prix de la rénovation d’une toiture au m² en Île-de-France : tuile, ardoise, zinc, charpente, isolation, échafaudage. Ce qui fait le coût, devis à votre budget."],
  court: "Prix de la rénovation d’une toiture", h1: "Prix de rénovation de toiture à Paris et en Île-de-France",
  intro: "Le prix de la rénovation d’une toiture au m² dépend d’abord du matériau et de la charpente. Refaire une couverture en tuiles mécaniques sur une charpente saine n’a rien à voir avec de l’ardoise sur des chevrons à reprendre.",
  photo: ["tuiles-noires-rangs", "Rangs de tuiles noires sur un toit"],
  bref: "Le coût d’une rénovation de toiture dépend de la surface, du matériau (tuile, ardoise, zinc), de l’état de la charpente, de l’échafaudage, de la zinguerie et de l’isolation. Refaire plus de la moitié d’un toit impose en principe d’isoler, ce qui peut ouvrir droit à des aides. Nous partons de votre budget.",
  reperes: [["Le plus variable", "Le matériau"], ["Toujours", "Un échafaudage"], ["Plus de la moitié refaite", "Isoler"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix d’une toiture", "Le matériau, puis ce qu’on trouve dessous.", [
    ["Matériau", "Ardoise naturelle, zinc, petite tuile plate", "Tuile mécanique", T + "renovation-toiture/"],
    ["Charpente", "Chevrons ou liteaux à remplacer", "Charpente saine"],
    ["Forme", "Lucarnes, noues, plusieurs pans", "Deux pans simples"],
    ["Isolation", "Isolation par l’extérieur, sarking", "Combles perdus isolés par le dessous", E],
    ["Accès", "Rue étroite, grande hauteur", "Maison accessible de plain-pied"],
  ]],
  points: ["Ce que comprend un devis de toiture", "Ce qu’il faut y trouver.", [
    ["L’échafaudage", "Avec garde-corps", "Monté, loué, démonté. Parfois une autorisation de voirie."],
    ["La dépose et l’évacuation", "Tuiles et liteaux", "Avec le tri des déchets."],
    ["L’écran et les liteaux", "Sous la couverture", "Un écran respirant protège la charpente."],
    ["La zinguerie", "Gouttières, faîtage, rives", "Là où se font la plupart des fuites.", T + "couvreur-zingueur/", "Le zinc"],
  ]],
  extra: { b: "accords", titre: "Toiture : démarches et aides", texte: "Ce qu’il faut savoir avant de signer.", liste: [
    ["Refaire à l’identique", "Aucune démarche", "Même matériau, même couleur"],
    ["Changer de matériau ou de couleur", "Déclaration préalable", "En mairie, un mois d’instruction", "/extension-maison/permis-de-construire/"],
    ["Refaire plus de la moitié du toit", "Isolation en principe obligatoire", "Sauf impossibilité technique ou coût disproportionné", E],
    ["Isoler la toiture", "Aides possibles", "Avec une entreprise RGE, sous conditions"],
  ] },
  astuces: ["Une toiture dans votre budget", "Ce qui change vraiment la facture.", [
    ["Réparer quand c’est possible", "Un diagnostic dit si tout est à refaire.", T + "renovation-toiture/"],
    ["Garder le même matériau", "Pas de déclaration, pas de charpente à adapter."],
    ["Isoler en même temps", "L’échafaudage est déjà là, et les aides aussi.", E],
    ["Prévoir les gouttières", "Les changer avec le toit coûte moins qu’après."],
  ]],
  questions: [
    ["Quel est le prix de la rénovation d’une toiture au m² ?", "Il dépend du matériau, de la charpente et de l’accès. Un diagnostic sur place donne le vrai chiffre. Donnez-nous votre budget, nous vous dirons s’il faut réparer ou refaire."],
    ["Faut-il refaire toute la toiture ?", "Pas toujours. Des tuiles cassées, un faîtage ou une gouttière se réparent. Au-delà d’un certain âge et de fuites multiples, la réfection devient plus raisonnable."],
    ["Faut-il isoler en refaisant la toiture ?", "En principe oui, quand plus de la moitié de la couverture est refaite, sauf impossibilité technique ou coût disproportionné."],
    ["Combien de temps dure une rénovation de toiture ?", "Une à trois semaines pour une maison, selon la surface, le matériau et la météo."],
    ["Quelle TVA pour une toiture ?", "En général 10 %, et 5,5 % pour la partie isolation performante et les travaux qui lui sont liés."],
  ],
  voisins: [P, T, T + "renovation-toiture/", T + "couvreur-zingueur/", E, "/extension-maison/amenagement-combles/", P + "renovation-maison/", X, D77, D78, D91],
  region: ["Des toits de toute l’Île-de-France", "Zinc et ardoise à Paris et dans les villes anciennes de la petite couronne, tuile mécanique dans les pavillons du Val-d’Oise et de l’Essonne, petite tuile plate dans les villages de Seine-et-Marne et des Yvelines : nous connaissons chaque couverture, et les règles des secteurs protégés autour de Versailles ou de Fontainebleau."],
});

export const prixAppartement = guide({
  chemin: P + "renovation-appartement-paris/", objet: "rénovation d’appartement", sujet: "prix de la rénovation d’un appartement à Paris", travail: "la rénovation complète",
  meta: ["Prix rénovation appartement Paris au m² | Mosa Renov", "Prix de la rénovation d’un appartement à Paris au m² et en Île-de-France : niveau de travaux, immeuble, copropriété, logistique. Devis à votre budget."],
  court: "Prix de la rénovation d’un appartement à Paris", h1: "Prix de rénovation d’appartement à Paris et en Île-de-France",
  intro: "Le prix de la rénovation d’un appartement à Paris au m² dépend autant de l’immeuble que de l’appartement. Un sixième sans ascenseur, une copropriété exigeante ou un mur porteur à ouvrir comptent autant que le choix du carrelage.",
  photo: ["piece-vide-parquet-ancien", "Pièce vide au parquet ancien avant travaux"],
  bref: "Le coût d’une rénovation d’appartement à Paris dépend du niveau de travaux (rafraîchir ou tout refaire), de l’immeuble (étage, ascenseur, copropriété), des réseaux à reprendre, de la cuisine et de la salle de bain, et des travaux de structure. Les petites surfaces reviennent plus cher au m². Nous partons de votre budget.",
  reperes: [["Le plus lourd", "Réseaux et pièces d’eau"], ["Paris", "Logistique et copropriété"], ["Durée", "Un à six mois"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix à Paris", "L’appartement, et l’immeuble autour.", [
    ["Niveau", "Électricité, plomberie, sols, tout refait", "Peinture et sols", A],
    ["Immeuble", "Sixième sans ascenseur, cour étroite", "Ascenseur, accès facile"],
    ["Copropriété", "Mur porteur, horaires stricts, protections", "Travaux privatifs simples", R + "immeuble-copropriete/"],
    ["Pièces d’eau", "Cuisine et salle de bain neuves, déplacées", "Pièces gardées en place"],
    ["Ancienneté", "Plomb, amiante, planchers à reprendre", "Immeuble récent", "/renovation-interieure/renovation-appartement-paris/renovation-appartement-ancien/"],
  ]],
  points: ["Trois niveaux de rénovation", "Pour situer votre projet.", [
    ["Rafraîchir", "Trois à six semaines", "Peinture, sols, petites reprises. On ne touche pas aux réseaux."],
    ["Tout refaire", "Trois à cinq mois", "Électricité, plomberie, cuisine, salle de bain, sols et murs.", A, "La rénovation complète"],
    ["Restructurer", "Cinq à huit mois", "On déplace les pièces, on ouvre un porteur.", P + "ouverture-mur-porteur/", "Le mur porteur"],
    ["Petite surface", "Studio ou chambre de bonne", "Plus cher au m², car tout y est concentré.", "/renovation-interieure/renovation-appartement-paris/renovation-studio-paris/", "Le studio"],
  ]],
  astuces: ["Rénover à Paris dans son budget", "Ce qui pèse le plus, et ce qu’on peut éviter.", [
    ["Garder la place des pièces d’eau", "Les colonnes de l’immeuble décident souvent."],
    ["Restaurer parquet et moulures", "Le charme de l’ancien coûte moins à garder qu’à refaire.", P + "poncage-parquet/"],
    ["Préparer la copropriété tôt", "Un dossier complet évite les retards coûteux.", R + "immeuble-copropriete/"],
    ["Rafraîchir maintenant, finir plus tard", "Les réseaux d’abord, la décoration ensuite."],
  ]],
  questions: [
    ["Quel est le prix de la rénovation d’un appartement à Paris au m² ?", "Il dépend du niveau de travaux, de l’immeuble et de la surface. Les chiffres au m² qu’on lit partout ne disent rien de votre appartement. Donnez-nous votre budget, nous vous dirons ce qu’il permet."],
    ["Pourquoi rénover à Paris coûte-t-il plus cher ?", "La logistique : pas de stationnement, petits ascenseurs, horaires de copropriété, gravats à descendre à la main. Nous l’intégrons dès le premier chiffrage."],
    ["Combien de temps dure une rénovation complète ?", "Trois à cinq mois pour un appartement familial, plus si l’on déplace des pièces ou si l’on ouvre un mur porteur."],
    ["Faut-il prévenir la copropriété ?", "Oui, toujours. Et pour un mur porteur, une façade ou des parties communes, il faut un vote en assemblée."],
    ["Quelle TVA pour rénover un appartement ?", "En général 10 % dans un logement de plus de deux ans, et 5,5 % pour les travaux d’amélioration énergétique."],
  ],
  voisins: ["/conseils/planning-renovation-appartement/", "/conseils/choisir-entreprise-renovation/", P, A, "/renovation-interieure/renovation-appartement-paris/renovation-appartement-haussmannien/", "/renovation-interieure/renovation-appartement-paris/renovation-studio-paris/", P + "renovation-salle-de-bain/", P + "renovation-cuisine/", P + "ouverture-mur-porteur/", R + "immeuble-copropriete/", "/zones-intervention/paris/", D92, D94],
  region: ["Paris, et les appartements de la petite couronne", "Dans Paris, chaque arrondissement a ses immeubles : haussmanniens du 8e au 17e, faubouriens du 11e et du 20e, immeubles des années 1960 du 13e et du 15e. Passé le périphérique, les appartements de Boulogne, Levallois ou Vincennes se rénovent avec un accès souvent plus simple, mais les mêmes règles de copropriété."],
});

export const prixVitrification = guide({
  chemin: P + "vitrification-parquet/", objet: "vitrification de parquet", sujet: "prix de la vitrification d’un parquet", travail: "les peintures et les sols",
  meta: ["Prix vitrification parquet au m² à Paris et IDF | Mosa Renov", "Prix de la vitrification de parquet au m² à Paris et en Île-de-France : ponçage ou égrenage, couches, teinte, pièces de passage. Devis à votre budget."],
  court: "Prix de la vitrification de parquet", h1: "Prix de vitrification de parquet à Paris et en Île-de-France",
  intro: "Le prix de la vitrification d’un parquet au m² dépend de ce qu’on fait avant. Sur un parquet poncé à blanc, on applique deux ou trois couches. Sur un vernis encore sain, un simple égrenage suffit souvent.",
  photo: ["parquet-vitrifie-lumiere", "Parquet vitrifié qui reflète la lumière"],
  bref: "Le coût d’une vitrification dépend de la préparation (ponçage complet ou égrenage du vernis existant), du nombre de couches, de l’usage des pièces (chambre ou entrée), d’une teinte éventuelle, des escaliers et du mobilier à déplacer. Nous partons de votre budget.",
  reperes: [["Pièce de passage", "Trois couches"], ["Vernis sain", "Un égrenage suffit"], ["Séchage", "Un à trois jours"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix de la vitrification", "Tout dépend du point de départ.", [
    ["Préparation", "Ponçage complet, vieux vernis épais", "Égrenage d’un vernis encore sain", SOLS + "parquet/vitrification-parquet/"],
    ["Usage", "Entrée, couloir, séjour très passant", "Chambre, bureau"],
    ["Aspect", "Teinte, extra-mat, effet bois brut", "Incolore satiné"],
    ["Pièces", "Escalier, petites pièces, beaucoup de bords", "Grandes surfaces dégagées"],
    ["Mobilier", "Pièces meublées à vider", "Pièces déjà vides"],
  ]],
  points: ["Vitrificateur, huile ou cire ?", "Trois finitions, trois façons de vivre avec son parquet.", [
    ["Vitrificateur", "Le plus courant", "Résistant, facile à laver, mat, satiné ou brillant."],
    ["Huile", "L’aspect bois naturel", "Elle nourrit le bois et se répare par zones, mais s’entretient plus souvent."],
    ["Cire", "La tradition", "Belle patine, entretien régulier. Rare aujourd’hui."],
    ["Rénovateur", "Entre deux ponçages", "Une couche de vitrificateur sur égrenage prolonge la vie du parquet.", P + "poncage-parquet/", "Le ponçage"],
  ]],
  astuces: ["Vitrifier au juste prix", "Les bons réflexes.", [
    ["Ne pas attendre que le bois soit nu", "Un égrenage coûte bien moins qu’un ponçage."],
    ["Trois couches seulement là où l’on passe", "Deux suffisent dans une chambre."],
    ["Vider les pièces", "Le mobilier déplacé se paie."],
    ["Tout l’appartement en une fois", "Une seule organisation, un seul séchage."],
  ]],
  questions: [
    ["Quel est le prix de la vitrification d’un parquet au m² ?", "Il dépend surtout de la préparation et du nombre de couches. Envoyez des photos de votre parquet et votre budget : nous vous dirons s’il faut poncer ou simplement égrener."],
    ["Faut-il poncer avant de vitrifier ?", "Si le parquet est taché, gris ou que le vernis est parti, oui. Si le vernis est seulement terne et rayé en surface, un égrenage suffit."],
    ["Combien de temps avant de marcher dessus ?", "Quelques heures en chaussettes après la dernière couche, et quelques jours avant de remettre les meubles et les tapis."],
    ["Mat, satiné ou brillant ?", "Le mat est le plus demandé : il montre moins les rayures et garde l’aspect du bois."],
    ["Le vitrificateur sent-il fort ?", "Les vitrificateurs en phase aqueuse que nous utilisons sentent très peu et sèchent vite."],
  ],
  voisins: [P, SOLS + "parquet/vitrification-parquet/", P + "poncage-parquet/", SOLS + "parquet/poncage-parquet/", P + "pose-parquet/", SOLS + "parquet/", A, PEINTURE, Z + "paris-5/", D78, D92],
  region: ["Vitrifier à Paris et en Île-de-France", "Dans les appartements parisiens, on vitrifie souvent entre deux locations, en deux ou trois jours. En petite couronne, les parquets mosaïque retrouvés sous la moquette reprennent vie avec deux couches. En maison, on ajoute souvent l’escalier, qui demande une couche résistante."],
});

export const prixBaignoireDouche = guide({
  chemin: P + "remplacement-baignoire-par-douche/", objet: "transformation de baignoire en douche", sujet: "prix du remplacement d’une baignoire par une douche", travail: "la salle de bain",
  meta: ["Prix remplacement baignoire par douche, Paris IDF | Mosa Renov", "Prix du remplacement d’une baignoire par une douche à Paris et en Île-de-France : receveur, étanchéité, carrelage, paroi, aides. Devis à votre budget."],
  court: "Prix du remplacement de baignoire par une douche", h1: "Prix du remplacement de baignoire par douche à Paris et en IDF",
  intro: "Le prix du remplacement d’une baignoire par une douche dépend de ce qu’on garde. On peut ne toucher qu’au coin de la baignoire et garder le reste de la salle de bain : c’est souvent ce qui rend le projet raisonnable.",
  photo: ["baignoire-bleue-fenetre", "Baignoire bleue sous une fenêtre"],
  bref: "Le coût d’un remplacement de baignoire par une douche dépend du type de douche (receveur extra-plat ou douche à l’italienne), des murs à refaire autour, de la paroi, de la robinetterie et des équipements de sécurité. Pour les personnes âgées ou handicapées, des aides existent, sous conditions. Nous partons de votre budget.",
  reperes: [["Chantier", "Deux à cinq jours"], ["Le plus simple", "Receveur extra-plat"], ["Aides", "Pour l’autonomie"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix", "Le coin douche seul, ou plus.", [
    ["Douche", "À l’italienne, sol à creuser", "Receveur extra-plat", "/renovation-interieure/renovation-salle-de-bain/remplacement-baignoire-par-douche/"],
    ["Murs", "Carrelage à refaire sur toute la hauteur", "Panneaux muraux ou carrelage gardé"],
    ["Paroi", "Sur mesure, porte pivotante", "Paroi fixe standard"],
    ["Sécurité", "Siège, barres, sol antidérapant", "Équipement standard"],
    ["Plomberie", "Évacuation à déplacer", "Évacuation de la baignoire réutilisée"],
  ]],
  points: ["Ce que comprend le remplacement", "Un chantier court, si tout est prévu.", [
    ["La dépose de la baignoire", "Et son évacuation", "Souvent en fonte, lourde à descendre."],
    ["Le receveur et l’étanchéité", "Le cœur du projet", "Un receveur extra-plat ou une forme de pente carrelée.", P + "douche-a-l-italienne/", "La douche à l’italienne"],
    ["Les murs", "Carrelage ou panneaux", "Une finition étanche sur toute la zone de douche."],
    ["La paroi et la robinetterie", "Le confort", "Mitigeur thermostatique conseillé : pas de brûlure possible."],
  ]],
  extra: { b: "accords", titre: "Aides pour adapter sa salle de bain", texte: "Pour les personnes âgées ou en situation de handicap, sous conditions de ressources et d’âge.", liste: [
    ["MaPrimeAdapt’", "Anah", "Pour adapter le logement à la perte d’autonomie, sous conditions"],
    ["Crédit d’impôt", "Équipements pour l’autonomie", "Selon la loi de finances en vigueur, à vérifier l’année des travaux"],
    ["Caisses de retraite", "Aides locales", "Selon la caisse et la commune"],
  ] },
  astuces: ["Changer sa baignoire sans tout refaire", "Ce qui garde le chantier court.", [
    ["Garder l’évacuation", "On réutilise celle de la baignoire."],
    ["Un receveur extra-plat", "Une marche de quelques centimètres seulement."],
    ["Ne refaire que le coin douche", "Le reste de la salle de bain reste en place."],
    ["Une paroi fixe", "Simple, propre, sans rail."],
  ]],
  questions: [
    ["Combien coûte le remplacement d’une baignoire par une douche ?", "Il dépend du type de douche, des murs et de la paroi. Envoyez une photo et votre budget : nous vous dirons si l’on peut ne toucher qu’au coin de la baignoire."],
    ["Combien de temps durent les travaux ?", "Deux à cinq jours en général, séchage de l’étanchéité compris."],
    ["Peut-on faire une douche sans marche ?", "Souvent oui, avec une douche à l’italienne. Dans un plancher ancien, il faut parfois relever le sol de la pièce."],
    ["Existe-t-il des aides ?", "Oui, pour les personnes âgées ou en situation de handicap : MaPrimeAdapt’ de l’Anah et parfois des aides de caisses de retraite, sous conditions."],
    ["Faut-il refaire toute la salle de bain ?", "Non. On peut ne refaire que la zone de la baignoire, si le reste est en bon état."],
  ],
  voisins: [P, "/renovation-interieure/renovation-salle-de-bain/remplacement-baignoire-par-douche/", P + "douche-a-l-italienne/", P + "renovation-salle-de-bain/", B, P + "pose-carrelage/", EAU + "plomberie-renovation/", B + "salle-de-bain-cle-en-main/", Z + "paris-15/", D94, D77],
  region: ["Remplacer une baignoire en Île-de-France", "À Paris, la baignoire en fonte se descend souvent par l’escalier en morceaux. Dans les résidences des années 1970 de petite couronne, les salles de bain sont standard et se transforment vite. En maison, en grande couronne, on en profite souvent pour une douche de plain-pied plus large."],
});

export const prixTableau = guide({
  chemin: P + "tableau-electrique/", objet: "tableau électrique", sujet: "prix d’un tableau électrique", travail: "l’électricité ou la plomberie",
  meta: ["Prix tableau électrique à Paris et en IDF | Mosa Renov", "Prix du remplacement d’un tableau électrique à Paris et en Île-de-France : rangées, différentiels, terre, mise aux normes. Devis à votre budget."],
  court: "Prix d’un tableau électrique", h1: "Prix d’un tableau électrique à Paris et en Île-de-France",
  intro: "Le prix d’un tableau électrique dépend de ce qui arrive dedans. Changer un coffret sur une installation saine prend une journée. Remettre aux normes des circuits sans terre ni différentiel, c’est un autre chantier.",
  photo: ["electricien-mesure-tableau", "Électricien qui mesure un tableau électrique"],
  bref: "Le coût d’un tableau électrique dépend du nombre de rangées, des interrupteurs différentiels et disjoncteurs, de l’état des circuits, de la prise de terre et d’un éventuel déplacement du tableau. Une mise aux normes complète ajoute des contrôles et souvent des circuits. Nous partons de votre budget.",
  reperes: [["Remplacement", "Une journée"], ["Obligatoire", "Différentiels 30 mA"], ["Contrôle", "Repérage et essais"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix d’un tableau", "Le coffret est la partie simple.", [
    ["Taille", "Trois ou quatre rangées, beaucoup de circuits", "Une ou deux rangées", ELEC + "tableau-electrique/"],
    ["Circuits", "Sans terre, fils en tissu, à reprendre", "Circuits récents et repérés", ELEC + "mise-aux-normes-electrique/"],
    ["Terre", "Prise de terre absente ou mauvaise", "Terre conforme mesurée"],
    ["Emplacement", "Tableau à déplacer, gaine à refaire", "Tableau gardé à sa place"],
    ["Nouveaux usages", "Borne de recharge, plaque, pompe à chaleur", "Usages inchangés", ELEC + "borne-de-recharge/"],
  ]],
  points: ["Ce que comprend un nouveau tableau", "Les lignes d’un devis sérieux.", [
    ["Le coffret", "Avec de la réserve", "Des places libres pour les circuits de demain."],
    ["Les protections", "Différentiels et disjoncteurs", "Interrupteurs différentiels 30 mA, un disjoncteur par circuit."],
    ["Le raccordement", "Circuit par circuit", "Chaque fil identifié, serré, repéré."],
    ["Les essais", "Avant de partir", "Contrôle de la terre, test des différentiels, schéma laissé dans le tableau."],
  ]],
  astuces: ["Un tableau électrique au juste prix", "Ce qui évite les mauvaises surprises.", [
    ["Garder le tableau à sa place", "Pas de gaine ni de saignée à refaire."],
    ["Prévoir les usages futurs", "Une borne, une plaque : la place est prévue d’avance.", ELEC + "borne-de-recharge/"],
    ["Un diagnostic avant", "On sait si les circuits suivent."],
    ["Avec la rénovation électrique", "Un seul chantier si les circuits sont à refaire.", P + "renovation-electrique-maison/"],
  ]],
  questions: [
    ["Combien coûte le remplacement d’un tableau électrique ?", "Il dépend du nombre de circuits, des protections et de l’état de l’installation. Envoyez une photo de votre tableau et votre budget : nous vous dirons s’il suffit de le changer."],
    ["Quand faut-il changer son tableau électrique ?", "Fusibles en porcelaine, absence de différentiel 30 mA, disjoncteurs qui sautent, odeur de chaud : il est temps d’appeler."],
    ["Combien de temps dure le remplacement ?", "Une journée en général. Le courant est coupé quelques heures."],
    ["Faut-il une attestation Consuel ?", "Elle est obligatoire pour une installation neuve ou entièrement rénovée avec mise hors tension par le distributeur. Pour un simple changement de tableau, ce n’est en général pas le cas."],
    ["Quelle TVA pour un tableau électrique ?", "En général 10 % dans un logement de plus de deux ans."],
  ],
  voisins: [P, ELEC + "tableau-electrique/", ELEC + "mise-aux-normes-electrique/", ELEC + "renovation-electrique/", P + "renovation-electrique-maison/", ELEC + "borne-de-recharge/", ELEC, A, Z + "paris-20/", D93, D91],
  region: ["Des tableaux électriques partout en Île-de-France", "À Paris, beaucoup de tableaux sont encore à fusibles dans les immeubles anciens, parfois dans une gaine palière commune. En petite couronne, les installations des années 1970 manquent souvent de terre et de différentiels. En maison, l’arrivée d’une borne ou d’une pompe à chaleur oblige souvent à agrandir le tableau."],
});

export const prixElectrique = guide({
  chemin: P + "renovation-electrique-maison/", objet: "rénovation électrique", sujet: "prix de la rénovation électrique d’une maison", travail: "l’électricité ou la plomberie",
  meta: ["Prix rénovation électrique maison, Paris et IDF | Mosa Renov", "Prix de la rénovation électrique d’une maison à Paris et en Île-de-France : tableau, câblage, saignées, appareillage, contrôle. Devis à votre budget."],
  court: "Prix de la rénovation électrique d’une maison", h1: "Prix de rénovation électrique de maison à Paris et en IDF",
  intro: "Le prix de la rénovation électrique d’une maison dépend de l’ampleur et des murs. Reprendre quelques circuits et le tableau n’a rien à voir avec tout recâbler dans des murs en pierre.",
  photo: ["prise-demontee-fils", "Prise électrique démontée, fils apparents"],
  bref: "Le coût d’une rénovation électrique dépend de son ampleur (partielle ou complète), de la surface, des murs (placo ou pierre), du tableau, du nombre de points et d’options comme l’éclairage encastré, les extérieurs ou le pilotage. Une installation entièrement refaite demande en principe une attestation de conformité. Nous partons de votre budget.",
  reperes: [["Partielle", "Quelques jours"], ["Complète", "Deux à quatre semaines"], ["Murs en pierre", "Plus de saignées"], ["Notre façon", "Partir de votre budget"]],
  facteurs: ["Ce qui fait varier le prix", "L’ampleur, puis les murs.", [
    ["Ampleur", "Tout recâbler, tous les circuits", "Tableau et quelques circuits", ELEC + "renovation-electrique/"],
    ["Murs", "Pierre, brique, béton", "Cloisons en placo, doublages"],
    ["Points", "Beaucoup de prises, d’éclairages, de commandes", "Le minimum de la norme"],
    ["Occupation", "Maison habitée et meublée", "Maison vide pendant les travaux"],
    ["Options", "Volets et chauffage pilotés, extérieur", "Installation classique", ELEC + "eclairage-spots-led/"],
  ]],
  points: ["Ce que comprend une rénovation électrique", "Pour comparer deux devis.", [
    ["Le tableau", "Le point de départ", "Avec protections différentielles et réserve.", P + "tableau-electrique/", "Le prix du tableau"],
    ["Les circuits", "Câbles et gaines", "Dimensionnés selon la norme NF C 15-100."],
    ["Les saignées et rebouchages", "Souvent oubliés", "Rebouchés et prêts à peindre."],
    ["Le contrôle", "À la fin", "Essais, repérage, et attestation de conformité si l’installation est entièrement refaite.", ELEC + "mise-aux-normes-electrique/", "La mise aux normes"],
  ]],
  astuces: ["Rénover l’électricité dans son budget", "Ce qui fait gagner sans rogner la sécurité.", [
    ["Garder les circuits sains", "Un diagnostic dit ce qui peut rester."],
    ["Passer dans les doublages", "Moins de saignées dans les murs anciens.", PLACO + "doublage-isolation-interieure/"],
    ["Coupler avec les autres travaux", "Avant les peintures et les sols, pas après.", R + "renovation-maison/"],
    ["Prévoir l’avenir", "Fourreaux en attente pour une borne ou une pompe à chaleur."],
  ]],
  questions: [
    ["Combien coûte la rénovation électrique d’une maison ?", "Elle dépend de l’ampleur, de la surface et des murs. Donnez-nous la surface, l’âge de l’installation et votre budget : nous vous dirons ce qu’il faut refaire et ce qui peut rester."],
    ["Faut-il tout refaire ?", "Pas toujours. Un diagnostic sépare les circuits sains de ceux à reprendre. La sécurité, elle, ne se négocie pas : terre et différentiels sont indispensables."],
    ["Peut-on habiter la maison pendant les travaux ?", "Oui, en travaillant pièce par pièce et en gardant toujours des circuits en service."],
    ["Faut-il une attestation Consuel ?", "Pour une installation entièrement refaite avec coupure par le distributeur, oui en principe. Nous la préparons."],
    ["Quelle TVA pour la rénovation électrique ?", "En général 10 % dans un logement de plus de deux ans."],
  ],
  voisins: [P, ELEC + "renovation-electrique/", ELEC + "mise-aux-normes-electrique/", P + "tableau-electrique/", ELEC + "eclairage-spots-led/", ELEC, R + "renovation-maison/", P + "renovation-maison/", D95, D77, D78],
  region: ["L’électricité des maisons d’Île-de-France", "Les meulières de la petite couronne ont souvent des circuits refaits par morceaux au fil des décennies. Les pavillons des années 1970 de l’Essonne, du Val-d’Oise ou de Seine-et-Marne manquent de prises et de terre. Nous connaissons ces installations, et ce qu’on peut en garder."],
});
