import { typo } from "@/lib/typo";
import type { Question } from "@/components/Questions";

export const chemin = "/prix/";
const R = "/renovation-interieure/";

export const meta = {
  titre: "Prix des travaux de rénovation à Paris et IDF | Mosa Renov",
  description:
    "Prix des travaux à Paris et en Île-de-France : ce qui fait monter la note, métier par métier, et comment la faire baisser. Nous nous adaptons à votre budget.",
};

export const entree = typo({
  titre: "Le prix des travaux de rénovation à Paris et en Île-de-France",
  texte: "Le bon prix, c’est celui que vous pouvez mettre. Listez vos travaux, donnez votre budget, et nous cherchons ensemble comment faire tenir l’un dans l’autre.",
  exemple: "Votre liste, par exemple",
});

export const bref = typo({
  texte:
    "Le prix des travaux de rénovation à Paris dépend de quatre choses : l’état de ce qui est dans les murs, l’étage, les matériaux et ce que l’on déplace. Nous n’affichons pas de tarif au m², parce qu’il ne dit rien de votre logement. Vous nous donnez un budget, nous vous disons franchement ce qu’il permet, et le devis se discute.",
  reperes: [
    ["Le devis", "Gratuit, détaillé ligne par ligne"],
    ["La discussion", "Avant de signer, poste par poste"],
    ["Les options", "Chiffrées à part, pour garder la main"],
    ["L’acompte", "20 à 30 % à la commande, c’est l’usage"],
  ] as [string, string][],
});

/** Les travaux que l'on peut réunir dans une même demande. */
export type Article = { id: string; nom: string; astuce: string; unite: string; pas: number; depart: number; plafond: number };
export type Choix = { id: string; quantite: number };
export const articles = typo<Article[]>([
  { id: "peinture", nom: "Peinture des murs et plafonds", astuce: "Videz la pièce, nous allons plus vite", unite: "m²", pas: 10, depart: 110, plafond: 600 },
  { id: "poncage", nom: "Ponçage et vitrification du parquet", astuce: "Toutes les pièces le même jour", unite: "m²", pas: 5, depart: 35, plafond: 250 },
  { id: "bain", nom: "Salle de bain", astuce: "L’eau reste où elle arrive", unite: "", pas: 1, depart: 1, plafond: 4 },
  { id: "tableau", nom: "Tableau électrique", astuce: "Les circuits sains sont conservés", unite: "", pas: 1, depart: 1, plafond: 2 },
  { id: "cuisine", nom: "Cuisine", astuce: "Nous posons aussi vos meubles", unite: "", pas: 1, depart: 1, plafond: 2 },
  { id: "parquet", nom: "Parquet neuf", astuce: "Le contrecollé se pose sur l’ancien sol", unite: "m²", pas: 5, depart: 30, plafond: 250 },
  { id: "carrelage", nom: "Carrelage", astuce: "Un format courant, moins de coupes", unite: "m²", pas: 5, depart: 15, plafond: 250 },
  { id: "placo", nom: "Cloison ou doublage en placo", astuce: "Groupez les cloisons en une seule visite", unite: "m²", pas: 5, depart: 20, plafond: 250 },
  { id: "plafond", nom: "Faux plafond", astuce: "Seulement là où il cache quelque chose", unite: "m²", pas: 5, depart: 20, plafond: 250 },
  { id: "wc", nom: "WC suspendu", astuce: "À la même place que l’ancien", unite: "", pas: 1, depart: 1, plafond: 4 },
  { id: "mur", nom: "Ouverture dans un mur porteur", astuce: "Une ouverture plus étroite, une poutre plus légère", unite: "", pas: 1, depart: 1, plafond: 2 },
  { id: "dressing", nom: "Dressing sur mesure", astuce: "Façades sur mesure, caissons standard", unite: "", pas: 1, depart: 1, plafond: 4 },
]);

export const exemple: Choix[] = [{ id: "peinture", quantite: 110 }, { id: "poncage", quantite: 35 }, { id: "bain", quantite: 1 }, { id: "tableau", quantite: 1 }];

export const composer = typo({
  titre: "Listez vos travaux, donnez votre budget",
  texte: "Cochez, ajustez les quantités, puis écrivez la somme que vous voulez y mettre. Nous vous rappelons avec une proposition qui tient dedans, ou qui s’en approche au plus près.",
  note: "Pour la peinture, comptez deux fois et demie la surface au sol : un séjour de 20 m² donne à peu près 50 m² de murs.",
});

export type Tarif = { nom: string; haut: string; bas: string; chemin?: string };
export const tableau = typo({
  titre: "Ce qui fait le prix, métier par métier",
  texte: "Pour chaque métier, ce qui alourdit la facture, puis ce que nous proposons pour l’alléger.",
  groupes: [
    { nom: "Logement entier", lignes: [
      { nom: "Rénovation d’appartement", haut: "Des réseaux anciens, un étage sans ascenseur", bas: "Garder la place de la cuisine et de la salle de bain", chemin: "/prix/renovation-appartement-paris/" },
      { nom: "Rénovation de maison", haut: "Une toiture ou des murs humides", bas: "Travailler par étapes et profiter des aides", chemin: "/prix/renovation-maison/" },
      { nom: "Rénovation haut de gamme", haut: "Le sur-mesure dans toutes les pièces", bas: "Le réserver aux pièces où l’on reçoit", chemin: R + "renovation-appartement-paris/renovation-appartement-luxe-paris/" },
    ] },
    { nom: "Salle de bain et cuisine", lignes: [
      { nom: "Salle de bain", haut: "Des évacuations à déplacer", bas: "Garder le plan, changer tout le reste", chemin: "/prix/renovation-salle-de-bain/" },
      { nom: "Douche à l’italienne", haut: "Un sol trop mince", bas: "Un receveur extra-plat posé à fleur", chemin: "/prix/douche-a-l-italienne/" },
      { nom: "Baignoire remplacée par une douche", haut: "Des murs à recarreler en entier", bas: "Des panneaux muraux posés sur l’ancien carrelage", chemin: "/prix/remplacement-baignoire-par-douche/" },
      { nom: "WC suspendu", haut: "Un mur creux à renforcer", bas: "Un bâti autoportant, sans toucher au mur", chemin: "/prix/pose-wc-suspendu/" },
      { nom: "Cuisine", haut: "Les façades, la pierre, les appareils", bas: "Des caissons standard et un beau plan de travail", chemin: "/prix/renovation-cuisine/" },
      { nom: "Pose de cuisine seule", haut: "Des murs qui ne sont pas d’aplomb", bas: "Nous fournir le plan avant la livraison", chemin: "/prix/pose-de-cuisine/" },
    ] },
    { nom: "Sols", lignes: [
      { nom: "Pose de parquet", haut: "Le point de Hongrie, le chêne massif", bas: "Un contrecollé en pose droite", chemin: "/prix/pose-parquet/" },
      { nom: "Ponçage de parquet", haut: "Des lames à remplacer, une ancienne colle", bas: "Tout poncer en une fois, logement vide", chemin: "/prix/poncage-parquet/" },
      { nom: "Vitrification", haut: "Un bois taché ou creusé", bas: "Un simple égrenage si le vernis est sain", chemin: "/prix/vitrification-parquet/" },
      { nom: "Carrelage", haut: "Les grands formats et la mosaïque", bas: "Un format courant, posé droit", chemin: "/prix/pose-carrelage/" },
    ] },
    { nom: "Murs et plafonds", lignes: [
      { nom: "Peinture", haut: "Des murs à reprendre entièrement", bas: "Vider les pièces et limiter les couleurs", chemin: "/metiers/peinture/" },
      { nom: "Pose de placo", haut: "L’isolation phonique, les courbes", bas: "Grouper toutes les cloisons", chemin: "/prix/pose-placo/" },
      { nom: "Faux plafond", haut: "Les décaissés et la lumière cachée", bas: "Un plafond droit, des spots bien placés", chemin: "/prix/faux-plafond/" },
      { nom: "Ouverture de mur porteur", haut: "La largeur de l’ouverture", bas: "Deux passages plus étroits au lieu d’un grand", chemin: "/prix/ouverture-mur-porteur/" },
      { nom: "Dressing sur mesure", haut: "Les tiroirs et les portes pleine hauteur", bas: "Un intérieur simple derrière de belles portes", chemin: "/prix/dressing-sur-mesure/" },
    ] },
    { nom: "Électricité", lignes: [
      { nom: "Tableau électrique", haut: "Une installation sans terre", bas: "Réutiliser les circuits déjà conformes", chemin: "/prix/tableau-electrique/" },
      { nom: "Électricité d’une maison", haut: "Les étages et les murs pleins", bas: "La faire avant les peintures, jamais après", chemin: "/prix/renovation-electrique-maison/" },
    ] },
    { nom: "Extérieur et extension", lignes: [
      { nom: "Extension de maison", haut: "Les fondations et les grandes baies", bas: "Une forme simple, sur un terrain préparé", chemin: "/prix/extension-maison/" },
      { nom: "Surélévation", haut: "Des murs à renforcer", bas: "Une ossature bois, plus légère", chemin: "/prix/surelevation-maison/" },
      { nom: "Véranda", haut: "Un toit tout en verre", bas: "Un toit plein avec un puits de lumière", chemin: "/prix/veranda/" },
      { nom: "Rénovation de toiture", haut: "Une charpente abîmée", bas: "Reprendre un pan à la fois", chemin: "/prix/renovation-toiture/" },
    ] },
  ] as { nom: string; lignes: Tarif[] }[],
});

export const lire = typo({
  titre: "Comment lire un devis",
  texte: "Un devis trop court coûte souvent plus cher qu’un devis trop long. Voici les lignes à chercher avant de signer, chez nous comme chez les autres.",
  points: [
    { id: "qui", court: "Qui", titre: "Une entreprise que l’on peut retrouver", texte: "Nom, adresse, numéro SIRET, et le nom de son assureur en décennale. Demandez l’attestation et vérifiez que le métier concerné y figure bien." },
    { id: "quoi", court: "Le détail", titre: "Des quantités, pas des forfaits", texte: "« Peinture séjour, forfait » ne veut rien dire. « 52 m² de murs, deux couches, enduit compris » se compare. C’est la seule façon de mettre deux devis côte à côte." },
    { id: "avant", court: "La préparation", titre: "Ce qui se fait avant", texte: "Protections, dépose, rebouchage, enduit. Le devis le moins cher est souvent celui qui a oublié cette partie. Elle revient plus tard, en supplément." },
    { id: "dechets", court: "Les gravats", titre: "Où partent les gravats", texte: "La loi demande d’indiquer la quantité estimée de déchets, leur enlèvement et le lieu où ils seront déposés, avec le coût. Dans un immeuble sans ascenseur, cette ligne compte." },
    { id: "tva", court: "La TVA", titre: "Le bon taux, sur la bonne ligne", texte: "10 % pour la plupart des travaux dans un logement de plus de deux ans, 5,5 % pour la rénovation énergétique, 20 % pour le reste. Le total qui vous engage est le total TTC." },
    { id: "quand", court: "Les dates", titre: "Un début, une durée, une limite", texte: "La date de démarrage, la durée du chantier et la durée de validité de l’offre doivent y être. Sans elles, personne n’est en retard." },
    { id: "signer", court: "La signature", titre: "« Bon pour accord »", texte: "Une fois signé avec cette mention, le devis vaut contrat pour vous et pour l’entreprise. Un acompte de 20 à 30 % est courant. Au-delà, demandez pourquoi." },
  ],
  sources: [
    { nom: "Service-Public, le devis", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31144" },
    { nom: "ABC Travaux, l’acompte", url: "https://abctravaux.org/prix-travaux-au-m2/" },
  ],
});

export const ecarts = typo({
  titre: "Les surprises qui coûtent, et la parade",
  texte: "Deux appartements de même surface, deux étages d’écart, et le budget n’est plus le même. Autant en parler avant.",
  liste: [
    { nom: "Un étage sans ascenseur", prix: "Le monte-charge", texte: "Un monte-charge en façade se loue à la journée. On groupe les livraisons et les gravats pour n’en payer qu’une ou deux." },
    { nom: "De l’amiante ou du plomb", prix: "Le diagnostic", texte: "Fréquent avant 1949 pour le plomb, avant juillet 1997 pour l’amiante. Cherché avant le devis, il ne vous surprend pas au milieu du chantier." },
    { nom: "Un mur à ouvrir", prix: "L’étude", texte: "Il faut une étude de structure et un vote en copropriété. Parfois, ouvrir une cloison voisine donne le même espace sans elle.", chemin: "/metiers/maconnerie/ouverture-mur-porteur/", lien: "Ouvrir un mur porteur" },
    { nom: "Un architecte", prix: "Quand il faut", texte: "Utile quand on redistribue tout ou que l’on touche à la façade. Pour une cuisine ou une salle de bain, on s’en passe souvent." },
    { nom: "Ce que l’on découvre", prix: "Une réserve", texte: "Un plancher creux, une colonne percée. Gardez 10 à 15 % de côté dans l’ancien. Si la réserve ne sert pas, elle reste à vous." },
  ],
});

export const tva = typo({
  titre: "Quel taux de TVA pour vos travaux ?",
  liste: [
    { taux: "5,5 %", nom: "L’énergie", texte: "Isolation, ventilation double flux, certaines pompes à chaleur, si le logement a plus de deux ans et que le matériel respecte les critères." },
    { taux: "10 %", nom: "La rénovation", texte: "Améliorer, transformer, aménager ou entretenir un logement de plus de deux ans. C’est le taux de la plupart de nos chantiers." },
    { taux: "20 %", nom: "Le reste", texte: "Bureaux et commerces, agrandissement de plus de 10 % de la surface, et tout ce que vous achetez vous-même en magasin." },
  ],
  source: { nom: "Service-Public, vérifié en février 2026", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23568?lang=fr" },
});

export const faq = typo({
  titre: "Vos questions sur les prix",
  liste: [
    { q: "Quel est le prix au m² d’une rénovation d’appartement à Paris ?", r: "Un prix au m² ne veut pas dire grand-chose avant d’avoir vu le logement : deux appartements voisins peuvent demander des travaux très différents. Nous partons de votre budget et de votre liste. Après une visite, vous avez un devis détaillé, et nous en discutons.", chemin: R + "renovation-appartement-paris/", lien: "La rénovation d’appartement" },
    { q: "Peut-on négocier le prix des travaux ?", r: "Oui, et nous préférons que vous le demandiez. On peut changer un matériau, garder un élément, décaler une pièce ou vous laisser une partie du travail. Ce que l’on ne rogne pas : l’étanchéité, l’électricité et la structure." },
    { q: "J’ai déjà un devis d’une autre entreprise. Pouvez-vous faire mieux ?", r: "Montrez-le-nous. Nous comparons ligne par ligne, nous vous disons ce qui manque ou ce qui est en trop, et nous voyons ce que nous pouvons proposer." },
    { q: "Pourquoi les travaux coûtent-ils plus cher à Paris ?", r: "La main-d’œuvre y est plus chère qu’ailleurs en France. S’y ajoutent le stationnement, les étages sans ascenseur, les horaires imposés par la copropriété et des immeubles anciens où rien n’est d’équerre." },
    { q: "Pourquoi un petit appartement coûte-t-il plus cher au m² ?", r: "Parce qu’un studio a besoin d’une cuisine, d’une salle de bain et d’un tableau électrique, comme un trois-pièces. Ces postes se répartissent simplement sur moins de mètres carrés.", chemin: R + "renovation-appartement-paris/renovation-studio-paris/", lien: "Rénover un studio" },
    { q: "Le devis est-il gratuit ?", r: "Oui, chez nous le devis est gratuit et ne vous engage à rien. La loi laisse chaque entreprise libre de faire payer les siens, à condition de vous le dire avant." },
    { q: "Combien de devis faut-il demander ?", r: "Trois suffisent, à partir de la même liste de travaux. Comparez les quantités avant de comparer les totaux. Un devis beaucoup plus bas que les deux autres a presque toujours oublié quelque chose." },
    { q: "Quel acompte verser à la commande ?", r: "20 à 30 % du total, c’est l’usage. Le reste se règle au fil de l’avancement, et le solde à la réception, une fois les dernières retouches faites." },
    { q: "Peut-on acheter soi-même les matériaux pour payer moins ?", r: "C’est possible, mais vous les payez avec une TVA à 20 % au lieu de 10 %, et vous en devenez responsable : retard de livraison, carreau manquant, défaut. Cela vaut la peine pour un coup de cœur, rarement pour la colle et les plaques." },
  ] as Question[],
});
