import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Illustre, Reperes } from "@/components/Service";
import { C, EAU, P, R, SOLS, Z } from "@/content/liens";

export const chemin = C + "pose-plan-de-travail/";

export const meta: Contenu["meta"] = {
  titre: "Pose de plan de travail à Paris : quartz, granit | Mosa Renov",
  description:
    "Pose de plan de travail à Paris et en Île-de-France : quartz, granit, céramique, bois ou stratifié. Comparez neuf matières face à la chaleur et aux taches.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Plan de travail",
  titre: "Pose de plan de travail",
  texte: "On y coupe, on y pose une casserole brûlante, on y fait ses devoirs. C’est la surface de la maison qui travaille le plus. Autant la choisir pour de vrai.",
  ancre: "#essais",
  lien: "Tester les matières",
  photo: "plan-de-travail-clair-evier",
  alt: "Plan de travail clair avec évier encastré, robinet noir et meubles en bois",
});

export const bref: Bref = typo({
  texte:
    "La pose d’un plan de travail prend une demi-journée à une journée. En bois, en stratifié ou en compact, il est coupé sur place. En quartz, en granit ou en céramique, il est taillé à partir d’un gabarit et livré une à trois semaines plus tard. Le choix se fait sur quatre questions : la chaleur, le couteau, les taches et les chocs.",
  reperes: [
    ["Pose", "Une demi-journée à une journée"],
    ["Fabrication", "Une à trois semaines pour une pierre"],
    ["Hauteur", "90 cm du sol, 95 si vous êtes grand"],
    ["Budget", "Neuf matières, une pour chaque budget"],
  ],
});

export type Matiere = { id: string; nom: string; fond: string; texte: string; soin: string; notes: Record<"chaud" | "couteau" | "tache" | "choc", [0 | 1 | 2, string]> };
export const essais: Entete & { liste: Matiere[] } = typo({
  titre: "Neuf matières, quatre essais",
  texte: "Choisissez un essai : chaque échantillon réagit. Touchez ensuite celui qui vous plaît pour en savoir plus.",
  note: "Comportements usuels, hors défaut et hors mauvais traitement volontaire. Suivez toujours la notice du fabricant, et gardez un dessous de plat à portée de main.",
  liste: [
    { id: "stratifie", nom: "Stratifié", fond: "#d9d3c6", texte: "Un décor collé sur un panneau. Léger, gai, il imite tout. L’eau est son ennemie aux coupes et autour de l’évier.", soin: "Une éponge suffit.", notes: { chaud: [2, "Il cloque"], couteau: [2, "Il se raye"], tache: [0, "Rien"], choc: [1, "Petit éclat"] } },
    { id: "compact", nom: "Compact", fond: "#4b5157", texte: "Le même décor, pressé dans toute l’épaisseur. Fin, solide, insensible à l’eau. Le meilleur compromis pour une famille.", soin: "Une éponge suffit.", notes: { chaud: [1, "Trace possible"], couteau: [1, "Fine rayure"], tache: [0, "Rien"], choc: [0, "Rien"] } },
    { id: "bois", nom: "Bois massif", fond: "#c48a4c", texte: "Chêne, hêtre ou noyer. Il vit, il marque, et il se ponce. Dix ans après, on peut le refaire à neuf.", soin: "Huile ou vernis deux fois par an.", notes: { chaud: [2, "Il brûle"], couteau: [1, "Marque, se ponce"], tache: [2, "Il absorbe"], choc: [1, "Il s’enfonce"] } },
    { id: "quartz", nom: "Quartz", fond: "#eceae5", texte: "Une pierre reconstituée avec de la résine. Aspect régulier, aucun traitement. La résine n’aime ni les casseroles brûlantes ni le soleil direct.", soin: "Eau et savon.", notes: { chaud: [2, "Marque définitive"], couteau: [0, "Rien"], tache: [0, "Rien"], choc: [1, "Les angles"] } },
    { id: "granit", nom: "Granit", fond: "#5a5f66", texte: "Une pierre naturelle très dure. Chaque tranche est unique, et l’on peut la choisir chez le marbrier.", soin: "Un bouche-pores chaque année ou presque.", notes: { chaud: [0, "Rien"], couteau: [0, "Rien"], tache: [1, "Si non traité"], choc: [0, "Rien"] } },
    { id: "quartzite", nom: "Quartzite", fond: "#cfc7b8", texte: "À ne pas confondre avec le quartz : c’est une roche naturelle, veinée comme un marbre et bien plus dure.", soin: "Un bouche-pores chaque année ou presque.", notes: { chaud: [0, "Rien"], couteau: [0, "Rien"], tache: [1, "Si non traité"], choc: [1, "Les angles"] } },
    { id: "marbre", nom: "Marbre", fond: "#f4f3f1", texte: "Le plus beau et le plus fragile. Le citron l’attaque, le vin le colore. À réserver à la pâtisserie ou à ceux qui aiment la patine.", soin: "Bouche-pores, et beaucoup de philosophie.", notes: { chaud: [1, "À éviter"], couteau: [1, "Fine rayure"], tache: [2, "Il garde tout"], choc: [1, "Les angles"] } },
    { id: "ceramique", nom: "Céramique", fond: "#b9bdbd", texte: "Une grande plaque cuite à très haute température. Presque rien ne l’atteint, sauf un choc sur une arête.", soin: "Une éponge suffit.", notes: { chaud: [0, "Rien"], couteau: [0, "Rien"], tache: [0, "Rien"], choc: [2, "L’arête casse"] } },
    { id: "inox", nom: "Inox", fond: "#c3c9cd", texte: "Celui des restaurants. Hygiénique, sans joint avec l’évier. Les rayures se mélangent et finissent par faire un beau satiné.", soin: "Un chiffon, dans le sens du grain.", notes: { chaud: [0, "Rien"], couteau: [2, "Il se raye"], tache: [0, "Rien"], choc: [1, "Petite bosse"] } },
  ],
});

export const details: Illustre = typo({
  titre: "Les détails que l’on remarque tous les jours",
  texte: "La matière se choisit avec les yeux. Le confort vient de ce que l’on décide ensuite.",
  photo: "plan-marbre-plaque-cuisson",
  alt: "Plaque de cuisson à induction posée sur un plan de travail en marbre clair avec meubles en bois",
  liste: [
    { nom: "L’évier", texte: "Sous le plan, les miettes tombent dedans d’un geste. Il faut une matière qui supporte l’eau sur la tranche : pierre, céramique ou compact.", chemin: EAU + "plomberie-renovation/", lien: "La plomberie" },
    { nom: "L’angle", texte: "En L ou en U, la pierre se joint par une coupe fine et droite. Le stratifié demande une coupe en biais ou un profil. On place le raccord loin de l’évier." },
    { nom: "L’épaisseur", texte: "Douze à vingt millimètres pour une allure légère, quarante pour un effet massif. La tranche épaisse est souvent un simple retour collé." },
    { nom: "Le débord", texte: "Deux à trois centimètres devant les meubles, trente pour manger assis. Au-delà de trente, on ajoute un support." },
    { nom: "La remontée", texte: "Dix centimètres de la même pierre contre le mur, ou toute la crédence. Cela évite un joint à l’endroit le plus sale.", chemin: C + "carrelage-cuisine-credence/", lien: "La crédence" },
  ],
});

export const deroule: Deroule = typo({
  titre: "Comment se pose un plan de travail",
  texte: "On peut changer le plan sans changer la cuisine, si les meubles sont droits et solides.",
  etapes: [
    { nom: "Contrôler les meubles", duree: "Une heure", texte: "Niveau, équerre, fixation. Une pierre de vingt millimètres pèse plus de cinquante kilos par mètre carré : les caissons doivent suivre." },
    { nom: "Prendre le gabarit", duree: "Une heure", texte: "Sur les meubles posés, avec l’évier et la plaque sous les yeux. Après, on ne change plus rien." },
    { nom: "Fabriquer", duree: "Une à trois semaines", texte: "Découpes de l’évier et de la plaque, chants polis. Rien à attendre avec du bois ou du stratifié, coupés chez vous." },
    { nom: "Poser", duree: "Une demi-journée", texte: "On retire l’ancien plan, on pose, on colle les raccords. Le passage dans l’escalier a été vérifié avant." },
    { nom: "Raccorder", duree: "Le lendemain", texte: "Évier, robinet, plaque. Le joint au mur sèche une nuit, puis la cuisine est à vous." },
  ],
});

export const choisir: Reperes = typo({
  titre: "Si vous ne voulez pas réfléchir longtemps",
  texte: "Quatre situations, quatre réponses franches.",
  liste: [
    { nom: "Vous cuisinez beaucoup", valeur: "Granit ou céramique", texte: "La casserole se pose sans y penser. Prenez un chant arrondi en céramique, il résiste mieux." },
    { nom: "Vous avez des enfants", valeur: "Compact ou quartz", texte: "Feutres, jus, chocolat : tout part. Un ton légèrement moucheté cache le reste." },
    { nom: "Vous louez le logement", valeur: "Stratifié ou compact", texte: "Facile à remplacer. On soigne l’étanchéité autour de l’évier, seul vrai point faible.", chemin: R + "renovation-appartement-paris/renovation-studio-paris/", lien: "Le studio à louer" },
    { nom: "Vous aimez ce qui vieillit", valeur: "Bois ou marbre", texte: "Ils gardent la mémoire de la cuisine. Un morceau de marbre près du four, du bois ailleurs : le mélange marche très bien." },
  ],
});

export const budget: Budget = typo({
  titre: "Le plan qui entre dans votre budget",
  texte: "La matière compte, mais les découpes et le transport comptent presque autant. On peut agir sur les trois.",
  postes: [
    { nom: "Deux matières", note: "La pierre autour de la plaque, le bois ou le stratifié sur le reste. Beau, et bien plus doux.", chemin: P + "renovation-cuisine/" },
    { nom: "Les tranches en stock", note: "Le marbrier a des coloris courants et des restes. Pour un petit plan, une chute suffit." },
    { nom: "Les découpes", note: "Un évier et une plaque posés par-dessus évitent de polir les bords." },
    { nom: "La longueur", note: "Sous trois mètres, un seul morceau. Au-delà, un raccord de plus à payer et à regarder." },
    { nom: "Les meubles", note: "Les garder et ne changer que le plan rajeunit une cuisine de dix ans.", chemin: C + "pose-cuisine/" },
    { nom: "La crédence", note: "La faire dans la chute du plan. Même matière, presque rien de plus.", chemin: C + "carrelage-cuisine-credence/" },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur le plan de travail",
  liste: [
    { q: "Quartz ou granit, que choisir ?", r: "Le quartz est régulier, sans entretien, mais il craint la chaleur. Le granit supporte tout, à condition d’être protégé contre les taches. Si vous posez vos casseroles sans réfléchir, prenez le granit. Si vous voulez du blanc uni, prenez le quartz." },
    { q: "Quelle est la différence entre le quartz et le quartzite ?", r: "Le quartz des cuisines est fabriqué : de la pierre broyée et de la résine. Le quartzite est une roche naturelle, taillée dans la carrière. Le second supporte mieux la chaleur et coûte souvent plus cher." },
    { q: "Peut-on changer le plan de travail sans changer la cuisine ?", r: "Oui, et c’est une transformation très rentable. On vérifie que les caissons sont droits et qu’ils supportent le poids. L’évier et la robinetterie se changent en même temps, puisque tout est démonté." },
    { q: "Quelle épaisseur pour un plan de travail ?", r: "38 mm pour un stratifié courant, 26 à 40 mm pour le bois, 12 mm pour le compact et la céramique, 20 à 30 mm pour la pierre. Les matières fines demandent des meubles bien alignés." },
    { q: "À quelle hauteur poser le plan de travail ?", r: "90 cm est la hauteur courante. Le bon repère est votre coude : le plan se trouve dix à quinze centimètres plus bas. Pour quelqu’un d’1,85 m, 95 cm soulage vraiment le dos." },
    { q: "Comment faire un plan de travail en angle ?", r: "En pierre, deux morceaux se rejoignent avec un joint de un à deux millimètres, teinté. En bois, on laisse la matière bouger. En stratifié, la coupe à 45 degrés se fait à l’atelier ou avec un gabarit." },
    { q: "Combien coûte la pose d’un plan de travail ?", r: "La matière fait l’essentiel, puis les découpes et l’accès. Entre un stratifié et un marbre, l’écart est énorme. Dites-nous votre budget et la longueur : nous proposons deux ou trois matières qui tiennent dedans, et nous en parlons.", chemin: P + "pose-de-cuisine/", lien: "Le prix d’une pose de cuisine" },
  ],
});

export const suite: Contenu["suite"] = { titre: "Finir la cuisine", texte: "Ce qui entoure le plan de travail, et les quartiers où nous le posons." };
export const cheminsVoisins = [
  C + "pose-cuisine/", C + "carrelage-cuisine-credence/", C + "cuisine-ouverte/", SOLS + "carrelage/", EAU + "plomberie-renovation/", C, P + "renovation-cuisine/", R + "renovation-appartement-paris/renovation-appartement-luxe-paris/",
  Z + "paris-6/", Z + "paris-7/", Z + "paris-15/", Z + "paris-16/",
];
