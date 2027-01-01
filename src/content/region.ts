import { A, B, C, EAU, ELEC, I, L, M, P, PEINTURE, R } from "@/content/liens";
import { fiches } from "@/content/fiches";
import { typo } from "@/lib/typo";

/**
 * Nous travaillons dans toute l'Île-de-France, pas seulement à Paris.
 * Chaque page terminée a son propre texte : ce que son sujet change d'un département à l'autre.
 */
export const regions: Record<string, { titre: string; texte: string }> = typo({
  "/": {
    titre: "Et dans toute l’Île-de-France",
    texte: "Une meulière à Vincennes, un pavillon à Melun, des bureaux à La Défense ou un appartement à Versailles : nous travaillons dans les huit départements de la région. C’est là, hors de Paris, que se trouvent la plupart des maisons à agrandir, à isoler ou à surélever.",
  },
  "/realisations/": {
    titre: "Et votre chantier ?",
    texte: "Nous travaillons à Paris et dans les sept autres départements d’Île-de-France, en appartement, en maison et en local professionnel. Choisissez le vôtre pour voir ce que l’on y rénove le plus souvent.",
  },
  "/contact/": {
    titre: "Où nous venons vous voir",
    texte: "Dans les vingt arrondissements de Paris et dans toute l’Île-de-France. Choisissez votre département : sa page dit ce que l’on y rénove le plus et comment nous nous organisons pour y venir.",
  },
  [R]: {
    titre: "Rénovation intérieure dans toute l’Île-de-France",
    texte: "Un trois-pièces à Belleville, un pavillon à Melun, des bureaux à Nanterre : la méthode reste la même. Ce qui change, c’est l’accès, l’âge des murs et la mairie à qui l’on écrit. Dites-nous votre commune, nous faisons le reste.",
  },
  [A]: {
    titre: "Rénovation d’appartement en Île-de-France",
    texte: "Passé le périphérique, les appartements changent. Immeubles des années 1930 à Boulogne, grandes résidences des années 1970 à Créteil ou à Cergy, logements plus récents à Massy. On y trouve souvent un ascenseur et un parking, et un chantier plus facile à livrer.",
  },
  [A + "renovation-appartement-haussmannien/"]: {
    titre: "Du haussmannien, il y en a aussi hors de Paris",
    texte: "Neuilly, Levallois, Vincennes et Saint-Mandé ont leurs immeubles en pierre de taille, avec moulures, parquet et cheminées. Versailles et Saint-Germain-en-Laye gardent des appartements plus anciens encore. Les gestes de restauration sont les mêmes.",
  },
  [A + "renovation-studio-paris/"]: {
    titre: "Rénovation de studio en Île-de-France",
    texte: "Près des universités et des gares, un studio se loue vite s’il est bien pensé : Cachan, Nanterre, Saint-Denis, Orsay, Cergy. Les surfaces sont souvent plus généreuses qu’à Paris. Les règles de décence, elles, ne changent pas.",
  },
  [A + "renovation-loft-paris/"]: {
    titre: "Rénovation de loft en Île-de-France",
    texte: "Les grands volumes se trouvent surtout de l’autre côté du périphérique : Montreuil, Pantin, Saint-Ouen, Ivry. Anciens ateliers, imprimeries, entrepôts. Avant d’acheter, il faut demander à la mairie si le lieu peut devenir un logement.",
  },
  [A + "renovation-appartement-luxe-paris/"]: {
    titre: "Rénovation haut de gamme en Île-de-France",
    texte: "Un appartement avec terrasse à Neuilly, un duplex à Boulogne, une maison de ville à Versailles. Les marbriers, les staffeurs et les ébénistes se déplacent, et l’atelier prépare tout avant de venir.",
  },
  [A + "renovation-chambre-de-bonne-paris/"]: {
    titre: "Les petites surfaces hors de Paris",
    texte: "La chambre de bonne est très parisienne, mais on en trouve aussi sous les toits de Neuilly, de Vincennes ou de Versailles. Ailleurs en Île-de-France, la question se pose pour un grenier ou une dépendance. Le calcul des 9 m² reste le même.",
  },
  [A + "renovation-appartement-ancien/"]: {
    titre: "L’ancien, d’un département à l’autre",
    texte: "Brique et faubourg à Montreuil, meulière à Vincennes, pierre à Versailles, immeubles de la Reconstruction dans bien des villes. Chaque matériau a sa façon de respirer, et sa façon de mal vieillir. Nous regardons le mur avant de choisir l’isolant.",
  },
  [R + "renovation-maison/"]: {
    titre: "Rénovation de maison, département par département",
    texte: "Meulières du Val-de-Marne, pavillons de l’Essonne et de Seine-Saint-Denis, maisons de bourg en Seine-et-Marne et dans le Val-d’Oise, villas des Yvelines. Chaque commune a son plan d’urbanisme : nous le lisons avant de dessiner une fenêtre ou un toit.",
  },
  [B]: {
    titre: "Rénovation de salle de bain en Île-de-France",
    texte: "À Paris, la difficulté est souvent le plancher ancien. Dans les Hauts-de-Seine ou le Val-de-Marne, ce sont plutôt des dalles en béton et des colonnes communes. Dans une maison des Yvelines ou de Seine-et-Marne, l’évacuation se déplace plus facilement.",
  },
  [B + "douche-italienne/"]: {
    titre: "Votre douche à l’italienne en Île-de-France",
    texte: "Au rez-de-chaussée d’un pavillon, dans l’Essonne ou le Val-d’Oise, on peut en général creuser et trouver la bonne pente. Dans une résidence du 92 ou du 94, la dalle appartient à la copropriété : on rehausse un peu, ou l’on choisit un receveur extra-plat.",
  },
  [B + "remplacement-baignoire-par-douche/"]: {
    titre: "Remplacer sa baignoire en Île-de-France",
    texte: "Les résidences des années 1960 à 1980 ont presque toutes la même salle de bain : une baignoire contre le mur du fond. De Sarcelles à Évry, la douche prend sa place sans toucher aux cloisons. C’est le chantier le plus simple à organiser.",
  },
  [B + "pose-wc-suspendu/"]: {
    titre: "Pose de WC suspendu à Paris et autour",
    texte: "En appartement à Courbevoie ou à Créteil, les WC sont souvent adossés à une gaine technique, l’endroit rêvé pour cacher un bâti-support. Dans une maison, on profite du chantier pour en ajouter un second à l’étage.",
  },
  [B + "salle-de-bain-cle-en-main/"]: {
    titre: "Salle de bain clé en main en Île-de-France",
    texte: "Nous livrons, nous montons, nous évacuons, que vous habitiez Issy-les-Moulineaux, Chelles ou Rambouillet. Pour une maison ou une résidence avec parking, le matériel arrive en une seule fois et le chantier commence plus tranquillement.",
  },
  [B + "renovation-salle-d-eau-wc/"]: {
    titre: "Salle d’eau et WC, à Paris et en banlieue",
    texte: "Les petites pièces d’eau ne sont pas réservées aux studios parisiens. Sous l’escalier d’un pavillon de Seine-Saint-Denis, au bout d’une chambre à Antony, une salle d’eau de 2 m² change la vie d’une famille.",
  },
  [C]: {
    titre: "Rénovation de cuisine en Île-de-France",
    texte: "Une cuisine de 5 m² à Paris cherche de la place. Une cuisine de pavillon, en Seine-et-Marne ou dans les Yvelines, cherche plutôt la lumière et le jardin. Dans les deux cas, on commence par l’eau, l’air et les prises.",
  },
  [C + "pose-cuisine/"]: {
    titre: "Poseur de cuisine en Île-de-France",
    texte: "Votre cuisine sort d’un magasin de Vélizy, de Gonesse ou d’Évry ? Nous la posons chez vous, à Paris comme dans les sept départements autour. Vérifiez seulement la date de livraison : c’est elle qui fixe celle de la pose.",
  },
  [C + "carrelage-cuisine-credence/"]: {
    titre: "Carreleur pour votre cuisine, à Paris et autour",
    texte: "Dans une maison, le carrelage continue souvent vers l’entrée ou la terrasse, et le calepinage se dessine pour tout le rez-de-chaussée. En appartement, dans le 92, le 93 ou le 94, on surveille surtout l’épaisseur et le bruit chez le voisin du dessous.",
  },
  [C + "pose-plan-de-travail/"]: {
    titre: "Votre plan de travail, livré en Île-de-France",
    texte: "Une plaque de pierre entière passe par la baie d’un pavillon. Elle ne passe pas toujours dans l’escalier d’un immeuble. Avant de commander, nous mesurons l’accès autant que la cuisine, à Meaux comme à Montmartre.",
  },
  [C + "cuisine-ouverte/"]: {
    titre: "Ouvrir sa cuisine en Île-de-France",
    texte: "Pavillons, meulières, résidences : presque tous ont été construits avec une cuisine fermée. Dans une maison, la décision vous appartient, après l’avis d’un ingénieur si le mur porte. En copropriété, à Boulogne comme à Paris, l’assemblée a son mot à dire.",
  },
  [L]: {
    titre: "Vos locaux, où qu’ils soient en Île-de-France",
    texte: "Un cabinet à Versailles, une boutique à Vincennes, un plateau à La Défense, un restaurant à Fontainebleau. L’autorisation de travaux se demande à la mairie de la commune, avec ses propres délais. Nous partons toujours de là pour fixer le calendrier.",
  },
  [L + "renovation-bureaux-paris/"]: {
    titre: "Aménagement de bureaux en Île-de-France",
    texte: "La Défense, Boulogne, Saint-Denis, Montreuil, Massy, Vélizy : les grands plateaux sont souvent hors de Paris. Faux planchers, faux plafonds et parkings y simplifient le travail, et l’on peut avancer le soir ou le week-end.",
  },
  [L + "renovation-boutique-local-commercial/"]: {
    titre: "Votre boutique en Île-de-France",
    texte: "Rue piétonne à Saint-Germain-en-Laye, pied d’immeuble à Courbevoie, galerie commerciale à Créteil. Chaque mairie a ses règles d’enseigne et chaque galerie son cahier des charges. Demandez-les avant de signer le bail.",
  },
  [L + "renovation-restaurant/"]: {
    titre: "Rénover un restaurant en Île-de-France",
    texte: "À Paris, la question est souvent le conduit d’extraction et les voisins du dessus. Dans les communes autour, un local isolé ou de plain-pied laisse plus de liberté pour la cuisine, la terrasse et les livraisons.",
  },
  [L + "renovation-hotel/"]: {
    titre: "Rénovation d’hôtel en Île-de-France",
    texte: "Hôtel de quartier à Paris, adresse d’affaires à Roissy ou à La Défense, hôtel familial près de Marne-la-Vallée, maison de charme à Fontainebleau. Les saisons creuses ne tombent pas au même moment : votre taux d’occupation décide des dates.",
  },
  [I]: {
    titre: "Rénovation d’immeuble en Île-de-France",
    texte: "Immeuble de rapport à Saint-Denis, résidence des années 1970 à Créteil, petite copropriété à Vincennes. Le vote suit partout la même loi. Les aides, l’urbanisme et les règles de chantier dépendent de la commune.",
  },
  [I + "renovation-cage-escalier/"]: {
    titre: "Cages d’escalier à Paris et en Île-de-France",
    texte: "Escalier en bois tournant à Paris, longues volées en béton dans les résidences du 92, du 93 et du 94. Dans le second cas, la lumière et la couleur font presque tout, et plusieurs cages se peignent à la suite avec la même équipe.",
  },
  [M]: {
    titre: "Nos artisans dans toute l’Île-de-France",
    texte: "Peintre à Versailles, électricien à Montreuil, plombier à Melun, maçon à Argenteuil : c’est la même entreprise, avec le même interlocuteur. Pour un petit chantier plus éloigné, nous groupons les interventions sur des journées pleines.",
  },
  [PEINTURE]: {
    titre: "Votre peintre en bâtiment en Île-de-France",
    texte: "À Paris, il y a presque toujours un enduit ancien à reprendre. Dans une résidence du 92 ou du 94, les murs en béton sont plus droits et le travail avance plus vite. Dans un pavillon du 77 ou du 78, on compte aussi l’escalier, les volets et la hauteur sous la charpente.",
  },
  [ELEC]: {
    titre: "Votre électricien en Île-de-France",
    texte: "La norme est la même à Paris, à Montreuil ou à Provins. Dans une maison, il faut y ajouter le garage, le jardin et parfois une vieille installation sans terre sur tout un étage. Nous travaillons dans le 92, le 93, le 94 et dans les quatre départements plus éloignés.",
  },
  [EAU]: {
    titre: "Plombier chauffagiste en Île-de-France",
    texte: "En immeuble, à Paris, à Montrouge ou à Créteil, tout dépend des colonnes communes. Dans un pavillon des Yvelines ou de l’Essonne, le réseau est à vous, du compteur aux radiateurs. C’est plus simple à refaire, et un nouveau chauffage peut y changer beaucoup la facture.",
  },
  [P]: {
    titre: "Le budget, à Paris et dans le reste de l’Île-de-France",
    texte: "Se garer, monter les sacs sans ascenseur, réserver un emplacement pour la benne : à Paris, l’accès pèse sur le devis. Dans une maison de Seine-et-Marne ou du Val-d’Oise, il pèse moins, mais les surfaces sont plus grandes. Nous partons toujours de votre budget.",
  },
  ...Object.fromEntries(fiches.map((f) => [f.chemin, { titre: f.region[0], texte: f.region[1] }])),
});
