import { BOIS, D77, D78, D91, D92, D94, D95, EAU, MACON, P, X, Z } from "@/content/liens";
import { fiche } from "@/lib/fiche";

const V = "/extension-maison/";
const E = "/metiers/renovation-energetique/";
const T = X + "toiture/";

export const prixExtension = fiche({
  chemin: P + "extension-maison/", sujet: "prix d’une extension de maison", travail: "une extension",
  meta: ["Prix extension maison au m² à Paris et IDF | Mosa Renov", "Prix d’une extension de maison au m² à Paris et en Île-de-France : ce qui fait varier le coût, bois ou parpaing, fondations, finitions. Un devis à votre budget."],
  court: "Prix d’une extension",
  h1: "Prix d’une extension de maison à Paris et en Île-de-France",
  intro: "Le prix d’une extension de maison au m² ne veut pas dire grand-chose seul. Deux extensions de 25 m² peuvent varier du simple au double selon le sol, la technique et ce que l’on met dedans.",
  ancre: ["#postes", "Qu’est-ce qui pèse dans le prix ?"],
  photo: ["piece-ossature-plafond-isole", "Pièce en chantier, cloisons à ossature et plafond isolé"],
  bref: "Le coût d’une extension dépend de cinq choses : la surface, la technique (bois ou maçonnerie), le sol et les fondations, l’eau à amener (cuisine, salle de bain) et le niveau de finition. Les petites surfaces coûtent plus cher au m², car les fondations, le raccord et le toit ne se divisent pas. Nous ne publions pas de tarif au m² : nous partons de votre budget.",
  reperes: [["Petite surface", "Plus chère au m²"], ["Pièce d’eau", "Le poste qui pèse le plus"], ["Sol argileux", "Fondations plus profondes"], ["Notre façon", "Partir de votre budget"]],
  blocs: [
    { b: "outil", id: "postes", titre: "Qu’est-ce qui pèse dans le prix de votre extension ?", texte: "Réglez votre projet. Les barres montrent où va l’effort, sans chiffre inventé.", craie: true, note: "Poids relatifs des postes, pour comparer des choix entre eux. Le chiffrage réel se fait après la visite." },
    { b: "tableau", id: "facteurs", titre: "Ce qui fait monter, ce qui fait baisser", texte: "Les mêmes mètres carrés, deux budgets très différents.", colonnes: ["Le poste", "Ce qui le fait monter", "Ce qui le fait baisser"], liste: [
      ["Fondations", "Sol argileux, terrain en pente, accès difficile", "Sol stable, étude de sol faite avant", V + "extension-maconnee/"],
      ["Structure", "Formes en L, grandes portées, étage", "Un rectangle simple, ossature bois", V + "extension-bois/"],
      ["Toiture", "Plusieurs pentes, raccord compliqué", "Toit plat ou une seule pente", T + "etancheite-terrasse/"],
      ["Menuiseries", "Grandes baies sur mesure, coulissants", "Tailles standard", BOIS + "fenetres/"],
      ["Intérieur", "Cuisine, salle de bain, plancher chauffant", "Chambre, bureau, séjour", EAU],
    ] },
    { b: "points", id: "comparer", titre: "Comparer les façons d’agrandir", texte: "Du mètre carré le plus simple au plus exigeant, en général.", liste: [
      ["Garage transformé", "Le plus simple", "Murs, toit et dalle existent déjà.", V + "transformation-garage/", "Le garage"],
      ["Combles aménagés", "Souvent raisonnable", "Selon la charpente et le plancher.", V + "amenagement-combles/", "Les combles"],
      ["Extension au sol", "Tout est à construire", "Fondations, murs, toit, raccord.", V, "L’extension"],
      ["Surélévation", "La plus technique", "Structure, toit refait, escalier.", P + "surelevation-maison/", "Le prix d’une surélévation"],
    ] },
    { b: "conseils", titre: "Comment nous chiffrons votre extension", texte: "Un devis poste par poste, que vous pouvez lire ligne à ligne.", photo: "chambre-claire-parquet-blond", alt: "Chambre claire au parquet blond, prête à vivre", droite: true, liste: [
      ["Une visite sur place", "Le terrain, l’accès, la maison, le sol."],
      ["Votre budget dès le départ", "Nous adaptons le projet à ce que vous voulez dépenser, pas l’inverse."],
      ["Des variantes", "Bois ou parpaing, toit plat ou en pente : chaque choix chiffré à part."],
      ["Les à-côtés nommés", "Étude de sol, architecte si besoin, taxe d’aménagement : rien de caché.", V + "permis-de-construire/", "Les démarches"],
    ] },
  ],
  budget: ["Agrandir au juste prix", "Nous vous disons ce que votre budget permet, et ce qu’on peut retirer sans regret.", [
    ["Commencer par l’existant", "Combles ou garage avant de construire.", V + "amenagement-combles/"],
    ["Une forme simple", "Un rectangle, une seule hauteur."],
    ["L’eau près de l’eau", "Une salle de bain contre la cuisine existante."],
    ["Des finitions en deux temps", "Le gros œuvre maintenant, certaines finitions plus tard."],
    ["Les aides sur l’isolation", "Quand l’extension s’accompagne d’une rénovation énergétique.", E],
  ]],
  faq: ["Vos questions sur le prix d’une extension", [
    ["Quel est le prix d’une extension de maison au m² ?", "Il n’existe pas de prix unique : le sol, la technique, l’accès et les pièces d’eau font tout varier. Donnez-nous votre budget et la surface voulue, nous vous dirons ce qui est possible."],
    ["Une extension bois coûte-t-elle moins cher ?", "Souvent un peu moins en fondations et en durée de chantier. À finitions égales, l’écart reste modéré. Le terrain départage.", V + "extension-bois/", "L’extension bois"],
    ["Pourquoi une petite extension coûte-t-elle plus cher au m² ?", "Parce que certains postes ne dépendent pas de la surface : le raccord à la maison, l’ouverture du mur, le dossier en mairie, l’installation du chantier."],
    ["Faut-il compter des taxes en plus ?", "Oui, la taxe d’aménagement sur la surface créée, déclarée dans les 90 jours après les travaux. La TVA sur une extension est en général à 20 %."],
    ["Pouvez-vous travailler avec un budget serré ?", "Oui. Nous ajustons la surface, la technique et les finitions pour tenir votre budget, et nous vous disons franchement si un choix ne vaut pas son coût."],
    ["Le devis est-il gratuit ?", "Oui, la visite et le devis sont gratuits et sans engagement."],
  ]],
  suite: ["Les autres repères de prix", "Et les pages des projets.", [P, P + "surelevation-maison/", P + "veranda/", V, V + "extension-bois/", V + "extension-maconnee/", V + "transformation-garage/", MACON, Z + "paris-15/", D78, D91]],
  region: ["Les prix varient aussi selon la commune", "Un chantier à Paris ou en proche couronne coûte plus en accès, en stationnement et en évacuation des gravats qu’une maison avec un grand jardin à Fontainebleau ou à Étampes. À Versailles, Rueil ou Saint-Maur, le secteur protégé ajoute parfois des exigences de matériaux. Nous en tenons compte dès la visite."],
});

export const prixSurelevation = fiche({
  chemin: P + "surelevation-maison/", sujet: "prix d’une surélévation de maison", travail: "une extension",
  meta: ["Prix surélévation maison à Paris et IDF | Mosa Renov", "Prix d’une surélévation de maison à Paris et en Île-de-France : étude de structure, renforts, ossature, toit, escalier. Devis à votre budget."],
  court: "Prix d’une surélévation",
  h1: "Prix d’une surélévation de maison à Paris et en Île-de-France",
  intro: "Le prix d’une surélévation de maison tient en une phrase : on paie un étage, un toit neuf et un escalier. Le reste dépend de ce que les murs du dessous peuvent porter.",
  ancre: ["#postes", "Qu’est-ce qui pèse dans le prix ?"],
  photo: ["tuiles-posees-rang-par-rang", "Tuiles posées rang par rang sur un toit neuf"],
  bref: "Le coût d’une surélévation dépend de la structure existante (faut-il renforcer les murs ou les fondations ?), de la technique de l’étage (souvent l’ossature bois), du toit neuf, de l’escalier et des finitions. L’étude de structure, faite avant tout, fixe la part la plus incertaine. Nous ne publions pas de prix au m² : nous partons de votre budget.",
  reperes: [["Avant tout", "L’étude de structure"], ["Toit", "Refait à neuf, compris"], ["Escalier", "Un poste à part entière"], ["Notre façon", "Partir de votre budget"]],
  blocs: [
    { b: "outil", id: "postes", titre: "Qu’est-ce qui pèse dans le prix de votre surélévation ?", texte: "Réglez votre projet. Les barres montrent où va l’effort, sans chiffre inventé.", craie: true, note: "Poids relatifs des postes, pour comparer des choix entre eux. Le chiffrage réel se fait après l’étude de structure." },
    { b: "tableau", id: "facteurs", titre: "Ce qui fait varier le prix d’une surélévation", texte: "La moitié de l’écart se joue sous l’étage, pas dedans.", colonnes: ["Le poste", "Ce qui le fait monter", "Ce qui le fait baisser"], liste: [
      ["Structure existante", "Murs fragiles, fondations à reprendre", "Murs sains, maçonnerie épaisse", MACON],
      ["Technique de l’étage", "Maçonnerie lourde", "Ossature bois légère", V + "extension-bois/"],
      ["Toiture", "Forme complexe, zinc ou ardoise imposés", "Toit plat ou deux pentes simples", T],
      ["Escalier", "Sur mesure, hélicoïdal", "Droit ou quart tournant", MACON + "creation-mezzanine/"],
      ["Accès au chantier", "Rue étroite, grue, autorisation de voirie", "Accès direct par le jardin"],
    ] },
    { b: "points", id: "inclus", titre: "Ce que comprend une surélévation", texte: "Pour comparer deux devis, vérifiez que tout y est.", liste: [
      ["Étude de structure", "Avant le devis ferme", "Sondages et calcul des charges."],
      ["Dépose et toit neuf", "Couverture comprise", "Le toit existant part, un toit neuf le remplace.", T + "renovation-toiture/", "La toiture"],
      ["L’étage lui-même", "Murs, plancher, isolation", "Avec les fenêtres et les réseaux.", E, "L’isolation"],
      ["La trémie et l’escalier", "Souvent oubliés", "Ils prennent de la place et du temps au rez-de-chaussée."],
    ] },
    { b: "conseils", titre: "Comment nous chiffrons une surélévation", texte: "En deux temps, pour ne jamais vous surprendre.", photo: "couvreur-encorde-toit", alt: "Couvreur encordé au travail sur un toit", droite: true, liste: [
      ["Un premier chiffrage", "À partir de la visite, avec une fourchette honnête."],
      ["Votre budget comme cadre", "Nous adaptons la surface et les finitions pour le tenir."],
      ["Le devis ferme après l’étude", "Quand on sait ce que portent les murs."],
      ["Le dossier en mairie", "Permis de construire et, si besoin, architecte partenaire.", V + "permis-de-construire/", "Les démarches"],
    ] },
  ],
  budget: ["Surélever sans exploser son budget", "Quelques choix pèsent plus que tous les autres.", [
    ["L’ossature bois", "Moins lourde, donc moins de renforts.", V + "extension-bois/"],
    ["Un toit à refaire de toute façon", "La couverture neuve est alors comptée une seule fois.", T + "renovation-toiture/"],
    ["Une surélévation partielle", "Ne relever qu’une partie du toit.", V + "surelevation/"],
    ["Les combles d’abord", "S’ils sont assez hauts, pas besoin de surélever.", V + "amenagement-combles/"],
    ["Un escalier simple", "Droit ou quart tournant."],
  ]],
  faq: ["Vos questions sur le prix d’une surélévation", [
    ["Quel est le prix d’une surélévation au m² ?", "Il varie beaucoup avec la structure existante et l’accès. Nous ne donnons pas de prix au m² en l’air : donnez-nous votre budget et la surface voulue, nous vous dirons ce qui est faisable."],
    ["Une surélévation coûte-t-elle plus qu’une extension au sol ?", "Souvent un peu plus au m², car il faut un toit neuf, un escalier et parfois des renforts. Mais elle ne prend rien au jardin, ce qui compte en petite couronne.", P + "extension-maison/", "Le prix d’une extension"],
    ["Combien coûte l’étude de structure ?", "Elle est faite par un bureau d’études. Son coût est modeste à côté du chantier, et elle évite les mauvaises surprises. Nous l’incluons dans le chiffrage."],
    ["Peut-on étaler les travaux ?", "Le gros œuvre doit se faire d’un coup, car le toit est ouvert. Les finitions intérieures de l’étage peuvent attendre quelques mois."],
    ["Une surélévation augmente-t-elle les impôts ?", "Oui, la surface créée entre dans la taxe d’aménagement et la taxe foncière. Elle se déclare dans les 90 jours après les travaux."],
    ["Le devis est-il gratuit ?", "Oui, la visite et le premier chiffrage sont gratuits."],
  ]],
  suite: ["Les autres repères de prix", "Et les pages pour bien préparer le projet.", [P, P + "extension-maison/", P + "veranda/", V + "surelevation/", V + "amenagement-combles/", V + "permis-de-construire/", T, T + "renovation-toiture/", Z + "paris-14/", D92, D94]],
  region: ["Surélever en petite couronne", "La plupart des surélévations que l’on nous demande sont à Montrouge, Malakoff, Clamart, Ivry, Vincennes ou Montreuil. Les rues y sont étroites : la grue, le stationnement et l’échafaudage sur trottoir demandent des autorisations, comptées dans le devis. En grande couronne, l’accès est plus simple."],
});

export const prixVeranda = fiche({
  chemin: P + "veranda/", sujet: "prix d’une véranda", travail: "une extension",
  meta: ["Prix d’une véranda à Paris et en Île-de-France | Mosa Renov", "Prix d’une véranda à Paris et en Île-de-France : surface, structure alu ou bois, toit, vitrage, dalle et chauffage. Devis à votre budget."],
  court: "Prix d’une véranda",
  h1: "Prix d’une véranda à Paris et en Île-de-France",
  intro: "Le prix d’une véranda se décide surtout sur trois lignes du devis : la structure, le toit et le vitrage. La surface vient ensuite.",
  ancre: ["#postes", "Qu’est-ce qui pèse dans le prix ?"],
  photo: ["verriere-montants-blancs", "Verrière à montants blancs vue de près, sous le ciel"],
  bref: "Le coût d’une véranda dépend de sa surface et de sa forme, de la structure (aluminium, bois, acier, PVC), du toit (plein, vitré ou mixte), du vitrage et de la dalle. Le chauffage et les stores s’ajoutent. Une forme rectangulaire et un toit en partie plein restent les choix les plus raisonnables. Nous partons de votre budget.",
  reperes: [["Forme", "Rectangulaire, plus simple"], ["Toit mixte", "Moins cher, plus confortable"], ["Dalle", "Comptée à part"], ["Notre façon", "Partir de votre budget"]],
  blocs: [
    { b: "outil", id: "postes", titre: "Qu’est-ce qui pèse dans le prix de votre véranda ?", texte: "Réglez votre projet. Les barres montrent où va l’effort, sans chiffre inventé.", craie: true, note: "Poids relatifs des postes, pour comparer des choix entre eux. Le chiffrage réel se fait après la visite." },
    { b: "tableau", id: "facteurs", titre: "Ce qui fait varier le prix d’une véranda", texte: "Chaque ligne, un choix que vous pouvez faire.", colonnes: ["Le poste", "Ce qui le fait monter", "Ce qui le fait baisser"], liste: [
      ["Forme", "Pans coupés, plusieurs pentes", "Un rectangle, une pente"],
      ["Structure", "Acier fin, bois sur mesure", "Aluminium standard", BOIS + "verriere-atelier/"],
      ["Toit", "Tout vitré à contrôle solaire", "En partie plein et isolé"],
      ["Ouvrants", "Coulissants à galandage, motorisés", "Coulissants simples, fixes"],
      ["Sol", "Plancher chauffant, grand format", "Dalle simple, chauffage d’appoint", EAU + "plancher-chauffant/"],
    ] },
    { b: "points", id: "oublis", titre: "Les postes qu’un devis de véranda oublie", texte: "Vérifiez qu’ils y sont avant de comparer.", liste: [
      ["La dalle et les fondations", "Rarement comprises", "Chez certains vendeurs, seule la structure est chiffrée.", V + "extension-maconnee/", "Les fondations"],
      ["Le raccord à la maison", "Gouttière, mur, étanchéité", "Le point où l’eau entre si c’est mal fait."],
      ["L’électricité", "Prises, éclairage, stores", "Une véranda sans prise ne sert qu’en été.", "/metiers/electricite/eclairage-spots-led/", "L’éclairage"],
      ["Le dossier en mairie", "Déclaration ou permis", "Selon la surface.", V + "permis-de-construire/", "Les démarches"],
    ] },
    { b: "etapes", titre: "Comment nous chiffrons votre véranda", texte: "Un devis complet, du sol au toit.", liste: [
      ["Visite", "Une heure", "Orientation, mur d’appui, sol, accès, vos envies."],
      ["Votre budget", "Dès le départ", "Nous adaptons la taille, la structure et le vitrage pour le tenir."],
      ["Deux variantes", "Sous une semaine", "Par exemple aluminium et toit mixte, ou acier et toit vitré."],
      ["Devis ferme", "Après vos choix", "Dalle, structure, pose, électricité, dossier : tout est écrit.", V + "veranda/", "La véranda"],
    ] },
  ],
  budget: ["Une véranda qui tient votre budget", "Ce qui change vraiment la facture, sans rien sacrifier au confort.", [
    ["Un toit en partie plein", "Moins cher et plus agréable l’été."],
    ["Des profilés standard", "Fabrication plus courte, prix plus doux."],
    ["Une forme simple", "Un rectangle contre la façade."],
    ["Rester sous 20 m²", "Une simple déclaration préalable.", V + "permis-de-construire/"],
    ["Chauffer avec l’existant", "Si le chauffage de la maison peut suivre.", EAU + "chauffage/"],
  ]],
  faq: ["Vos questions sur le prix d’une véranda", [
    ["Combien coûte une véranda ?", "Le prix dépend surtout de la structure, du toit et du vitrage, puis de la surface. Plutôt qu’un prix au m² trompeur, donnez-nous votre budget : nous vous dirons quelle véranda il permet."],
    ["Une véranda en aluminium est-elle moins chère qu’en bois ?", "En général oui, et elle ne demande pas d’entretien. Le bois a plus de charme contre une maison ancienne, l’acier plus de finesse."],
    ["Le toit vitré coûte-t-il plus cher ?", "Souvent oui, surtout avec un vitrage à contrôle solaire. Un toit en partie plein coûte moins et garde la véranda plus fraîche."],
    ["La dalle est-elle comprise dans le prix ?", "Chez nous, oui : nous chiffrons la véranda complète, de la dalle au raccord avec la maison. Vérifiez-le toujours sur les autres devis."],
    ["Une véranda augmente-t-elle les impôts ?", "Oui, close et couverte, elle crée de la surface taxable. Elle se déclare dans les 90 jours après les travaux."],
    ["Le devis est-il gratuit ?", "Oui, la visite et le devis sont gratuits et sans engagement."],
  ]],
  suite: ["Les autres repères de prix", "Et les pages pour choisir votre véranda.", [P, P + "extension-maison/", P + "surelevation-maison/", V + "veranda/", V + "extension-bois/", BOIS + "verriere-atelier/", EAU + "plancher-chauffant/", X + "amenagement-exterieur/", Z + "paris-16/", D95, D77]],
  region: ["Les vérandas d’Île-de-France", "Nous posons des vérandas autant à Paris, sur une cour du 16e ou du 20e, que dans les jardins de Chatou, d’Enghien-les-Bains ou de Chelles. Plus l’accès est simple, plus la pose est rapide. En secteur protégé, l’architecte des Bâtiments de France peut demander un acier fin ou un bois peint, ce que nous chiffrons dès la visite."],
});
