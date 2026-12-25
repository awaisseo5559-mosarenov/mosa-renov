import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Illustre, Reperes } from "@/components/Service";
import { A, B, BOIS, C, ELEC, P, PEINTURE, PLACO, R, SOLS, Z } from "@/content/liens";

export const chemin = A + "renovation-appartement-luxe-paris/";

export const meta: Contenu["meta"] = {
  titre: "Rénovation d’appartement de luxe à Paris | Mosa Renov",
  description:
    "Rénovation d’appartement de luxe à Paris : marbre, chêne, laiton, staff, sur-mesure. Composez votre ambiance, voyez les étapes et décidez où placer votre budget.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Haut de gamme",
  titre: "Rénovation d’appartement de luxe à Paris",
  texte: "Le luxe se remarque quand on ne voit rien : pas de joint, pas de fil, pas de porte qui frotte. Nous travaillons pour ce silence-là.",
  ancre: "#matieres",
  lien: "Composer une ambiance",
  photo: "salon-rotonde-moulures",
  alt: "Salon en rotonde d’un appartement parisien de standing, moulures, hauts rideaux et canapés clairs",
});

export const bref: Bref = typo({
  texte:
    "Une rénovation d’appartement de luxe à Paris dure six à douze mois et se prépare presque aussi longtemps. Les matériaux comptent, mais la différence vient du dessin, du calepinage et du temps laissé aux finitions. Nous suivons votre architecte ou votre décorateur, ou nous vous aidons à en choisir un.",
  reperes: [
    ["Durée", "Six à douze mois, études non comprises"],
    ["Ce qui change", "Le dessin de chaque détail avant le premier coup de marteau"],
    ["Les délais longs", "Marbre, menuiseries et robinetterie se commandent tôt"],
    ["Budget", "Concentré là où l’œil et la main se posent"],
  ],
});

export const matieres: Entete = typo({
  titre: "Composez votre ambiance",
  texte: "Un sol, un mur, un métal. Trois choix suffisent à donner le ton d’un appartement. Essayez, la pièce se refait devant vous.",
  note: "Dessin d’intention. Les vraies matières se choisissent en main, à la lumière de votre séjour, et sur de grands échantillons.",
});

export const details: Illustre = typo({
  titre: "Ce qui sépare le beau du très beau",
  texte: "Deux appartements peuvent avoir le même marbre. Un seul a les veines qui se suivent d’une dalle à l’autre.",
  photo: "salon-boiseries-tableau",
  alt: "Salon avec boiseries claires, grand tableau encadré, rideaux et parquet ancien",
  liste: [
    { nom: "Le calepinage", texte: "Chaque dalle et chaque lame est dessinée avant d’être coupée. Les joints tombent dans l’axe des portes et des fenêtres.", chemin: SOLS + "parquet/parquet-point-de-hongrie/", lien: "Le parquet point de Hongrie" },
    { nom: "Les murs", texte: "Un enduit tiré trois fois et poncé à la lumière rasante. C’est la lampe du soir qui révèle un mur mal préparé.", chemin: PEINTURE + "enduit-lissage-murs/", lien: "L’enduit et le lissage" },
    { nom: "Les moulures", texte: "On prend une empreinte de l’existant et l’on recrée les mètres manquants en staff. La couture ne se voit pas.", chemin: PLACO + "platre-moulures/", lien: "Plâtre et moulures" },
    { nom: "La lumière", texte: "Plusieurs sources faibles plutôt qu’une forte, sur variateur. On prévoit les circuits avant les plâtres.", chemin: ELEC + "eclairage-spots-led/", lien: "L’éclairage" },
    { nom: "Les rangements", texte: "Un dressing qui se referme comme une boiserie, avec la même corniche que la pièce.", chemin: BOIS + "dressing-sur-mesure/", lien: "Le dressing sur mesure" },
  ],
});

export const deroule: Deroule = typo({
  titre: "Comment se déroule un chantier haut de gamme",
  texte: "Plus de temps sur le papier, moins d’hésitations sur place.",
  etapes: [
    { nom: "Le relevé", duree: "Deux à trois semaines", texte: "Tout est mesuré, jusqu’aux faux aplombs. Les moulures et les parquets à garder sont numérotés et protégés." },
    { nom: "Le dessin", duree: "Deux à quatre mois", texte: "Plans, coupes, élévations de chaque mur, échantillons validés. C’est aussi le moment du dossier pour la copropriété." },
    { nom: "Le gros œuvre et les réseaux", duree: "Deux à trois mois", texte: "Structure, plomberie, électricité, climatisation, son. Tout ce qui ne se verra plus est photographié avant d’être refermé." },
    { nom: "Les matières", duree: "Deux à quatre mois", texte: "Marbrier, staffeur, menuisier, peintre. Un témoin est posé et validé avant de continuer." },
    { nom: "Les réglages", duree: "Deux à quatre semaines", texte: "Jeux de portes, alignements, variateurs, dernières retouches à la lampe. Nous partons quand la liste est vide." },
  ],
});

export const choisir: Reperes = typo({
  titre: "Cinq matières et ce qu’elles demandent",
  texte: "Une belle matière vieillit. Autant savoir comment avant de la choisir.",
  liste: [
    { nom: "Le marbre", valeur: "Vivant", texte: "Il se raye et craint le citron. Superbe en salle de bain ou en cheminée, il demande de l’indulgence en cuisine.", chemin: C + "pose-plan-de-travail/", lien: "Comparer les plans de travail" },
    { nom: "Le chêne massif", valeur: "Réparable", texte: "Il se ponce plusieurs fois et se patine. Un chêne français bien sec bouge peu, encore faut-il lui laisser du jeu.", chemin: SOLS + "parquet/", lien: "Les parquets" },
    { nom: "Le laiton", valeur: "Changeant", texte: "Brut, il fonce et garde la trace des doigts. Verni, il reste clair mais ne se patine pas. Les deux se défendent." },
    { nom: "Le papier peint panoramique", valeur: "Spectaculaire", texte: "Un seul mur suffit. Il faut un support parfait et un poseur habitué aux raccords.", chemin: PEINTURE + "pose-papier-peint/", lien: "La pose de papier peint" },
    { nom: "La chaux et le tadelakt", valeur: "Doux", texte: "Une matière sans joint, agréable sous la main. Elle se nettoie au savon doux, jamais aux produits acides." },
  ],
});

export const budget: Budget = typo({
  titre: "Le haut de gamme, dans un budget tenu",
  texte: "Un bel appartement n’est pas cher partout. Il est juste là où il faut, et simple ailleurs.",
  postes: [
    { nom: "Les pièces de réception", note: "C’est là que vont le marbre, le staff et le sur-mesure. Les chambres restent sobres." },
    { nom: "Le marbre", note: "Une belle dalle en crédence et une pierre plus simple au sol. Les chutes font les seuils et les étagères.", chemin: C + "pose-plan-de-travail/" },
    { nom: "La menuiserie", note: "Façades dessinées pour vous, caissons standard derrière. Fermé, personne ne voit la différence.", chemin: BOIS },
    { nom: "La robinetterie", note: "La même gamme dans toutes les salles de bain : le prix se discute mieux sur une commande groupée.", chemin: B },
    { nom: "L’existant", note: "Un parquet Versailles ou une cheminée d’origine restaurés valent mieux qu’une copie neuve.", chemin: A + "renovation-appartement-haussmannien/" },
    { nom: "Le calendrier", note: "Commander tôt évite les livraisons express et les équipes qui attendent." },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur la rénovation haut de gamme",
  liste: [
    { q: "Qu’est-ce qu’une rénovation d’appartement de luxe ?", r: "C’est un chantier où tout est dessiné avant d’être construit. Les matériaux sont nobles, mais surtout ajustés : veines alignées, joints réguliers, portes affleurantes. Le temps passé à préparer et à finir dépasse souvent celui de la pose." },
    { q: "Faut-il un architecte d’intérieur ?", r: "Pour redistribuer un grand appartement ou créer un décor complet, oui, il fait gagner du temps et évite des erreurs. Pour refaire une salle de bain ou une cuisine de belle facture, un bon relevé et des échantillons suffisent souvent. Nous travaillons avec le vôtre si vous en avez un." },
    { q: "Combien de temps durent les travaux ?", r: "Six à douze mois pour un appartement entier. Le marbre et les menuiseries sur mesure demandent plusieurs semaines de fabrication. On les commande donc avant même la fin de la démolition." },
    { q: "Peut-on moderniser un appartement de standing sans perdre son âme ?", r: "Oui. On garde les volumes, les moulures, les portes et les sols qui valent la peine. Le moderne se loge dans la cuisine, les salles de bain et l’éclairage, là où le confort a changé.", chemin: A + "renovation-appartement-haussmannien/", lien: "L’appartement haussmannien" },
    { q: "Comment installer la climatisation dans un bel appartement ?", r: "On cache les gaines dans un faux plafond de couloir ou au-dessus des placards, avec des grilles dans la corniche. Le groupe extérieur est le point difficile : s’il se voit de la rue ou de la cour, il faut un vote en copropriété et un accord d’urbanisme.", chemin: "/metiers/plomberie-chauffage/climatisation/", lien: "La climatisation" },
    { q: "Comment se passe le chantier pour les voisins ?", r: "Protection des parties communes, horaires annoncés, évacuation des gravats à heure fixe. À Paris, les travaux bruyants sont permis de 7 h à 22 h en semaine et de 8 h à 20 h le samedi. Nous nous arrêtons bien avant le soir." },
    { q: "Quel budget prévoir pour une rénovation de luxe ?", r: "Le niveau de finition se règle pièce par pièce, donc le budget aussi. Dites-nous la somme et ce qui compte le plus pour vous. Nous plaçons l’argent à ces endroits-là, et nous proposons du simple et bien fait ailleurs.", chemin: P, lien: "Ce qui fait le prix des travaux" },
  ],
});

export const suite: Contenu["suite"] = { titre: "Les savoir-faire derrière", texte: "Les métiers qui comptent le plus dans un appartement de standing, et les arrondissements où ils travaillent souvent." };
export const cheminsVoisins = [
  A + "renovation-appartement-haussmannien/", PLACO + "platre-moulures/", SOLS + "parquet/parquet-point-de-hongrie/", BOIS + "dressing-sur-mesure/", B + "salle-de-bain-cle-en-main/", C + "pose-plan-de-travail/", A, "/metiers/", R,
  Z + "paris-6/", Z + "paris-7/", Z + "paris-8/", Z + "paris-16/",
];
