import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Illustre, Reperes } from "@/components/Service";
import { A, B, BOIS, C, ELEC, I, MACON, P, PLACO, R, SOLS, Z } from "@/content/liens";

export const chemin = A + "renovation-loft-paris/";

export const meta: Contenu["meta"] = {
  titre: "Rénovation de loft à Paris : mezzanine, verrière | Mosa Renov",
  description:
    "Rénovation de loft à Paris, de l’atelier brut au logement habitable : changement de destination, mezzanine, verrière, isolation. Un devis construit sur votre budget.",
};

export const entree = typo<Contenu["entree"]>({
  court: "Loft",
  titre: "Rénovation de loft à Paris",
  texte: "Un atelier, une imprimerie, un entrepôt au fond d’une cour. Nous en faisons un logement chaud, clair et silencieux, sans lui enlever ce qui vous a plu.",
  ancre: "#hauteur",
  lien: "Que permet votre hauteur ?",
  photo: "loft-grandes-fenetres",
  alt: "Loft rénové avec grandes fenêtres d’atelier, mur de briques, bibliothèque et table en bois",
});

export const bref: Bref = typo({
  texte:
    "La rénovation d’un loft à Paris pose trois questions avant toutes les autres. Le local est-il déjà un logement ? Comment le chauffer ? Que faire de la hauteur ? Un loft habitable se termine en quatre à huit mois, démarches comprises si l’usage du lieu doit changer.",
  reperes: [
    ["Avant d’acheter", "Vérifier que le local est bien classé en habitation"],
    ["La hauteur", "Une mezzanine où dormir commence vers 3,20 m"],
    ["Le confort", "Toiture et vitrages d’abord, chauffage ensuite"],
    ["Budget", "Le vôtre. Un loft se termine très bien par étapes"],
  ],
});

export const hauteur: Entete = typo({
  titre: "Que permet votre hauteur sous plafond ?",
  texte: "Réglez la hauteur et la surface de votre loft. La coupe montre ce que l’on peut construire dedans, et si l’étage compte dans la surface habitable.",
  note: "Dessin à l’échelle. Une surface compte comme habitable à partir de 1,80 m sous plafond. La résistance du sol et des murs se vérifie avant de poser une mezzanine.",
});

export const coins: Illustre = typo({
  titre: "D’un plateau vide à une maison",
  texte: "Un grand volume ne se découpe pas comme un appartement. On place d’abord l’eau et l’escalier, et l’on garde la lumière pour la fin.",
  photo: "plateau-brut-fenetres-cintrees",
  alt: "Plateau brut en béton avec fenêtres cintrées, avant l’aménagement du loft",
  liste: [
    { nom: "La mezzanine", texte: "Elle laisse le séjour respirer si elle couvre moins de la moitié du plateau. On y met le lit ou le bureau, rarement les deux.", chemin: MACON + "creation-mezzanine/", lien: "Créer une mezzanine" },
    { nom: "La verrière", texte: "Elle ferme une chambre sans lui prendre le jour. Avec un vitrage feuilleté épais, elle arrête aussi une bonne partie du bruit.", chemin: BOIS + "verriere-atelier/", lien: "La verrière d’atelier" },
    { nom: "Le sol", texte: "Un béton lissé ou une résine courent d’un mur à l’autre sans joint. Sur une vieille dalle, on contrôle d’abord l’humidité.", chemin: SOLS + "beton-cire-resine/", lien: "Béton ciré et résine" },
    { nom: "La cuisine", texte: "Au milieu d’un plateau, l’îlot sert de repère. Il faut alors amener l’eau et l’électricité par le sol, avant la chape.", chemin: C + "cuisine-ouverte/", lien: "Dessiner une cuisine ouverte" },
  ],
});

export const obstacles: Reperes = typo({
  titre: "Les cinq questions à poser avant d’acheter",
  texte: "Un loft se visite avec un mètre et un carnet. Ces réponses décident du projet, et parfois de l’achat.",
  sources: [{ nom: "Ville de Paris, questions d’urbanisme", url: "https://www.paris.fr/services-et-infos-pratiques/urbanisme-et-architecture/les-regles-d-urbanisme-mode-d-emploi/faq-urbanisme-4410" }],
  liste: [
    { nom: "Est-ce un logement ?", valeur: "Le classement", texte: "Un atelier ou un commerce reste un local d’activité tant que la mairie n’a pas accepté son changement de destination. Demandez le dernier document d’urbanisme au vendeur, pas seulement l’annonce." },
    { nom: "Faut-il un permis ?", valeur: "Souvent une déclaration", texte: "Une déclaration préalable suffit si l’on ne touche ni à la façade ni à la structure et que l’on crée 5 m² de plancher au plus. Au-delà, c’est un permis de construire." },
    { nom: "Que dit la copropriété ?", valeur: "Le règlement", texte: "Certains règlements interdisent l’habitation en rez-de-chaussée ou sur cour. Une baie agrandie se vote toujours.", chemin: I, lien: "Travaux en copropriété" },
    { nom: "Où sont les évacuations ?", valeur: "La pente", texte: "Un ancien atelier a parfois un seul point d’eau, dans un coin. Plus la salle de bain s’en éloigne, plus le sol doit monter." },
    { nom: "Qu’y a-t-il dans le sol et le toit ?", valeur: "Les diagnostics", texte: "Plaques ondulées, colles, calorifuges : l’amiante est fréquent dans les locaux d’activité construits avant 1997. On le cherche avant de signer." },
  ],
});

export const deroule: Deroule = typo({
  titre: "Aménager un loft, dans l’ordre",
  texte: "Le plus visible arrive à la fin. Ce qui rend un loft agréable en janvier se fait au début.",
  etapes: [
    { nom: "Relever et demander", duree: "Un à cinq mois", texte: "Plan coté, sondages dans le sol, dossier pour la mairie et pour la copropriété. C’est la seule étape dont nous ne maîtrisons pas le délai." },
    { nom: "Fermer et isoler", duree: "Trois à six semaines", texte: "La toiture, puis les vitrages. Sous un grand volume, la chaleur monte et part par là.", chemin: PLACO + "doublage-isolation-interieure/", lien: "Isoler par l’intérieur" },
    { nom: "Passer les réseaux", duree: "Deux à quatre semaines", texte: "Eau, électricité, ventilation. On les laisse apparents s’ils sont beaux et bien alignés, on les cache sinon.", chemin: ELEC + "renovation-electrique/", lien: "Refaire l’électricité" },
    { nom: "Construire les niveaux", duree: "Deux à quatre semaines", texte: "Mezzanine, escalier, cloisons, verrière. La structure se cale sur des points solides vérifiés au départ." },
    { nom: "Finir", duree: "Quatre à six semaines", texte: "Sol, cuisine, salle de bain, peinture. On nettoie les briques au lieu de les peindre, sauf si elles s’effritent." },
  ],
});

export const budget: Budget = typo({
  titre: "Votre loft, à la mesure de votre budget",
  texte: "Un grand volume ne demande pas une grande dépense partout. L’espace fait déjà la moitié du travail.",
  postes: [
    { nom: "Isolation", note: "Toiture et vitrages en premier. C’est ce qui baisse la facture de chauffage tous les hivers.", chemin: PLACO + "doublage-isolation-interieure/" },
    { nom: "Mezzanine", note: "Une structure bois coûte moins qu’une charpente en acier et se monte plus vite.", chemin: MACON + "creation-mezzanine/" },
    { nom: "Murs", note: "Garder la brique ou le béton brut. Les nettoyer prend moins de temps que les doubler." },
    { nom: "Réseaux apparents", note: "Des tubes bien posés évitent des faux plafonds et des saignées.", chemin: ELEC },
    { nom: "Pièces d’eau", note: "Les grouper près de l’arrivée existante, dos à dos avec la cuisine.", chemin: B },
    { nom: "Par étapes", note: "On rend habitable d’abord. La verrière et les rangements peuvent venir l’an prochain." },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur la rénovation de loft",
  liste: [
    { q: "Quelle autorisation pour transformer un atelier en loft à Paris ?", r: "Il faut demander un changement de destination. Une déclaration préalable suffit si l’on ne modifie ni la façade ni la structure et que l’on crée 5 m² de plancher au plus. Dans les autres cas, c’est un permis de construire. La copropriété doit aussi être d’accord si son règlement limite l’habitation." },
    { q: "Comment aménager un loft de 50 m² ?", r: "On garde un seul grand séjour et l’on ferme une chambre par une verrière. La salle de bain et la cuisine partagent le même mur. Avec plus de 4 m de hauteur, la chambre passe sur une mezzanine et le séjour gagne une dizaine de mètres carrés.", chemin: BOIS + "verriere-atelier/", lien: "La verrière d’atelier" },
    { q: "Comment aménager un loft de 100 m² ?", r: "Il y a la place pour deux ou trois chambres. On les aligne du côté le moins éclairé et l’on garde la façade vitrée pour la pièce de vie. Un couloir large peut devenir un bureau ou une bibliothèque." },
    { q: "Quelle hauteur faut-il pour une mezzanine ?", r: "Vers 3,20 m, on peut tenir debout dessous et s’asseoir dans un lit au-dessus. À partir de 4,20 m, on se tient debout en haut aussi, et l’étage compte dans la surface habitable. Au-delà de 5 m, ce sont deux vrais niveaux.", chemin: MACON + "creation-mezzanine/", lien: "Créer une mezzanine" },
    { q: "Comment chauffer un loft sans se ruiner ?", r: "On commence par le toit et les vitrages, puis on chauffe le sol ou les murs plutôt que l’air. Un plancher chauffant donne une chaleur basse et régulière, là où vous êtes. Un brasseur d’air lent renvoie en bas ce qui est monté.", chemin: "/metiers/plomberie-chauffage/plancher-chauffant/", lien: "Le plancher chauffant" },
    { q: "Peut-on garder les briques et les poutres apparentes ?", r: "Oui, et c’est souvent une économie. On brosse, on rejointoie et l’on pose un fixateur mat. Le mur qui donne sur l’extérieur est alors le moins isolé : on compense par la toiture et les fenêtres." },
    { q: "Combien coûte la rénovation d’un loft ?", r: "Tout dépend de ce qui existe : un plateau brut n’a ni salle de bain ni tableau électrique, un loft ancien demande parfois un simple rafraîchissement. Donnez-nous votre budget, nous vous disons ce qui passe en premier et ce qui peut attendre.", chemin: P, lien: "Ce qui fait le prix des travaux" },
  ],
});

export const suite: Contenu["suite"] = { titre: "Pour aller plus loin", texte: "Les travaux qui font un loft, et les quartiers où les ateliers sont encore nombreux." };
export const cheminsVoisins = [
  MACON + "creation-mezzanine/", BOIS + "verriere-atelier/", C + "cuisine-ouverte/", SOLS + "beton-cire-resine/", A + "renovation-appartement-luxe-paris/", A, R,
  Z + "paris-10/", Z + "paris-11/", Z + "paris-19/", Z + "paris-20/", "/zones-intervention/seine-saint-denis-93/",
];
