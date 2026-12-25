import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Entete, Illustre, Reperes, Tableau } from "@/components/Service";
import { A, B, BOIS, C, ELEC, I, MACON, P, PLACO, R, Z } from "@/content/liens";

export const chemin = A + "renovation-chambre-de-bonne-paris/";

export const meta: Contenu["meta"] = {
  titre: "Rénovation de chambre de bonne à Paris, pour louer | Mosa Renov",
  description:
    "Rénovation de chambre de bonne à Paris : calculez si elle peut se louer (9 m² ou 20 m³), plans de 7 à 12 m², isolation sous les toits. Devis adapté à votre budget.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Chambre de bonne",
  titre: "Rénovation de chambre de bonne à Paris",
  texte: "Sixième étage, pente du toit, lavabo dans le couloir. Avec un bon plan et une bonne isolation, ces quelques mètres carrés deviennent un vrai logement.",
  ancre: "#louer",
  lien: "Peut-on la louer ? Calculez",
  photo: "petite-chambre-blanche",
  alt: "Petite chambre blanche sous les toits avec lit double, cadres au mur et plantes près de la fenêtre",
});

export const bref: Bref = typo({
  texte:
    "La rénovation d’une chambre de bonne à Paris prend deux à cinq semaines. Pour la louer comme logement, il faut une pièce d’au moins 9 m² sous 2,20 m de plafond, ou un volume de 20 m³. Les trois points délicats sont toujours les mêmes : la pente du toit, l’eau et le froid.",
  reperes: [
    ["Pour louer", "9 m² sous 2,20 m, ou 20 m³ de volume habitable"],
    ["Durée", "Deux à cinq semaines, escalier de service compris"],
    ["Le point faible", "Le toit, brûlant en août et glacé en février"],
    ["Budget", "Petite surface, petit chantier : tout se discute"],
  ],
});

export const calcul: Entete = typo({
  titre: "Votre chambre peut-elle se louer ?",
  texte: "Prenez un mètre. La pente du toit fait perdre de la surface, car on ne compte pas ce qui se trouve sous 1,80 m. La coupe refait le calcul pour vous.",
  note: "Calcul indicatif pour une pente à 45 degrés, sans combles ni débarras. Le mesurage officiel revient à un diagnostiqueur, et le règlement sanitaire local peut être plus strict.",
  sources: [{ nom: "Service-Public, logement décent", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2042" }],
});

export const plans: Tableau = typo({
  titre: "Aménager 7, 8, 9, 10 ou 12 m²",
  texte: "Chaque mètre ajouté change la liste de ce qui rentre.",
  colonnes: ["Surface", "Ce qui tient", "Le bon plan"],
  lignes: [
    { nom: "7 m²", a: "Un lit simple, un bureau, un lavabo", b: "Bureau, chambre d’appoint ou réserve. Trop petite pour être louée comme logement." },
    { nom: "8 m²", a: "Un lit relevable, une douche étroite, deux plaques", b: "Vérifier le volume : sous un plafond haut, les 20 m³ sont parfois atteints." },
    { nom: "9 m²", a: "Un lit sur estrade, une douche, une kitchenette", b: "Le lit coulisse sous la cuisine montée sur une estrade. La pièce reste libre le jour." },
    { nom: "10 m²", a: "Une vraie salle d’eau avec WC, un lit de 140", b: "La salle d’eau sous la partie haute, les rangements sous la pente.", chemin: B + "renovation-salle-d-eau-wc/" },
    { nom: "12 m² et plus", a: "Un coin nuit séparé, une table pour deux", b: "Réunir deux chambres voisines, quand c’est possible, donne un petit studio confortable.", chemin: A + "renovation-studio-paris/" },
  ],
});

export const coins: Illustre = typo({
  titre: "Vivre sous les toits sans y souffrir",
  texte: "Le charme est dans la vue. Le confort est dans ce que l’on met entre le zinc et vous.",
  photo: "toits-lucarnes-paris",
  alt: "Toits de Paris avec rangées de lucarnes au dernier étage, là où se trouvent les chambres de bonne",
  liste: [
    { nom: "L’isolation", texte: "Un isolant mince ne suffit pas. Dix à douze centimètres de fibre de bois gardent la chaleur en hiver et retardent celle de l’été de plusieurs heures.", chemin: PLACO + "doublage-isolation-interieure/", lien: "Isoler par l’intérieur" },
    { nom: "La fenêtre", texte: "Une lucarne qui ferme bien et un volet extérieur font plus qu’un climatiseur. Changer son aspect demande l’accord de la copropriété et de la mairie.", chemin: BOIS + "fenetres/", lien: "Les fenêtres" },
    { nom: "L’eau", texte: "La colonne passe souvent dans le couloir. Plus la douche est près, plus la pente est facile. On vérifie aussi que le plancher supporte le receveur.", chemin: "/metiers/plomberie-chauffage/plomberie-renovation/", lien: "La plomberie" },
    { nom: "L’électricité", texte: "Beaucoup de chambres sont encore branchées sur l’appartement du dessous. Il faut un compteur et un petit tableau à part.", chemin: ELEC + "tableau-electrique/", lien: "Le tableau électrique" },
    { nom: "Le bruit", texte: "Pas du voisin, pluie sur le zinc, ascenseur. Une sous-couche et un doublage bien désolidarisé changent les nuits.", chemin: PLACO + "isolation-phonique/", lien: "L’isolation phonique" },
  ],
});

export const regles: Reperes = typo({
  titre: "Louer une chambre de bonne : les règles",
  texte: "Un logement loué doit être décent. Ces points se règlent pendant les travaux.",
  sources: [{ nom: "Service-Public, logement décent", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2042" }, { nom: "Ville de Paris, WC broyeur", url: "https://www.paris.fr/pages/installer-un-wc-broyeur-dans-votre-logement-27225" }],
  liste: [
    { nom: "La taille", valeur: "9 m² ou 20 m³", texte: "L’un des deux suffit. Sous la pente, seules les parties à plus de 1,80 m comptent." },
    { nom: "Les WC", valeur: "Sur le palier, possible", texte: "Dans un logement d’une seule pièce, ils peuvent se trouver à l’extérieur, dans le même immeuble et faciles d’accès." },
    { nom: "Le WC broyeur", valeur: "En dernier recours", texte: "L’accord de la ville n’est plus demandé, celui de la copropriété l’est toujours. Il est interdit si un WC classique peut être raccordé ou s’il en existe déjà un.", chemin: B + "renovation-salle-d-eau-wc/", lien: "WC et salle d’eau" },
    { nom: "Le classement énergie", valeur: "F ou mieux", texte: "La classe G ne peut plus être proposée à un nouveau locataire depuis 2025. La classe F suivra en 2028. Sous un toit mal isolé, c’est souvent le point qui bloque.", chemin: "/metiers/renovation-energetique/", lien: "La rénovation énergétique" },
  ],
});

export const budget: Budget = typo({
  titre: "Une chambre de bonne, un petit budget bien placé",
  texte: "Sur dix mètres carrés, tout se compte vite. Voici l’ordre dans lequel nous dépenserions le vôtre.",
  postes: [
    { nom: "Le toit et la fenêtre", note: "À faire en premier. Sans isolation, aucun aménagement ne tient la comparaison en été.", chemin: PLACO + "doublage-isolation-interieure/" },
    { nom: "La salle d’eau", note: "Une cabine ou un receveur prêt à poser, contre la colonne. Pas de carrelage du sol au plafond.", chemin: B + "renovation-salle-d-eau-wc/" },
    { nom: "La kitchenette", note: "Un mètre vingt, deux plaques, un évier. Les meubles hauts en kit font très bien l’affaire.", chemin: C + "pose-cuisine/" },
    { nom: "Le lit", note: "Une estrade en bois avec tiroirs coûte moins qu’un lit escamotable et range davantage.", chemin: BOIS },
    { nom: "Le transport", note: "Six étages à pied, c’est du temps. On livre tout en une fois et l’on descend les gravats en sacs." },
    { nom: "Deux chambres à la fois", note: "Si vos voisins de palier rénovent aussi, les déplacements et l’évacuation se partagent." },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur la chambre de bonne",
  liste: [
    { q: "Peut-on louer une chambre de bonne de moins de 9 m² ?", r: "Oui, si son volume habitable atteint 20 m³. Une pièce de 8 m² sous 2,50 m de plafond y arrive tout juste. En dessous des deux seuils, elle ne peut pas être louée comme logement." },
    { q: "Comment aménager une chambre de bonne de 9 m² ?", r: "On monte la cuisine sur une estrade et le lit coulisse dessous. La douche se place contre la colonne d’eau, sous la partie la plus haute. Les rangements vont sous la pente, là où l’on ne tient pas debout.", chemin: BOIS + "placards-bibliotheques/", lien: "Les placards sur mesure" },
    { q: "Peut-on installer une douche dans une chambre de bonne ?", r: "Presque toujours, si une évacuation passe à proximité. On contrôle la solidité du plancher, on soigne l’étanchéité et l’on prévoit une ventilation. Un raccordement à une colonne commune demande l’accord de la copropriété.", chemin: B, lien: "La salle de bain" },
    { q: "Peut-on réunir plusieurs chambres de bonne ?", r: "Oui. Ouvrir une cloison entre deux chambres qui vous appartiennent est simple. Percer un mur porteur se vote, et prendre une partie du couloir commun suppose de l’acheter à la copropriété.", chemin: I, lien: "Les votes en copropriété" },
    { q: "Chambre de bonne ou chambre de service, est-ce la même chose ?", r: "Oui. Ces pièces du dernier étage logeaient le personnel des appartements du dessous. Dans les actes, elles apparaissent souvent comme chambre de service, parfois comme simple débarras : le mot employé dans le règlement de copropriété compte." },
    { q: "Combien de temps durent les travaux ?", r: "Deux semaines pour repeindre, refaire le sol et poser une kitchenette. Quatre à cinq avec une salle d’eau et l’isolation du toit. L’accord de la copropriété, quand il en faut un, s’ajoute avant." },
    { q: "Combien coûte la rénovation d’une chambre de bonne ?", r: "La création d’une salle d’eau et l’isolation font l’essentiel du prix. Dites-nous votre budget et ce que vous voulez en faire, louer, loger un étudiant ou travailler. Nous construisons le devis dans cet ordre-là.", chemin: P + "renovation-appartement-paris/", lien: "Ce qui fait bouger le prix" },
  ],
});

export const suite: Contenu["suite"] = { titre: "Autour des petites surfaces", texte: "Les pages utiles pour quelques mètres carrés sous les toits, et les quartiers où ces chambres sont nombreuses." };
export const cheminsVoisins = [
  A + "renovation-studio-paris/", B + "renovation-salle-d-eau-wc/", PLACO + "doublage-isolation-interieure/", BOIS + "placards-bibliotheques/", MACON + "creation-mezzanine/", A, R,
  Z + "paris-5/", Z + "paris-8/", Z + "paris-16/", Z + "paris-17/", "/conseils/dpe-location-travaux/"
];
