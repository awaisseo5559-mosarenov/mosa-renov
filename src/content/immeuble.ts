import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Illustre, Reperes, Tableau } from "@/components/Service";
import { A, ELEC, EAU, I, L, M, MACON, P, R, X, Z } from "@/content/liens";

export const chemin = I;

export const meta: Contenu["meta"] = {
  titre: "Rénovation d’immeuble à Paris et en Île-de-France | Mosa Renov",
  description:
    "Rénovation d’immeuble à Paris et en Île-de-France : parties communes, toiture, façade, immeuble de rapport. Majorités de vote, qui paie et budget par étapes.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Immeuble et copropriété",
  titre: "Rénovation d’immeuble à Paris et en Île-de-France",
  texte: "Un immeuble se répare avec des outils, et d’abord avec un vote. Nous préparons un dossier que le voisin du deuxième peut comprendre en cinq minutes.",
  ancre: "#vote",
  lien: "Quelle majorité pour vos travaux ?",
  photo: "immeubles-haussmanniens-arbres",
  alt: "Façades d’immeubles haussmanniens parisiens derrière une rangée d’arbres",
});

export const bref: Bref = typo({
  texte:
    "La rénovation d’un immeuble commence par ce qui le protège : le toit, la façade, les réseaux. Viennent ensuite l’escalier et les logements. En copropriété, l’entretien se vote à la majorité simple, les transformations à la majorité absolue. Entre la première idée et le premier échafaudage, comptez un an. Un propriétaire unique va deux fois plus vite.",
  reperes: [
    ["Avant le chantier", "Environ un an, d’une assemblée à l’autre"],
    ["Entretien", "Majorité simple, article 24"],
    ["Transformation", "Majorité absolue, article 25"],
    ["Budget", "Réparti par tantièmes et étalé par tranches"],
  ],
});

export const vote: Entete = typo({
  titre: "Vos travaux seront-ils votés ?",
  texte: "Choisissez les travaux, puis réglez la salle : qui est là, et qui dit oui. Les sièges gris sont les absents, et ce sont souvent eux qui décident.",
  note: "Simulation en voix égales. Dans la réalité, chaque lot pèse selon ses tantièmes. Le règlement de copropriété peut prévoir des cas particuliers.",
  sources: [
    { nom: "ANIL, travaux et majorités", url: "https://www.anil.org/copropriete-travaux-majorites/" },
    { nom: "Service-Public", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2137" },
  ],
});

export const ordre: Deroule = typo({
  titre: "Dans quel ordre rénover un immeuble ancien",
  texte: "De haut en bas et du dehors vers le dedans. Un escalier repeint sous un toit qui fuit se repeint deux fois.",
  etapes: [
    { nom: "Le toit et la zinguerie", duree: "D’abord", texte: "Une gouttière percée abîme une façade en deux hivers. C’est la dépense la plus facile à justifier en assemblée.", chemin: X + "toiture/", lien: "La toiture" },
    { nom: "La façade", duree: "Ensuite", texte: "L’échafaudage coûte cher. On en profite pour les volets, les balcons, les descentes d’eau et l’isolation si elle est possible.", chemin: X + "ravalement-facade/", lien: "Le ravalement" },
    { nom: "Les colonnes", duree: "Avant les peintures", texte: "Eau, évacuations, électricité. Ouvrir l’escalier une fois vaut mieux que quatre.", chemin: EAU + "plomberie-renovation/", lien: "La plomberie" },
    { nom: "La cave et le sol", duree: "En parallèle", texte: "Humidité, éclairage, portes. C’est souvent là que l’on trouve la cause des fissures du rez-de-chaussée.", chemin: MACON + "traitement-humidite/", lien: "L’humidité" },
    { nom: "Le hall et l’escalier", duree: "À la fin", texte: "La récompense. Quelques semaines, peu de bruit, et tout le monde en profite chaque matin.", chemin: I + "renovation-cage-escalier/", lien: "La cage d’escalier" },
  ],
});

export const voisins: Illustre = typo({
  titre: "Ce que nous faisons pour que l’immeuble vous parle encore",
  texte: "La moitié des conflits vient de la poussière, l’autre moitié de ce que personne n’a été prévenu.",
  photo: "toits-zinc-vus-du-ciel",
  alt: "Toits en zinc et cheminées d’immeubles parisiens vus du ciel",
  liste: [
    { nom: "Prévenir", texte: "Une affiche dans le hall quinze jours avant, avec les dates, les heures bruyantes et un numéro qui répond." },
    { nom: "Protéger", texte: "Ascenseur habillé, marches couvertes, murs d’angle protégés. Photos avant et après, partagées avec le syndic." },
    { nom: "Nettoyer", texte: "L’escalier est balayé chaque soir et lavé chaque vendredi. Les gravats ne dorment pas dans la cour." },
    { nom: "Respecter les horaires", texte: "À Paris, les travaux bruyants se font de 7 h à 22 h en semaine et de 8 h à 20 h le samedi. Rien le dimanche ni les jours fériés. Beaucoup de règlements sont plus stricts, et nous les suivons." },
    { nom: "Rendre compte", texte: "Un point écrit par semaine pour le conseil syndical. Ce qui est fait, ce qui vient, ce qui a surpris." },
  ],
});

export const quiPaie: Tableau = typo({
  titre: "Partie commune ou privative : qui paie ?",
  texte: "La réponse est dans le règlement de copropriété. Voici les cas les plus courants.",
  colonnes: ["Élément", "Le plus souvent", "Qui paie"],
  lignes: [
    { nom: "Toit, façade, murs porteurs", a: "Parties communes", b: "Tous les copropriétaires, selon leurs tantièmes", chemin: X },
    { nom: "Colonnes d’eau et d’évacuation", a: "Communes jusqu’au raccordement", b: "La copropriété, puis chacun chez soi", chemin: EAU },
    { nom: "Fenêtres", a: "Privatives, mais l’aspect extérieur est commun", b: "Le propriétaire, avec accord sur le modèle", chemin: "/metiers/menuiserie/fenetres/" },
    { nom: "Porte d’entrée du logement", a: "Privative, côté palier commun pour la couleur", b: "Le propriétaire" },
    { nom: "Balcon", a: "Structure commune, sol privatif", b: "Partagé selon le règlement", chemin: X + "balcons-terrasses/" },
    { nom: "Ascenseur et escalier", a: "Parties communes", b: "Selon l’usage : le rez-de-chaussée paie souvent moins", chemin: I + "renovation-cage-escalier/" },
  ],
});

export const entier: Reperes = typo({
  titre: "Vous possédez tout l’immeuble",
  texte: "Immeuble de rapport, héritage, investissement locatif : sans assemblée, tout dépend du calendrier des locataires.",
  sources: [{ nom: "Service-Public, plan pluriannuel de travaux", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F36760" }],
  liste: [
    { nom: "Avant d’acheter", valeur: "Une visite du toit à la cave", texte: "Nous regardons la couverture, les planchers, les colonnes et les compteurs. Vous recevez un ordre de priorité, utile pour négocier." },
    { nom: "Avec des locataires", valeur: "Logement par logement", texte: "On refait les parties communes d’abord, puis chaque logement entre deux locations. Les mêmes matériaux partout font baisser le prix.", chemin: A, lien: "Rénover un appartement" },
    { nom: "Vide", valeur: "Tout d’un coup", texte: "Un seul chantier de six à douze mois, une seule installation, et des équipes qui passent d’un étage à l’autre.", chemin: R, lien: "La rénovation intérieure" },
    { nom: "L’énergie", valeur: "Le DPE décide", texte: "Les logements les moins bien classés perdent peu à peu le droit d’être loués. On traite le toit, les fenêtres et le chauffage ensemble.", chemin: M + "renovation-energetique/", lien: "La rénovation énergétique" },
    { nom: "En copropriété", valeur: "Le plan sur dix ans", texte: "Un immeuble d’habitation de plus de quinze ans en copropriété doit avoir un plan pluriannuel de travaux, mis à jour tous les dix ans. Il prépare les dépenses, mais chaque chantier reste voté." },
  ],
});

export const budget: Budget = typo({
  titre: "Un budget que l’assemblée peut accepter",
  texte: "Un devis trop lourd est repoussé d’un an, et l’immeuble continue à s’abîmer. Nous préparons plusieurs versions, de l’urgent au complet.",
  postes: [
    { nom: "Les tranches", note: "L’urgent cette année, le reste sur deux ou trois exercices. Chaque tranche a son prix et sa date." },
    { nom: "L’échafaudage", note: "Grouper façade, gouttières et balcons. On ne le monte qu’une fois.", chemin: X + "ravalement-facade/" },
    { nom: "Par lot", note: "Le coût par appartement, déjà calculé. C’est le chiffre que chacun cherche en assemblée." },
    { nom: "Les travaux privés", note: "Plusieurs voisins refont leur salle de bain pendant les colonnes ? Le prix se discute à plusieurs.", chemin: R + "renovation-salle-de-bain/" },
    { nom: "Le fonds travaux", note: "Il est fait pour cela. Le syndic peut dire combien il contient avant le vote." },
    { nom: "Les aides", note: "Elles existent pour les travaux d’énergie votés en copropriété, sous conditions. Elles se demandent avant de commencer.", chemin: M + "renovation-energetique/" },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur l’immeuble et la copropriété",
  liste: [
    { q: "Quels sont les horaires de travaux en copropriété à Paris ?", r: "La ville autorise les travaux bruyants de 7 h à 22 h en semaine et de 8 h à 20 h le samedi. Ils sont interdits le dimanche et les jours fériés. Le règlement de copropriété peut être plus strict, par exemple de 9 h à 18 h. C’est alors lui qui s’applique dans l’immeuble." },
    { q: "Qui paie les travaux dans les parties communes ?", r: "Tous les copropriétaires, selon leurs tantièmes. Pour l’ascenseur ou l’escalier, la répartition tient compte de l’utilité pour chaque lot. Celui qui vend en cours de route paie les appels de fonds échus avant la vente, sauf accord différent." },
    { q: "Quelle majorité pour voter des travaux ?", r: "La majorité des présents suffit pour l’entretien et les réparations. Les améliorations et les travaux privés qui touchent aux parties communes demandent la majorité de tous les copropriétaires. Si le projet obtient au moins un tiers des voix, un second vote peut avoir lieu tout de suite, à la majorité simple." },
    { q: "Faut-il l’accord de la copropriété pour des travaux chez soi ?", r: "Non pour la peinture, les sols ou une cuisine. Oui si vous touchez à un mur porteur, à une colonne, à la façade ou à une fenêtre vue de la rue. La demande doit être envoyée au syndic avant la convocation de l’assemblée, avec les plans.", chemin: MACON + "ouverture-mur-porteur/", lien: "Ouvrir un mur porteur" },
    { q: "Combien de temps pour rénover un immeuble entier ?", r: "Six à douze mois pour un petit immeuble vide. En copropriété occupée, on avance par opérations : deux à quatre mois pour un ravalement, trois à six semaines pour un escalier, une semaine par étage pour des colonnes." },
    { q: "Intervenez-vous en urgence pour un syndic ?", r: "Nous répondons aux fuites, aux chutes d’enduit et aux infiltrations par une mise en sécurité, puis un devis. Le syndic peut faire exécuter les travaux urgents avant l’assemblée, qu’il doit ensuite convoquer.", chemin: EAU + "recherche-de-fuite/", lien: "La recherche de fuite" },
    { q: "Quel budget pour rénover un immeuble ?", r: "L’état du toit, de la façade et des réseaux décide de tout. Nous commençons par une visite complète et un ordre de priorité. Ensuite, dites-nous ce que l’immeuble peut dépenser par an, et nous découpons le projet pour que cela rentre.", chemin: P, lien: "Les prix des travaux" },
  ],
});

export const suite: Contenu["suite"] = { titre: "Autour de l’immeuble", texte: "Les parties communes, l’extérieur, et les arrondissements aux immeubles les plus anciens." };
export const cheminsVoisins = [
  I + "renovation-cage-escalier/", X + "ravalement-facade/", X + "toiture/", MACON + "ouverture-mur-porteur/", ELEC + "mise-aux-normes-electrique/", A + "renovation-appartement-haussmannien/", L + "renovation-bureaux-paris/", A + "renovation-appartement-ancien/",
  Z + "paris-4/", Z + "paris-7/", Z + "paris-16/", Z + "paris-17/", "/conseils/autorisation-travaux-copropriete/"
];
