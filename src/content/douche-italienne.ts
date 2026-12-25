import { typo } from "@/lib/typo";
import type { Bref, Budget, LienListe } from "@/components/Blocs";
import type { Question } from "@/components/Questions";

const B = "/renovation-interieure/renovation-salle-de-bain/";
export const chemin = B + "douche-italienne/";

export const meta = {
  titre: "Douche à l’italienne à Paris : dimensions et pose | Mosa Renov",
  description:
    "Douche à l’italienne à Paris et en Île-de-France, en appartement ou en maison : dimensions, plancher bois, étage, étanchéité. Testez votre sol. Devis gratuit.",
};

export const entree = typo({
  titre: "Douche à l’italienne à\u00a0Paris",
  texte: "Pas de marche, pas de rebord, juste un sol qui continue. C’est la douche la plus simple à regarder et la plus exigeante à construire. Voici comment savoir si elle est possible chez vous.",
  alt: "Douche à l’italienne de plain-pied carrelée en pierre claire, bonde carrée au sol et paroi en verre",
});

export const bref: Bref = typo({
  texte:
    "Une douche à l’italienne est une douche de plain-pied, carrelée ou posée sur un receveur à fleur de sol. Elle est possible dans la plupart des logements, à une condition : trouver sous le sol assez de hauteur pour la bonde et la pente du tuyau. En étage ou sur un plancher en bois, c’est la première chose à vérifier.",
  reperes: [
    ["Budget", "Trois façons de la construire, pour trois budgets"],
    ["Dimensions", "80 × 80 cm au minimum, 90 × 120 cm pour être à l’aise"],
    ["Pente", "1 % au moins vers la bonde, soit 1 cm par mètre"],
    ["Séchage", "Deux couches d’étanchéité, 24 heures avant de carreler"],
  ],
});

export const test = typo({
  titre: "Peut-on faire une douche à l’italienne chez vous ?",
  texte: "Tout se joue dans l’épaisseur du sol. Décrivez le vôtre, la coupe se redessine et vous dit ce qui passe.",
  sols: [
    { id: "dalle", nom: "Béton, en étage" },
    { id: "bois", nom: "Plancher en bois" },
    { id: "terre", nom: "Rez-de-chaussée" },
  ],
  note: "Calcul simplifié : bonde de 7 cm, évacuation à 1,5 % de pente et carrelage de 1,5 cm. Un ressaut de 2 cm au plus est encore considéré comme de plain-pied. Sous la bonde, on garde environ 7 cm de béton. Un sondage remplace ces hypothèses par des mesures. Source : ",
  sources: [{ nom: "CSTB, guide de la douche de plain-pied", url: "https://www.bruit.fr/fichiers/guide-mise-en-oeuvre-douche-plain-pied.pdf" }],
});

export const tailles = typo({
  titre: "Quelles dimensions prévoir ?",
  texte: "Quatre douches à la même échelle. La bonne taille dépend surtout de la paroi : plus elle est courte, plus l’eau voyage.",
  liste: [
    { l: 80, h: 80, nom: "Le minimum", texte: "On s’y lave sans se cogner, rien de plus. Avec une porte, parce que l’eau sort de partout." },
    { l: 120, h: 90, nom: "La bonne taille", texte: "C’est aussi la dimension des douches accessibles aux personnes handicapées dans le neuf." },
    { l: 140, h: 90, nom: "Sans porte", texte: "Une seule paroi fixe et un passage ouvert. La zone d’éclaboussures reçoit la même étanchéité que la douche." },
    { l: 180, h: 100, nom: "À deux", texte: "Deux pommes, souvent deux bondes ou un caniveau. Vérifiez le débit du chauffe-eau avant de rêver." },
  ],
});

export const choisir = typo({
  titre: "Carrelée, receveur ou caniveau ?",
  texte: "Trois façons d’obtenir un sol continu. Elles ne demandent ni la même hauteur, ni la même patience.",
  alt: "Pomme de douche ronde chromée sur un mur en mosaïque de gris",
  liste: [
    { nom: "La douche carrelée", texte: "La forme de pente est coulée sur place ou fournie en panneau prêt à carreler. Le même carrelage court du lavabo à la douche. C’est la vraie douche à l’italienne, et celle où l’étanchéité ne pardonne rien.", chemin: "/metiers/sols/carrelage/carrelage-salle-de-bain/", lien: "Carrelage et faïence" },
    { nom: "Le receveur extra-plat", texte: "Une seule pièce, en résine ou en céramique, posée à fleur ou presque. Moins de joints, moins de risques, une pose plus rapide. C’est notre premier choix sur un plancher en bois.", chemin: B + "remplacement-baignoire-par-douche/", lien: "À la place d’une baignoire" },
    { nom: "Le caniveau", texte: "L’eau file vers une fente le long du mur. Une seule pente au lieu de quatre, donc de grands carreaux possibles au sol. Il se nettoie un peu plus souvent.", chemin: B + "salle-de-bain-cle-en-main/", lien: "La salle de bain clé en main" },
  ] as LienListe[],
});

export const budget: Budget = typo({
  titre: "Une douche à l’italienne dans votre budget",
  texte: "Le carrelage se voit, le reste se paie. Il y a presque toujours une façon plus simple d’arriver au même sol.",
  postes: [
    { nom: "Le sol", note: "Un panneau de pente prêt à carreler fait gagner des heures sur une chape coulée.", chemin: "/prix/douche-a-l-italienne/" },
    { nom: "À la place d’une baignoire", note: "On repart de son évacuation et l’on ne refait que les murs touchés.", chemin: "/prix/remplacement-baignoire-par-douche/" },
    { nom: "Le carrelage", note: "Un carreau de caractère au sol, un carreau simple aux murs. L’œil ne retient que le premier.", chemin: "/prix/pose-carrelage/" },
    { nom: "La paroi", note: "Une vitre fixe coûte moins qu’une porte, et elle se nettoie plus vite." },
    { nom: "La plomberie", note: "Si la douche reste près de la colonne, on évite l’essentiel des travaux cachés.", chemin: "/metiers/plomberie-chauffage/plomberie-renovation/" },
    { nom: "L’étanchéité", note: "La seule ligne où nous n’économisons pas. Une fuite coûte toujours plus cher.", chemin: "/metiers/plomberie-chauffage/recherche-de-fuite/" },
  ],
});

export const erreurs = typo({
  titre: "Les inconvénients, et comment les éviter",
  texte: "Une douche à l’italienne mal faite se repère au bout d’un an, souvent chez le voisin. Chaque défaut connu a sa parade.",
  liste: [
    { nom: "L’eau stagne", valeur: "La pente", texte: "Moins de 1 % et une flaque reste au milieu. On contrôle la pente à la règle avant de coller le premier carreau." },
    { nom: "L’eau passe dessous", valeur: "L’étanchéité", texte: "Ni le carrelage ni les joints ne retiennent l’eau. Deux couches de résine, des bandes dans les angles, puis un essai en eau de 24 heures." },
    { nom: "Le sol glisse", valeur: "Le carreau", texte: "On choisit une finition antidérapante, classée PN12 dans la zone mouillée, et des petits formats dont les joints accrochent le pied." },
    { nom: "La bonde déborde", valeur: "Le débit", texte: "Une grande pomme de pluie donne plus d’eau qu’une petite bonde n’en avale. Les deux se choisissent ensemble." },
    { nom: "La salle de bain est trempée", valeur: "La paroi", texte: "Elle monte à 1,80 m au moins. Sans porte, on protège aussi le sol autour de la douche." },
    { nom: "Le voisin entend tout", valeur: "Le bruit", texte: "Creuser une dalle l’affaiblit aussi contre le bruit. Une sous-couche et un manchon autour du tuyau règlent la question pendant la pose." },
  ],
  sources: [
    { nom: "CSTB, via Espace Aubade", url: "https://www.espace-aubade.fr/blog/douche/douche-zero-ressaut-tout-savoir.html" },
    { nom: "ABC Travaux", url: "https://abctravaux.org/etancheite-douche-italienne/" },
  ],
});

export const faq = typo({
  titre: "Vos questions sur la douche à l’italienne",
  liste: [
    { q: "Peut-on faire une douche à l’italienne à l’étage ?", r: "Oui, si l’on trouve la hauteur. Sur une dalle en béton, on creuse légèrement quand l’épaisseur le permet et que la copropriété l’accepte. Sinon, on choisit une bonde très basse, un receveur extra-plat, ou l’on relève un peu le sol de toute la pièce." },
    { q: "Peut-on poser une douche à l’italienne sur un plancher en bois ?", r: "Oui, avec précaution. Le bois bouge, et les règles de pose du carrelage étanche ne couvrent pas directement ce cas. On renforce le plancher, on pose une natte d’étanchéité qui absorbe les mouvements, ou l’on préfère un receveur d’une seule pièce.", chemin: "/metiers/sols/ragreage-chape/", lien: "Préparer le sol" },
    { q: "Quelles sont les dimensions standard d’une douche à l’italienne ?", r: "80 × 80 cm est le minimum, 90 × 120 cm la taille confortable, et 140 × 90 cm permet de se passer de porte. Comme elle est construite sur place, elle prend la forme qui reste : une niche, un angle, un sous-pente." },
    { q: "Faut-il un receveur pour une douche à l’italienne ?", r: "Pas forcément. On peut carreler directement sur une forme de pente étanche. Le receveur, à carreler ou fini, apporte une pente déjà faite en usine, ce qui évite l’erreur la plus fréquente." },
    { q: "Combien de temps durent les travaux ?", r: "Une à deux semaines selon l’état du sol. Le séchage prend sa part : 12 à 24 heures entre deux couches d’étanchéité, 24 heures avant de carreler, puis le temps des joints.", chemin: B, lien: "Le planning d’une salle de bain" },
    { q: "Faut-il l’accord de la copropriété ?", r: "Non si l’on garde la même évacuation et que l’on ne touche pas à la dalle. Creuser une dalle d’immeuble ou intervenir sur la colonne demande un vote : le gros œuvre est une partie commune.", chemin: "/renovation-interieure/immeuble-copropriete/", lien: "Travaux en copropriété" },
    { q: "Existe-t-il une aide pour une douche de plain-pied ?", r: "MaPrimeAdapt’ paie 50 ou 70 % des travaux, dans la limite de 22 000 € hors taxes, pour les ménages modestes à partir de 70 ans, ou plus tôt en cas de perte d’autonomie ou de handicap. La demande se dépose avant de signer le devis." },
  ] as Question[],
});

export const cheminsVoisins = [
  B, B + "remplacement-baignoire-par-douche/", "/prix/douche-a-l-italienne/", "/metiers/sols/carrelage/carrelage-salle-de-bain/", B + "salle-de-bain-cle-en-main/", B + "renovation-salle-d-eau-wc/", "/metiers/plomberie-chauffage/recherche-de-fuite/", "/metiers/plomberie-chauffage/plomberie-renovation/",
];
