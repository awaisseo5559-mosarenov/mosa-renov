import type { Question } from "@/components/Questions";
import type { travaux } from "@/content/demande";
import { A, B, BOIS, C, ELEC, I, MACON, P, PEINTURE, PLACO, R, SOLS, X } from "@/content/liens";
import { typo } from "@/lib/typo";

export type ArticleConseil = {
  chemin: string;
  /** Date de la dernière vérification, au format AAAA-MM-JJ. */
  date: string;
  travail: (typeof travaux)[number];
  meta: [titre: string, description: string];
  court: string;
  h1: string;
  intro: string;
  /** Une phrase pour la page qui rassemble les conseils. */
  resume: string;
  photo: [nom: string, alt: string];
  bref: string;
  reperes: [string, string][];
  outil: [titre: string, texte: string, note?: string];
  sections: { id: string; titre: string; p: string[]; liste?: [string, string][]; lettre?: string[]; fin?: string }[];
  faq: Question[];
  suite: string[];
  sources?: { nom: string; url: string }[];
};

const K = "/conseils/", E = "/metiers/renovation-energetique/", AIDES = "/aides-financement/", GAR = "/garanties/", DEVIS = "/devis-gratuit/", HAUSS = A + "renovation-appartement-haussmannien/";
const D = "2026-12-25";
const article = (a: ArticleConseil): ArticleConseil => ({ ...typo({ ...a, meta: null, suite: null }), meta: a.meta, suite: a.suite } as ArticleConseil);

export const copropriete = article({
  chemin: K + "autorisation-travaux-copropriete/", date: D, travail: "la rénovation complète",
  meta: ["Autorisation de travaux en copropriété : le guide | Mosa Renov", "Autorisation de travaux en copropriété : ce qui se fait sans vote, ce qui passe en assemblée, la majorité, les délais et un modèle de lettre au syndic."],
  court: "Autorisation en copropriété", h1: "Autorisation de travaux en copropriété : faut-il un vote ?",
  intro: "Chez vous, vous êtes libre. Sauf quand le mur, le tuyau ou la fenêtre appartient aussi aux autres. Voici comment savoir s’il faut une autorisation de travaux, et comment l’obtenir du premier coup.",
  resume: "Ce que vous pouvez faire seul, ce qui passe au vote, et la lettre à envoyer au syndic.",
  photo: ["cour-immeuble-parisien", "Cour pavée d’un immeuble parisien, façade claire et portes en arc"],
  bref: "Une autorisation de travaux en copropriété est nécessaire dès que l’on touche aux parties communes ou à l’aspect extérieur de l’immeuble : mur porteur, colonne, façade, fenêtres différentes, groupe de climatisation. Elle se vote en assemblée générale, en principe à la majorité absolue de l’article 25, et toujours avant les travaux. Refaire son intérieur sans toucher au commun ne demande aucun vote.",
  reperes: [["Sans vote", "Peinture, cuisine, sols, électricité"], ["Avec vote", "Structure, colonnes, façade"], ["La convocation", "21 jours avant au moins"], ["La contestation", "Deux mois"]],
  outil: ["Mes travaux passent-ils au vote ?", "Choisissez les travaux. Sur l’immeuble en coupe, la partie concernée s’allume.", "Règles générales. Le règlement de copropriété de votre immeuble peut être plus strict."],
  sections: [
    { id: "libre", titre: "Ce que vous pouvez faire sans autorisation", p: [
      "Tout ce qui reste dans votre lot et ne gêne personne. Repeindre, changer une cuisine sur place, refaire l’électricité après votre compteur, poser un faux plafond, abattre une cloison légère : aucune assemblée n’a son mot à dire.",
      "Deux réserves. Le bruit d’abord : beaucoup de règlements fixent des horaires, et certains exigent une sous-couche acoustique quand on remplace une moquette par un [parquet](" + SOLS + "parquet/pose-parquet/). Les cloisons ensuite : dans un immeuble ancien, une cloison peut avoir pris du poids avec le temps. On vérifie [si elle porte](" + MACON + "ouverture-mur-porteur/) avant d’y toucher."] },
    { id: "vote", titre: "Ce qui demande un vote", p: ["La règle tient en une phrase : si cela traverse, supporte ou se voit de dehors, c’est l’affaire de tous."], liste: [
      ["La structure", "Un mur porteur, une poutre, un plancher, une trémie pour un escalier, même au milieu de votre salon."],
      ["Les réseaux communs", "La colonne d’eau, la descente des eaux usées, le conduit de fumée, le chauffage collectif."],
      ["L’aspect extérieur", "Des [fenêtres](" + BOIS + "fenetres/) d’une autre couleur, un volet roulant, un store, un groupe de climatisation."],
      ["Les espaces partagés", "Un bout de couloir, des combles, une courette. Les utiliser ne suffit pas, il faut les acheter : la majorité est alors plus forte."]] },
    { id: "majorite", titre: "Quelle majorité faut-il ?", p: [
      "Pour des travaux faits à vos frais qui touchent les parties communes ou l’extérieur, c’est l’article 25 de la loi de 1965 : plus de la moitié des voix de tous les copropriétaires, absents compris. C’est là que beaucoup de projets échouent, non par opposition, mais faute de monde.",
      "Il existe un rattrapage. Si le projet recueille au moins un tiers de toutes les voix, l’assemblée peut revoter aussitôt à la majorité simple des présents. Et pour acheter une partie commune, il faut la double majorité de l’article 26, c’est-à-dire la majorité des copropriétaires et les deux tiers des voix.",
      "Vous pouvez essayer différents scénarios sur notre page [immeuble et copropriété](" + I + "), avec la salle, les présents et les pouvoirs."] },
    { id: "dossier", titre: "Le dossier qui fait dire oui", p: ["Les voisins ne votent pas contre un mur, ils votent contre l’inconnu. Un bon dossier répond à leurs questions avant l’assemblée."], liste: [
      ["Un plan avant et après", "Lisible par quelqu’un qui n’est pas du métier."],
      ["L’étude de structure", "Pour un mur porteur, signée par un bureau d’études. Sans elle, le syndic a raison de refuser de mettre le sujet au vote."],
      ["L’attestation d’assurance", "La décennale de l’entreprise, avec la bonne activité. [Comment la lire](" + GAR + ")."],
      ["Le calendrier", "Les jours de bruit, les horaires, le passage des gravats, la protection de l’ascenseur."]],
      fin: "Pour un chantier de ce type, dites-le-nous dès la visite : nous réunissons ces pièces avec vous, à temps pour la convocation." },
    { id: "lettre", titre: "La lettre au syndic", p: ["Elle part en recommandé, le plus tôt possible. Les convocations sont envoyées au moins 21 jours avant l’assemblée, et l’ordre du jour est prêt bien avant. Deux ou trois mois d’avance ne sont pas de trop."], lettre: [
      "Madame, Monsieur,",
      "Je suis copropriétaire du lot n° …, au … étage. Je vous demande d’inscrire à l’ordre du jour de la prochaine assemblée générale la résolution suivante :",
      "« L’assemblée générale autorise M. ou Mme …, propriétaire du lot n° …, à réaliser à ses frais les travaux de … décrits dans le dossier joint, sous la surveillance de l’architecte de l’immeuble si l’assemblée le souhaite. Majorité de l’article 25. »",
      "Vous trouverez ci-joint le plan, l’étude technique, l’attestation d’assurance de l’entreprise et le calendrier prévu.",
      "Je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées."],
      fin: "Faites relire la résolution par le syndic : sa rédaction compte autant que le vote." },
    { id: "refus", titre: "Et si l’assemblée refuse ?", p: [
      "Demandez d’abord pourquoi. Souvent il manque une pièce, ou une réponse sur le bruit. Le même projet, mieux expliqué, a toutes ses chances à l’assemblée suivante.",
      "Si le refus vous paraît injustifié, vous avez deux mois après avoir reçu le procès-verbal pour le contester devant le tribunal judiciaire. Le juge peut aussi autoriser des travaux d’amélioration que l’assemblée a refusés. C’est long, et un avocat est nécessaire.",
      "Ne commencez jamais avant. Des travaux faits sans accord peuvent vous valoir une remise en état à vos frais, des années plus tard, et compliquer la vente."] },
  ],
  faq: [
    { q: "Faut-il une autorisation pour refaire sa salle de bain en copropriété ?", r: "Non si vous vous raccordez à vos propres évacuations. Oui si vous percez ou déplacez la colonne commune. Prévenez dans tous les cas le gardien pour la coupure d’eau.", chemin: B, lien: "La salle de bain" },
    { q: "Combien de temps faut-il pour obtenir l’accord ?", r: "Tout dépend de la date de l’assemblée, qui se tient souvent une fois par an. Écrivez dès que le projet est clair. Vous pouvez aussi demander une assemblée spéciale, à vos frais." },
    { q: "Le syndic peut-il donner l’autorisation lui-même ?", r: "Non. Il met la question à l’ordre du jour et applique la décision. Seule l’assemblée peut autoriser des travaux sur les parties communes. L’absence de réponse ne vaut pas accord." },
    { q: "Et la mairie ?", r: "C’est une démarche séparée. Dès que l’extérieur change, il faut en général une déclaration préalable, avec l’avis de l’architecte des Bâtiments de France dans les secteurs protégés, fréquents à Paris." },
    { q: "Un locataire peut-il demander des travaux à l’assemblée ?", r: "Non, la demande vient du propriétaire. Un locataire doit donc d’abord obtenir son accord écrit." },
  ],
  suite: [I, MACON + "ouverture-mur-porteur/", BOIS + "fenetres/", A, K + "planning-renovation-appartement/", K + "choisir-entreprise-renovation/"],
  sources: [{ nom: "Service-public.fr, travaux dans son appartement", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31513?lang=fr" }, { nom: "Service-public.fr, convocation de l’assemblée", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2615?lang=fr" }, { nom: "ANIL, travaux et majorités", url: "https://www.anil.org/votre-besoin/gerer-un-bien/copropriete/travaux-et-majorites/" }],
});

export const moulures = article({
  chemin: K + "moulures-parquet-cheminee/", date: D, travail: "la rénovation complète",
  meta: ["Moulures, parquet, cheminée : quoi garder ? | Mosa Renov", "Moulures, parquet et cheminée dans un appartement ancien : ce qui se nettoie, ce qui se répare, ce qui se refait, et dans quel ordre conduire les travaux."],
  court: "Moulures, parquet, cheminée", h1: "Moulures, parquet, cheminée : ce qu’il faut garder",
  intro: "C’est ce que l’on montre en premier aux amis, et ce qui disparaît le plus vite dans une rénovation pressée. Moulures, parquet, cheminée : presque tout se rattrape, à condition de ne pas commencer par la benne.",
  resume: "Nettoyer, réparer ou refaire : que faire des éléments anciens d’un appartement.",
  photo: ["plafond-rosace-platre", "Rosace en plâtre sculpté au centre d’un plafond ancien"],
  bref: "Moulures, parquet et cheminée se conservent dans la grande majorité des cas. Une moulure cassée se remoule à partir d’un morceau intact, un parquet massif se ponce plusieurs fois au cours de sa vie, un manteau de cheminée se recolle. Le plus grand risque n’est pas l’usure, c’est le chantier : on protège ces éléments avant tout le reste, et on les restaure en dernier.",
  reperes: [["Les moulures", "Se remoulent à l’identique"], ["Le parquet", "Se ponce plusieurs fois"], ["La cheminée", "Se garde, même sans feu"], ["À faire en premier", "Protéger"]],
  outil: ["Garder, réparer ou refaire ?", "Choisissez l’élément et son état. Les parties à reprendre changent de couleur.", "Repères tirés des techniques courantes. Une visite confirme toujours l’état réel."],
  sections: [
    { id: "regarder", titre: "Commencer par une demi-journée d’observation", p: [
      "Avant de choisir une couleur, prenez une lampe et faites le tour. Éclairez les murs de biais, soulevez un coin de moquette, ouvrez le tablier de la cheminée. On retrouve souvent un parquet entier sous un lino, ou une corniche cachée au-dessus d’un faux plafond.",
      "Photographiez chaque pièce et numérotez ce que vous déposez. Une plinthe rangée sans numéro ne retrouve jamais sa place.",
      "Dans un immeuble d’avant 1949, les anciennes couches de peinture peuvent contenir du plomb. On fait vérifier avant de poncer ou de décaper, surtout avec de jeunes enfants. Le sujet est détaillé dans [rénover un appartement ancien](" + A + "renovation-appartement-ancien/)."] },
    { id: "moulures", titre: "Les moulures : retrouver le dessin", p: [
      "Les moulures d’un plafond parisien sont en plâtre, parfois coulées en atelier puis scellées : c’est le staff. Avec le temps, chaque couche de peinture arrondit les creux, et les feuilles d’acanthe finissent en galets.",
      "On les dégage avec un décapant en pâte prévu pour le plâtre, à la spatule en bois. Pas de ponceuse, pas de décapeur thermique. Une fois propres, deux couches fines suffisent.",
      "S’il en manque un mètre, un staffeur prend une empreinte sur la partie intacte et coule la même. Si tout a disparu, une [corniche neuve](" + PLACO + "platre-moulures/) peut être posée, en restant dans les proportions de la pièce."] },
    { id: "parquet", titre: "Le parquet : point de Hongrie ou bâtons rompus", p: [
      "Les deux se ressemblent de loin. En point de Hongrie, les lames sont coupées en biais et se rejoignent en pointe sur une ligne droite. En bâtons rompus, elles sont coupées droit et s’emboîtent en escalier. La différence compte au moment de racheter des lames.",
      "Un parquet massif accepte plusieurs ponçages. Avant de louer une machine, on mesure le bois restant au-dessus de la languette : c’est lui qui dit s’il faut [poncer](" + SOLS + "parquet/poncage-parquet/) ou se contenter d’un nettoyage et d’une huile.",
      "Des lames qui grincent se recalent souvent par quelques vis. Des lames qui manquent se trouvent dans vos placards, là où personne ne les regarde, ou chez un marchand de matériaux anciens. L’idée est de garder les plus belles pour le séjour."] },
    { id: "cheminee", titre: "La cheminée : décor ou vrai feu", p: [
      "La plupart ne servent plus, et ce n’est pas une raison pour les enlever. Une cheminée en marbre avec son miroir donne l’axe de la pièce. On la nettoie au savon neutre, on recolle les éclats, on repeint le foyer en noir mat. C’est terminé.",
      "Si vous rêvez d’un feu, trois vérifications avant d’acheter du bois. Le règlement de copropriété peut l’interdire. Le conduit doit être en bon état et ramoné au moins une fois par an, avec une attestation. Et en Île-de-France, le foyer ouvert ne peut pas servir de chauffage principal, seulement d’agrément, avec des restrictions pendant les pics de pollution.",
      "Bouchez un conduit inutilisé, sans le rendre étanche : une petite grille évite l’humidité."] },
    { id: "ordre", titre: "L’ordre qui évite les regrets", p: ["Les anciens éléments ne souffrent pas de l’âge, ils souffrent des travaux des autres."], liste: [
      ["1. Protéger", "Panneaux rigides sur le parquet, coffrage en bois autour de la cheminée, rien de collé sur les moulures."],
      ["2. Passer les réseaux", "Les câbles longent les plinthes ou passent par les placards. [Refaire l’électricité](" + ELEC + "renovation-electrique/) sans saigner un mur mouluré demande un plan, pas plus."],
      ["3. Réparer les plâtres", "Moulures et enduits, puis plusieurs semaines de séchage si les reprises sont épaisses."],
      ["4. Peindre", "Les plafonds, les murs, puis les [boiseries](" + PEINTURE + "peinture-boiseries-moulures/)."],
      ["5. Finir par le sol", "Ponçage et vitrification en tout dernier, quand plus personne ne marche dans l’appartement."]] },
    { id: "moderne", titre: "Marier l’ancien et le moderne", p: [
      "Garder ne veut pas dire faire un musée. Une cuisine très simple se pose bien sous une corniche, à condition de ne pas la coller dessous : arrêtez les meubles hauts vingt centimètres plus bas et laissez le plafond respirer.",
      "Peindre murs, moulures et plafond de la même teinte calme une pièce chargée. À l’inverse, un plafond blanc et des murs profonds soulignent le relief. Les deux marchent. Ce qui ne marche pas, c’est de couper une rosace en deux avec une cloison : on déplace la cloison."] },
  ],
  faq: [
    { q: "Peut-on refaire une moulure cassée à l’identique ?", r: "Oui. Le staffeur moule une partie intacte, coule la pièce manquante en plâtre et la scelle. Une fois repeinte, la reprise ne se voit pas." },
    { q: "Combien de fois peut-on poncer un parquet ancien ?", r: "Cela dépend du bois qui reste au-dessus de la languette. Un massif épais supporte plusieurs ponçages, un parquet déjà très poncé n’en supporte plus. On mesure avant.", chemin: SOLS + "parquet/poncage-parquet/", lien: "Le ponçage de parquet" },
    { q: "Peut-on supprimer une cheminée ?", r: "Le manteau est à vous, le conduit appartient en général à la copropriété. Retirer le premier est possible, toucher au second demande un vote. Avant de l’enlever, pensez à la revente : c’est un vrai plus." },
    { q: "Faut-il un accord pour rénover un appartement haussmannien ?", r: "Pas pour l’intérieur, sauf mur porteur ou colonne. Si l’immeuble lui-même est classé ou inscrit, l’intérieur peut être protégé : la mairie vous le dira.", chemin: K + "autorisation-travaux-copropriete/", lien: "Ce qui passe au vote" },
    { q: "Ces travaux coûtent-ils plus cher que du neuf ?", r: "Réparer prend du temps, remplacer coûte de la matière. Un parquet que l’on ponce revient souvent moins cher qu’un sol neuf posé. Nous vous proposons les deux quand le choix existe, selon votre budget." },
  ],
  suite: [HAUSS, A + "renovation-appartement-ancien/", SOLS + "parquet/poncage-parquet/", PLACO + "platre-moulures/", PEINTURE + "peinture-boiseries-moulures/", K + "planning-renovation-appartement/"],
  sources: [{ nom: "Service-public.fr, feu de cheminée", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32437?lang=fr" }, { nom: "Service-public.fr, plomb dans les logements anciens", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1142?lang=fr" }],
});

export const petiteCuisine = article({
  chemin: K + "amenager-petite-cuisine/", date: D, travail: "la cuisine",
  meta: ["Aménager une petite cuisine de 6 m² ou moins | Mosa Renov", "Aménager une petite cuisine de 4 à 6 m² : la bonne implantation selon la largeur, les appareils compacts, les rangements en hauteur et les prises à prévoir."],
  court: "Petite cuisine", h1: "Aménager une petite cuisine : 6 m² qui suffisent",
  intro: "Dans une petite cuisine, on ne manque pas de place, on manque de largeur. Dix centimètres changent tout. Donnez vos mesures, voyez ce qui rentre, puis lisez comment gagner le reste.",
  resume: "La largeur décide de tout : le bon plan, les bons appareils, les bons rangements.",
  photo: ["petite-cuisine-bois", "Petite cuisine en U, plan de travail en bois et fenêtre au-dessus de l’évier"],
  bref: "Pour aménager une petite cuisine, partez de la largeur. Sous 2,10 m, tout tient sur un seul mur. Entre 2,10 m et 2,40 m, deux rangées face à face sont possibles, avec 90 cm de passage. Au-delà, un U devient confortable. Ensuite, gagnez en hauteur : des placards jusqu’au plafond rangent plus qu’un mètre de meubles en plus.",
  reperes: [["Passage minimum", "90 cm"], ["Profondeur courante", "60 cm"], ["Lave-vaisselle étroit", "45 cm"], ["La priorité", "La hauteur"]],
  outil: ["Que rentre-t-il dans ma cuisine ?", "Faites glisser la largeur, puis la longueur. Le plan se dessine à l’échelle.", "Porte à gauche, fenêtre à droite. Meubles de 60 cm de profondeur, 50 cm si la pièce fait moins de 1,50 m de large."],
  sections: [
    { id: "mesurer", titre: "Mesurer avant de rêver", p: [
      "Prenez la largeur à trois endroits : au sol, à hauteur de plan de travail et en haut. Dans un immeuble ancien, l’écart atteint facilement trois centimètres, et c’est la plus petite mesure qui commande les meubles.",
      "Notez aussi ce qui ne bougera pas. La fenêtre et le sens dans lequel elle s’ouvre, le radiateur, le compteur, l’arrivée de gaz, et surtout l’évacuation. L’évier peut s’en éloigner un peu, pas beaucoup : l’eau a besoin de pente."] },
    { id: "plan", titre: "Choisir le plan selon la largeur", p: ["Un meuble bas mesure 60 cm de profondeur. Il faut 90 cm devant pour ouvrir un four et se baisser. Le calcul est vite fait."], liste: [
      ["Moins de 1,50 m", "Un seul mur, avec des meubles de 50 cm. Une porte coulissante rend le mur d’en face utilisable."],
      ["De 1,50 à 2,10 m", "Un seul mur, à profondeur normale. En face, une tablette rabattable ou des étagères de vingt centimètres."],
      ["De 2,10 à 2,40 m", "Deux rangées. L’évier et la plaque du même côté, pour ne pas traverser avec une casserole d’eau bouillante."],
      ["Au-delà de 2,40 m", "Un U autour de la fenêtre. C’est le plan qui offre le plus de surface pour travailler."]],
      fin: "Nos plans types, du studio à la grande cuisine familiale, sont sur la page [rénovation de cuisine](" + C + ")." },
    { id: "hauteur", titre: "Ranger jusqu’au plafond", p: [
      "La plupart des cuisines s’arrêtent à deux mètres vingt et laissent au-dessus une étagère à poussière. Une seconde rangée de placards hauts, avec un petit escabeau rangé dans la plinthe, ajoute un tiers de rangement sans prendre un centimètre au sol.",
      "En bas, préférez les tiroirs aux portes. On voit tout d’un coup d’œil, et rien ne se perd au fond. Dans un angle, un simple tiroir de chaque côté vaut souvent mieux qu’un mécanisme coûteux.",
      "Gardez au moins 80 cm de plan de travail d’un seul tenant, entre l’évier et la plaque. C’est là que vous cuisinerez vraiment."] },
    { id: "appareils", titre: "Des appareils à la bonne taille", p: ["Un petit appareil bien choisi rend plus service qu’un grand que l’on contourne."], liste: [
      ["Le lave-vaisselle", "En 45 cm de large, il suffit à deux ou trois personnes."],
      ["La plaque", "Deux ou trois foyers. On se sert rarement de quatre feux à la fois."],
      ["Le four", "Un combiné four et micro-ondes, à hauteur des yeux, libère un meuble bas."],
      ["Le réfrigérateur", "Sous plan pour une personne, une colonne étroite au-delà. Laissez-lui de l’air pour la ventilation."],
      ["Le lave-linge", "S’il doit rester, encastrez-le près de l’évier, sous le même plan."]] },
    { id: "lumiere", titre: "Lumière, prises et air", p: [
      "Un plafonnier seul met votre ombre sur la planche à découper. Ajoutez une bande lumineuse sous les meubles hauts : c’est la dépense qui se remarque le plus.",
      "Côté électricité, prévoyez six prises, dont quatre au-dessus du plan de travail. Dans une cuisine de 4 m² ou moins, trois suffisent. La plaque, le four et le lave-vaisselle ont chacun leur circuit. Une [mise aux normes](" + ELEC + "mise-aux-normes-electrique/) est souvent nécessaire dans les vieilles cuisines.",
      "Enfin, l’air. Ne raccordez jamais une hotte à un conduit collectif sans vérifier : dans un immeuble, on choisit en général une hotte à recyclage, et on garde la bouche d’aération libre."] },
    { id: "ouvrir", titre: "Et si l’on ouvrait la cloison ?", p: [
      "Ouvrir fait gagner de la lumière, rarement du rangement : on perd un mur de placards. Une demi-cloison, avec un plan qui sert de table, est souvent le meilleur compromis dans 6 m².",
      "Vérifiez d’abord si le mur porte. Si c’est le cas, il faut un vote de la copropriété, et la page [autorisation de travaux](" + K + "autorisation-travaux-copropriete/) explique comment l’obtenir. Pour le reste, voyez [cuisine ouverte](" + C + "cuisine-ouverte/)."] },
  ],
  faq: [
    { q: "Quelle est la taille minimum d’une cuisine ?", r: "Aucune règle ne fixe de minimum. Une kitchenette complète tient sur 1,80 m de long. Pour cuisiner tous les jours à deux, on est à l’aise à partir de 5 ou 6 m²." },
    { q: "Peut-on mettre une table dans une cuisine de 6 m² ?", r: "Une vraie table, rarement. Une tablette rabattable de 40 cm ou un plan prolongé de 30 cm accueille deux personnes pour le petit déjeuner." },
    { q: "Des meubles IKEA conviennent-ils à une petite cuisine ?", r: "Oui, avec quelques découpes et des caches bien ajustés. Le sur mesure se justifie surtout quand les murs sont très de travers ou qu’il faut des profondeurs particulières.", chemin: C + "pose-cuisine/", lien: "La pose de cuisine" },
    { q: "Quelle couleur agrandit une petite cuisine ?", r: "Une teinte claire et mate sur les meubles hauts, la même que les murs, pour qu’ils s’effacent. Le bas peut être plus foncé, il ancre la pièce." },
    { q: "Combien de temps durent les travaux ?", r: "Une à deux semaines si les réseaux ne bougent pas, trois à quatre s’il faut refaire l’électricité, le sol et les murs. La commande des meubles se fait bien avant.", chemin: K + "planning-renovation-appartement/", lien: "Préparer son planning" },
  ],
  suite: [C, C + "pose-cuisine/", C + "cuisine-ouverte/", C + "pose-plan-de-travail/", A + "renovation-studio-paris/", P + "renovation-cuisine/"],
});

export const planningReno = article({
  chemin: K + "planning-renovation-appartement/", date: D, travail: "la rénovation complète",
  meta: ["Planning de rénovation d’un appartement | Mosa Renov", "Planning de rénovation d’un appartement : partez de la date voulue, remontez les autorisations, les commandes et le chantier. L’ordre des travaux, étape par étape."],
  court: "Planning de rénovation", h1: "Planning de rénovation d’un appartement : partir de la fin",
  intro: "On demande toujours combien de temps dure le chantier. La vraie question est de savoir quand commencer. Donnez la date à laquelle vous voulez poser vos valises, et remontez le temps avec nous.",
  resume: "De la date d’emménagement au premier appel : combien de mois il faut vraiment.",
  photo: ["agenda-ouvert-stylo", "Agenda ouvert sur une table en bois, un stylo posé dessus"],
  bref: "Le planning de rénovation d’un appartement compte deux moitiés. La préparation, avec la visite, le devis, les autorisations et les commandes, prend de deux à huit mois. Le chantier lui-même dure trois à six semaines pour un rafraîchissement et trois à cinq mois pour une rénovation complète. C’est presque toujours la première moitié que l’on oublie.",
  reperes: [["Rafraîchir", "Trois à six semaines"], ["Tout refaire", "Trois à cinq mois"], ["Restructurer", "Cinq à huit mois"], ["À garder de côté", "Un mois de marge"]],
  outil: ["Quand faut-il commencer ?", "Choisissez les travaux, l’accord à obtenir et la date de fin. Le calendrier se remplit à l’envers.", "Durées courantes, à affiner après la visite. Les initiales en haut sont celles des mois."],
  sections: [
    { id: "avant", titre: "Avant le chantier : la moitié du temps", p: ["Rien ne se voit, tout se décide. C’est la période où un jour perdu ne coûte rien, et où un choix oublié coûtera une semaine."], liste: [
      ["La visite et le devis", "Une à trois semaines pour un appartement complet, quelques jours pour une pièce. [Comment se passe le devis](" + DEVIS + ")."],
      ["L’accord de la copropriété", "Seulement si l’on touche au commun. Avec une assemblée par an, c’est lui qui fixe la date. [Ce qui passe au vote](" + K + "autorisation-travaux-copropriete/)."],
      ["La mairie", "Un mois en général pour une déclaration préalable, deux dans un secteur protégé."],
      ["Les diagnostics", "Plomb et amiante selon l’âge de l’immeuble, avant toute démolition."],
      ["Les commandes", "Cuisine, fenêtres, verrière et parquet demandent plusieurs semaines de fabrication. On commande sur des mesures définitives, jamais sur un plan d’agence."]] },
    { id: "ordre", titre: "L’ordre des travaux", p: ["Il suit une logique simple : du plus sale au plus propre, et de ce qui se cache à ce qui se voit."], liste: [
      ["1. Protéger et déposer", "On coupe, on vide, on descend les gravats."],
      ["2. Le gros œuvre", "[Ouvertures](" + MACON + "ouverture-mur-porteur/), planchers, reprises."],
      ["3. Les réseaux", "Électricité, eau, chauffage et ventilation passent ensemble, tant que les murs sont ouverts."],
      ["4. Les cloisons et l’isolation", "On ferme après avoir photographié tous les réseaux."],
      ["5. Les chapes et l’étanchéité", "Puis on attend que cela sèche. C’est l’étape que personne ne peut accélérer."],
      ["6. Le carrelage et la peinture", "Les murs reçoivent leurs premières couches avant les meubles."],
      ["7. La cuisine, les portes, les sols en bois", "Et les dernières retouches."]],
      fin: "Pour essayer de remettre les équipes dans le bon ordre, la page [nos métiers](/metiers/) propose un petit exercice." },
    { id: "retards", titre: "Ce qui fait vraiment déraper un planning", p: [
      "Rarement la météo, rarement les artisans. Le plus souvent, un carrelage choisi trop tard, une cuisine livrée avec une façade manquante, ou une idée qui arrive quand les cloisons sont fermées.",
      "Le remède tient sur une feuille : la liste de tous vos choix, avec une date limite en face. Robinetterie avant la plomberie. Emplacement des prises avant les cloisons. Couleurs avant l’enduit de finition.",
      "Et gardez un mois entre la fin prévue et votre préavis. Un mur ancien réserve presque toujours une surprise."] },
    { id: "habiter", titre: "Rester ou partir pendant les travaux", p: [
      "Pour une pièce, on peut rester. Une salle de bain refaite, cela veut dire une à quatre semaines sans douche, qu’il faut organiser. Une cuisine se remplace un temps par une plaque et une bassine dans le séjour.",
      "Pour une rénovation complète, partez si vous le pouvez. Il y aura plusieurs semaines sans eau ni courant, et un logement vide avance plus vite. Ajoutez dès le départ deux ou trois mois de loyer ailleurs à votre budget : c’est plus confortable que de le découvrir en route."] },
    { id: "saisons", titre: "Y a-t-il une bonne saison ?", p: [
      "Pour l’intérieur, non : on travaille toute l’année. Le printemps et la rentrée sont les plus demandés, donc les plus longs à réserver. Un chantier qui démarre en janvier ou en février trouve plus facilement sa place.",
      "Méfiez-vous de deux dates. Août, parce que les fournisseurs ferment et que les livraisons s’arrêtent. Décembre, parce que tout le monde veut finir pour Noël. Pour des fenêtres ou une façade, visez d’avril à octobre."] },
    { id: "suivi", titre: "Suivre sans être sur le dos de tout le monde", p: [
      "Un rendez-vous par semaine, à heure fixe, suffit. On regarde ce qui est fait, ce qui vient, et ce que vous devez décider avant la prochaine fois. Le compte rendu tient en dix lignes et quelques photos.",
      "Les paiements suivent les étapes terminées, pas le calendrier. Et la réception se fait de jour, avec vous, en ouvrant chaque robinet et chaque porte. C’est elle qui fait démarrer les [garanties](" + GAR + ")."] },
  ],
  faq: [
    { q: "Combien de temps pour rénover un appartement de 60 m² ?", r: "Trois à cinq mois de chantier pour tout refaire, plus deux à trois mois de préparation. Un simple rafraîchissement des murs et des sols prend trois à six semaines.", chemin: A, lien: "La rénovation d’appartement" },
    { q: "Dans quel ordre rénover un appartement pièce par pièce ?", r: "Commencez par les réseaux de tout le logement, même si vous finissez les pièces une par une. Ensuite, la salle de bain et la cuisine, puis les chambres, et l’entrée en dernier : c’est par là que tout passe." },
    { q: "Quand commander la cuisine ?", r: "Une fois les cloisons en place et mesurées, pour une pose après la peinture. Le modèle, lui, se choisit bien plus tôt, car il décide de la place des prises et de l’eau." },
    { q: "Peut-on faire des travaux le week-end ?", r: "À Paris, les travaux bruyants sont encadrés par arrêté, et votre règlement de copropriété peut être plus strict. Mieux vaut garder le bruit pour la semaine, en journée, et prévenir les voisins par un mot dans l’entrée." },
    { q: "Que se passe-t-il si le chantier prend du retard ?", r: "La date de fin est écrite sur le devis. Si elle bouge, nous vous le disons tout de suite, avec la raison et la nouvelle date. Vous pouvez aussi demander des pénalités de retard dans le contrat." },
  ],
  suite: [A, "/metiers/", I, K + "autorisation-travaux-copropriete/", K + "choisir-entreprise-renovation/", DEVIS],
});

export const dpe = article({
  chemin: K + "dpe-location-travaux/", date: D, travail: "la rénovation complète",
  meta: ["DPE et location : dates 2028, 2034 et travaux | Mosa Renov", "DPE et location : G interdit depuis 2025, F en 2028, E en 2034. Ce que cela change pour votre bail, et les travaux qui font gagner des classes."],
  court: "DPE et location", h1: "DPE et location : ai-je encore le droit de louer ?",
  intro: "La lettre sur l’annonce décide désormais du bail. G depuis 2025, F en 2028, E en 2034. Voyez où se situe votre logement, et surtout quels travaux font vraiment monter la note dans un appartement.",
  resume: "Les dates qui comptent pour un propriétaire bailleur, et les travaux qui font gagner des classes.",
  photo: ["radiateur-fonte-fenetre", "Radiateur en fonte sous une fenêtre en bois, mur carrelé"],
  bref: "Pour le DPE en location, la loi en vigueur fin décembre 2026 fixe trois dates : les logements classés G ne peuvent plus faire l’objet d’un nouveau bail depuis le 1er janvier 2025, ceux classés F à partir du 1er janvier 2028, ceux classés E à partir du 1er janvier 2034. Le renouvellement et la reconduction du bail comptent aussi. Un texte en discussion au Parlement pourrait assouplir ces règles ; il n’est pas adopté à ce jour.",
  reperes: [["Classe G", "Fermée depuis 2025"], ["Classe F", "1er janvier 2028"], ["Classe E", "1er janvier 2034"], ["Loyers F et G", "Gelés"]],
  outil: ["Puis-je signer un bail ?", "Donnez la classe du logement et l’année. Les classes fermées à la location passent en gris.", "Loi en vigueur au 25 décembre 2026, en France métropolitaine. Un projet de réforme est en discussion."],
  sections: [
    { id: "regles", titre: "Ce que dit la loi aujourd’hui", p: [
      "Un logement loué doit être décent, et la performance énergétique fait maintenant partie de cette définition. Le seuil monte par étapes. Il s’applique quand un bail est signé, renouvelé ou reconduit tacitement après la date prévue. Un bail en cours n’est pas annulé du jour au lendemain, mais le locataire peut demander des travaux.",
      "Autre conséquence, déjà en place : le loyer d’un logement F ou G ne peut plus être augmenté, ni pendant le bail, ni entre deux locataires.",
      "Un projet de loi sur le logement, débattu tout au long de 2026, prévoit des aménagements pour certains propriétaires qui s’engagent à faire des travaux. Le Sénat et l’Assemblée ne s’étaient pas mis d’accord en décembre. Tant qu’il n’est pas promulgué, seules les dates ci-dessus comptent. Vérifiez sur Service-public.fr avant de signer."] },
    { id: "calcul", titre: "Vérifiez d’abord que votre DPE est à jour", p: [
      "Le calcul a changé, et cela peut vous aider. Depuis le 1er janvier 2026, l’électricité est comptée avec un coefficient de 1,9 au lieu de 2,3. Il descend à 1,7 au 1er janvier 2027. Un petit appartement chauffé à l’électricité peut donc gagner une classe sans aucun chantier.",
      "Un DPE établi depuis juillet 2021 reste valable dix ans. Si le vôtre a été fait avant ces changements, renseignez-vous auprès de votre diagnostiqueur ou sur le site de l’Ademe avant de commander le moindre isolant.",
      "Relisez aussi les données saisies. Une isolation oubliée faute de facture, une surface fausse, une chaudière mal nommée : le logiciel choisit alors la valeur la plus défavorable. Retrouvez les factures des anciens travaux, elles valent parfois une lettre."] },
    { id: "travaux", titre: "Les travaux qui comptent dans un appartement", p: ["On n’isole pas un appartement comme une maison. Le toit et la façade ne vous appartiennent pas, mais il reste beaucoup à faire de l’intérieur."], liste: [
      ["Les murs sur l’extérieur", "Un [doublage intérieur](" + PLACO + "doublage-isolation-interieure/) d’une dizaine de centimètres sur les murs froids. On perd un peu de surface, on gagne le plus."],
      ["Les fenêtres", "Du [double vitrage](" + BOIS + "fenetres/), ou un survitrage si la façade est protégée. Toujours avec des entrées d’air."],
      ["La ventilation", "Sans elle, un logement isolé devient humide. Une ventilation hygroréglable règle le débit toute seule, selon l’humidité de la pièce."],
      ["Le chauffage et l’eau chaude", "Des radiateurs électriques anciens et un vieux ballon pèsent lourd dans la note. Un ballon thermodynamique ou des appareils récents changent le calcul."],
      ["Le plafond du dernier étage", "Sous les toits, c’est par là que tout s’échappe. À traiter avant le reste."]],
      fin: "L’ordre compte autant que la liste. Notre page [rénovation énergétique](" + E + ") montre par où un logement perd sa chaleur." },
    { id: "copro", titre: "Ce qui dépend de la copropriété", p: [
      "Parfois, vos travaux ne suffisent pas. Si l’immeuble est chauffé par une vieille chaudière collective, ou si la façade n’a jamais été isolée, la lettre se joue en assemblée générale.",
      "Demandez au syndic le DPE collectif et le projet de plan pluriannuel de travaux. S’ils existent, ils disent ce qui est prévu et quand. S’ils n’existent pas, mettez la question à l’ordre du jour. Pour un logement F, 2028 est très proche au rythme d’une [copropriété](" + I + ") : il faut souvent deux assemblées avant le premier échafaudage."] },
    { id: "profiter", titre: "Profiter d’un départ de locataire", p: [
      "C’est le bon moment. Le logement est vide, on peut doubler les murs, refaire l’électricité et repeindre en une seule fois. L’isolation ajoutée pendant une rénovation coûte peu de plus : les murs sont déjà ouverts et les peintres déjà là.",
      "Dans un studio ou une [chambre de bonne](" + A + "renovation-chambre-de-bonne-paris/), chaque centimètre compte. On choisit alors des isolants minces mais performants, et l’on traite d’abord le toit et la fenêtre.",
      "Côté argent, la TVA descend à 5,5 % sur les travaux d’énergie et l’éco-prêt à taux zéro est ouvert aux bailleurs sous conditions. Les autres [aides](" + AIDES + ") changent souvent, et se demandent avant de signer."] },
    { id: "pieges", titre: "Trois pièges à éviter", p: [], liste: [
      ["Changer seulement le chauffage", "Une pompe à chaleur dans un logement qui fuit coûte cher et chauffe mal."],
      ["Promettre une classe", "Personne ne peut garantir une lettre avant travaux. On peut simuler, avec un diagnostiqueur. Méfiez-vous de celui qui jure."],
      ["Répondre au démarchage", "Il est interdit pour la rénovation énergétique, par téléphone comme par message. Raccrochez."]] },
  ],
  faq: [
    { q: "Mon locataire est en place et le logement est classé G. Que se passe-t-il ?", r: "Le bail continue. Mais s’il a été signé, renouvelé ou reconduit depuis le 1er janvier 2025, le locataire peut vous demander de mettre le logement en conformité, et saisir le juge si rien ne bouge." },
    { q: "Peut-on louer un logement classé F en 2027 ?", r: "Oui, la loi actuelle le permet jusqu’au 31 décembre 2027. Le loyer reste gelé. Et si le bail se renouvelle en 2028 ou après, le logement devra avoir gagné une classe." },
    { q: "La location meublée est-elle concernée ?", r: "Oui, vide ou meublée, dès lors que c’est la résidence principale du locataire. Les meublés de tourisme ont leurs propres règles, renseignez-vous auprès de la mairie." },
    { q: "Quels travaux font passer de F à D dans un appartement ?", r: "Le plus souvent, trois choses ensemble : isoler les murs froids, remplacer les fenêtres et changer le chauffage ou l’eau chaude, avec une bonne ventilation. Un diagnostiqueur peut simuler le résultat avant de lancer les travaux.", chemin: E, lien: "La rénovation énergétique" },
    { q: "Votre entreprise fait-elle les DPE ?", r: "Non, et c’est voulu : le diagnostic doit être fait par un professionnel certifié et indépendant de celui qui réalise les travaux." },
  ],
  suite: [E, PLACO + "doublage-isolation-interieure/", BOIS + "fenetres/", A + "renovation-studio-paris/", AIDES, K + "autorisation-travaux-copropriete/"],
  sources: [{ nom: "Service-public.fr, logements énergivores et location", url: "https://www.service-public.gouv.fr/particuliers/actualites/A17975?lang=fr" }, { nom: "INC, coefficient de l’électricité au 1er janvier 2026", url: "https://www.inc-conso.fr/content/1er-janvier-2026-abaissement-du-coefficient-de-conversion-de-lelectricite-des-dpe" }, { nom: "Ministère de la Transition écologique, coefficient de 1,7 en 2027", url: "https://www.ecologie.gouv.fr/presse/dpe-audits-energetiques-publication-larrete-abaissant-facteur-conversion-lelectricite-17-1er" }],
});

export const choisir = article({
  chemin: K + "choisir-entreprise-renovation/", date: D, travail: "la rénovation complète",
  meta: ["Choisir une entreprise de rénovation à Paris | Mosa Renov", "Choisir une entreprise de rénovation : les vérifications en dix minutes, les questions à poser, les signes d’alerte et la bonne façon de comparer deux devis."],
  court: "Choisir son entreprise", h1: "Choisir une entreprise de rénovation sans se tromper",
  intro: "Nous sommes une entreprise de rénovation, donc juge et partie. Raison de plus pour écrire ce que nous demanderions à votre place. Appliquez cette liste à tout le monde, nous compris.",
  resume: "Dix minutes de vérifications, sept questions, et la bonne façon de comparer deux devis.",
  photo: ["artisan-mur-noir-blanc", "Artisan accroupi devant un mur, pinceau à la main, photo en noir et blanc"],
  bref: "Pour choisir une entreprise de rénovation, vérifiez trois choses avant de parler de prix : son existence légale avec le numéro SIRET, son assurance décennale avec les activités qui correspondent à vos travaux, et sa façon de travailler sur un chantier en cours ou terminé. Comparez ensuite deux ou trois devis ligne par ligne. Le moins cher est souvent celui qui a oublié le plus.",
  reperes: [["À vérifier d’abord", "SIRET et décennale"], ["Combien de devis", "Deux ou trois"], ["L’acompte", "20 à 30 % en général"], ["À fuir", "« Signez aujourd’hui »"]],
  outil: ["Le moins cher est-il vraiment le moins cher ?", "Deux devis pour les mêmes travaux. Rendez au premier ce qu’il a oublié d’écrire.", "Dessin de principe : la hauteur représente le volume de travail, aucun montant n’est affiché."],
  sections: [
    { id: "verifier", titre: "Dix minutes de vérifications", p: ["Elles se font depuis votre canapé, et elles écartent la plupart des mauvaises surprises."], liste: [
      ["Le numéro SIRET", "Tapez-le sur l’Annuaire des entreprises, le site de l’État. Vous voyez la date de création, l’adresse, l’activité, et si l’entreprise est toujours ouverte."],
      ["L’assurance décennale", "Demandez l’attestation de l’année. Trois lignes à lire : les dates, la zone couverte et la liste des activités. Un peintre assuré pour la peinture ne l’est pas pour abattre un mur. [Lire une attestation](" + GAR + ")."],
      ["La qualification RGE", "Utile seulement si vous demandez une aide pour des travaux d’énergie. Elle se vérifie sur le site France Rénov’, métier par métier."],
      ["Les avis", "Lisez les moyens, pas les extrêmes. Et regardez comment l’entreprise répond quand cela s’est mal passé."]],
      fin: "Si l’on vous répond « je vous envoie ça plus tard » et que rien ne vient, vous avez votre réponse." },
    { id: "a-demander", titre: "Sept questions à poser à la visite", p: ["Les réponses comptent moins que la façon de répondre."], liste: [
      ["Qui sera sur le chantier ?", "Des salariés, des sous-traitants, les deux ? Tout est possible, à condition de le dire."],
      ["Qui est mon interlocuteur ?", "Un seul nom, un seul numéro, du début à la fin."],
      ["Qu’est-ce qui peut mal tourner ici ?", "Une personne expérimentée cite tout de suite deux ou trois risques propres à votre logement."],
      ["Quand pouvez-vous commencer ?", "« Demain » pour une rénovation complète n’est pas une bonne nouvelle."],
      ["Que faites-vous des imprévus ?", "La bonne réponse contient les mots « avenant écrit » et « avant de continuer »."],
      ["Comment protégez-vous l’immeuble ?", "L’escalier, l’ascenseur, les voisins. C’est là que l’on reconnaît les gens soigneux."],
      ["Peut-on voir un chantier ?", "Ou parler à un client récent. Une photo sur un site ne prouve rien, les nôtres non plus."]] },
    { id: "comparer", titre: "Comparer deux devis sans devenir fou", p: [
      "Mettez-les côte à côte et prenez un surligneur. Pour chaque ligne du plus long, cherchez l’équivalent dans l’autre. Ce qui reste seul est soit inutile, soit oublié : posez la question aux deux.",
      "Les oublis les plus fréquents sont toujours les mêmes. La préparation des murs, l’évacuation des gravats, la protection des parties communes, les finitions autour des portes et des fenêtres. Ils reviendront en supplément.",
      "Méfiez-vous des mots flous. « Fourniture et pose carrelage » ne dit ni le format, ni la marque, ni qui paie les chutes. Demandez une description que vous pourriez relire dans trois mois. Notre page [devis gratuit](" + DEVIS + ") contient un outil pour vérifier un devis reçu, le nôtre ou celui d’un autre."] },
    { id: "entreprise", titre: "Entreprise générale, architecte ou artisans séparés ?", p: ["Il n’y a pas de meilleure solution, seulement une solution adaptée à votre temps."], liste: [
      ["Des artisans séparés", "Bien pour un ou deux métiers. Au-delà, c’est vous qui coordonnez, et vous qui arbitrez quand l’un accuse l’autre."],
      ["Une entreprise générale", "Un contrat, un responsable, tous les métiers. C’est ce que nous faisons. Vérifiez que le devis reste détaillé, poste par poste."],
      ["Un architecte", "Précieux si l’on change la structure ou les volumes, et obligatoire pour certains permis. Il conçoit et surveille, l’entreprise réalise."]] },
    { id: "alertes", titre: "Les signes qui doivent alerter", p: [], liste: [
      ["Une remise valable aujourd’hui seulement", "Un devis sérieux reste valable plusieurs semaines."],
      ["Un gros acompte", "20 à 30 % à la commande, c’est l’usage. La moitié avant le premier jour, c’est financer le chantier d’un autre."],
      ["Un prix sans visite", "On peut donner une idée par téléphone. Pas un engagement."],
      ["Un paiement en espèces, sans facture", "Pas de facture, pas de garantie, pas de recours."],
      ["Un appel non sollicité", "Le démarchage est interdit pour la rénovation énergétique. Et après une signature chez vous à la suite d’un démarchage, vous disposez de quatorze jours pour vous rétracter."]] },
    { id: "contrat", titre: "Avant de signer", p: [
      "Relisez cinq points : la description des travaux, la date de début et la durée, les étapes de paiement, l’assurance, et ce qui se passe en cas de retard. S’il en manque un, demandez qu’on l’ajoute. C’est une demande normale.",
      "Gardez 5 % à verser à la fin, si le contrat le prévoit, le temps de lever les dernières réserves. Et conservez tout : devis, attestations, photos des réseaux avant la fermeture des murs. Vous serez content de les retrouver dans huit ans."] },
  ],
  faq: [
    { q: "Combien de devis faut-il demander ?", r: "Deux ou trois. Au-delà, on compare des choses qui ne se comparent plus, et on perd un temps que le chantier n’aura pas." },
    { q: "Comment vérifier une assurance décennale ?", r: "Demandez l’attestation, puis appelez l’assureur dont le nom figure dessus. Vérifiez que la date couvre l’ouverture de votre chantier et que l’activité correspond à vos travaux.", chemin: GAR, lien: "Les garanties expliquées" },
    { q: "Une entreprise récente est-elle à éviter ?", r: "Non. Regardez l’expérience des personnes, pas seulement l’âge de la société. Demandez où elles ont travaillé avant, et vérifiez l’assurance avec encore plus d’attention." },
    { q: "Faut-il prendre une entreprise de son quartier ?", r: "C’est un confort, pas une garantie. Ce qui compte est de connaître les immeubles d’ici : les colonnes, les règles de copropriété, l’accès, le stationnement. Nous travaillons dans tout Paris et toute l’Île-de-France.", chemin: "/zones-intervention/", lien: "Nos zones" },
    { q: "Que faire en cas de désaccord pendant le chantier ?", r: "Écrivez, avec des photos, et fixez un rendez-vous sur place. Si cela ne suffit pas, l’entreprise doit vous indiquer un médiateur de la consommation, gratuit pour vous." },
  ],
  suite: [DEVIS, GAR, "/faq/", A, "/metiers/", K + "planning-renovation-appartement/"],
  sources: [{ nom: "Annuaire des entreprises", url: "https://annuaire-entreprises.data.gouv.fr/" }, { nom: "France Rénov’", url: "https://france-renov.gouv.fr/" }],
});

export const articles = [copropriete, planningReno, choisir, dpe, petiteCuisine, moulures];

export const dateLisible = (d: string) => new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d));

export const accueilConseils = {
  chemin: K,
  meta: { titre: "Conseils de rénovation d’appartement et de maison | Mosa Renov", description: "Nos conseils pour une rénovation d’appartement ou de maison à Paris et en Île-de-France : copropriété, planning, DPE, petites cuisines, éléments anciens." },
  ...typo({
    titre: "Conseils de rénovation, avant le premier coup de marteau",
    texte: "Les questions qui reviennent avant chaque chantier, avec des réponses complètes. Chaque conseil contient un outil à essayer, pour un appartement comme pour une maison, à Paris et en Île-de-France.",
    photo: "carnet-table-cafe", alt: "Carnet ouvert sur une table en bois, stylos et tasse de café",
    liste: "Six sujets pour bien préparer",
    listeTexte: "Commencez par celui qui vous empêche de dormir.",
    bref: { texte: "Une rénovation d’appartement réussie se décide avant le chantier : obtenir les accords, fixer un calendrier, choisir l’entreprise, puis seulement les couleurs. Nos conseils suivent cet ordre. Ils sont relus à date, et chaque règle renvoie vers sa source officielle.", reperes: [["Pour commencer", "Le planning"], ["En appartement", "Le vote de copropriété"], ["Si vous louez", "Le DPE"], ["Le reste", "Posez-nous la question"]] as [string, string][] },
    faq: [
      { q: "Par où commencer une rénovation d’appartement ?", r: "Par deux questions : quand voulez-vous que ce soit fini, et faut-il l’accord de la copropriété ? Les deux réponses fixent la date de départ.", chemin: K + "planning-renovation-appartement/", lien: "Faire son planning" },
      { q: "Quel budget prévoir ?", r: "Partez de la somme dont vous disposez, pas d’un prix au m². Nous vous disons ce qu’elle permet, et ce qui peut attendre.", chemin: P, lien: "Ce qui fait le prix" },
      { q: "Peut-on vous poser une question sans projet précis ?", r: "Oui. Écrivez-nous en quelques lignes, nous vous rappelons.", chemin: "/contact/", lien: "Nous contacter" },
    ] as Question[],
    suite: [R, A, R + "renovation-maison/", X, "/faq/", DEVIS],
  }),
};
