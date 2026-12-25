import { A, B, BOIS, C, D77, D78, D91, D92, D93, D94, D95, L, MACON, P, R, Z } from "@/content/liens";
import { fiche } from "@/lib/fiche";

const ZI = "/zones-intervention/", CP = R + "immeuble-copropriete/", MAISON = R + "renovation-maison/", E = "/metiers/renovation-energetique/";
const BB = D92 + "boulogne-billancourt/", NE = D92 + "neuilly-sur-seine/", LE = D92 + "levallois-perret/", IS = D92 + "issy-les-moulineaux/", CB = D92 + "courbevoie/", VI = D94 + "vincennes/", SM = D94 + "saint-mande/", SMF = D94 + "saint-maur-des-fosses/", VE = D78 + "versailles/", SG = D78 + "saint-germain-en-laye/";

export const zonesParis = fiche({
  chemin: Z, sujet: "rénovation à Paris", travail: "la rénovation complète",
  meta: ["Rénovation Paris : les 20 arrondissements | Mosa Renov", "Rénovation à Paris, arrondissement par arrondissement : immeubles, copropriété, Bâtiments de France, logistique. Devis gratuit, à votre budget."],
  court: "Paris", h1: "Rénovation à Paris, arrondissement par arrondissement",
  intro: "Une rénovation à Paris ne se prépare pas de la même façon dans le Marais, à Montmartre ou dans une tour du 13e. Choisissez votre arrondissement : nous vous disons ce qu’on y rencontre, ce qui se demande et comment se passe un chantier. Et nous rénovons aussi partout en Île-de-France.",
  photo: ["paris-vue-aerienne-avenues", "Paris vu du ciel, avenues et immeubles en pierre"],
  bref: "Mosa Renov rénove des appartements, des maisons et des locaux professionnels dans les vingt arrondissements de Paris. Ce qui change d’un quartier à l’autre : l’âge des immeubles, les secteurs protégés, les règles de la copropriété et la logistique. La visite et le devis sont gratuits, et le devis se construit autour de votre budget.",
  reperes: [["Les arrondissements", "Les vingt"], ["Les immeubles", "Du XVIIe siècle à aujourd’hui"], ["Les règles", "Copropriété, ABF, voirie"], ["Notre façon", "Partir de votre budget"]],
  ancre: ["#carte", "Choisir mon arrondissement"],
  blocs: [
    { b: "outil", id: "carte", titre: "Choisissez votre arrondissement", texte: "Survolez la carte, puis ouvrez la page de votre arrondissement.", craie: true },
    { b: "tableau", id: "quartiers", titre: "Les immeubles de Paris, quartier par quartier", texte: "Un résumé de ce qu’on rencontre le plus souvent.", colonnes: ["Les arrondissements", "Les immeubles", "Ce qu’on surveille"], liste: [
      ["Centre, du 1er au 4e", "XVIIe et XVIIIe siècles, Marais", "Bâtiments de France, logistique", Z + "paris-3/"],
      ["Rive gauche, 5e, 6e et 7e", "Anciens et haussmanniens", "Secteurs protégés, finitions", Z + "paris-6/"],
      ["Ouest, 8e, 16e et 17e", "Haussmanniens de grand standing", "Copropriétés exigeantes", Z + "paris-16/"],
      ["Faubourgs, 9e, 10e et 11e", "Immeubles de rapport, ateliers", "Réseaux anciens, cours", Z + "paris-11/"],
      ["Sud, 12e au 15e", "Années 1930 à 1970, tours", "Amiante, colonnes communes", Z + "paris-15/"],
      ["Nord et est, 18e au 20e", "Faubourgs, ateliers, villas", "Pentes, accès, humidité", Z + "paris-18/"],
    ] },
    { b: "points", id: "paris", titre: "Ce qui change quand on rénove à Paris", texte: "Cinq choses qu’on prépare toujours avant le chantier.", liste: [
      ["Le mur porteur se vote", "Article 25", "Même au milieu de votre salon, il appartient à la copropriété : étude de structure et vote en assemblée.", MACON + "ouverture-mur-porteur/", "Ouvrir un mur porteur"],
      ["L’amiante se cherche avant", "Permis d’avant juillet 1997", "Un repérage est obligatoire avant travaux. Avant 1949, on vérifie aussi le plomb des peintures."],
      ["La fenêtre se voit de la rue", "Déclaration préalable", "Avec l’accord de la copropriété, et l’avis des Bâtiments de France près d’un monument.", BOIS + "fenetres/", "Les fenêtres"],
      ["Le dimanche, silence", "Travaux bruyants interdits", "Le dimanche et les jours fériés, et souvent plus selon le règlement de copropriété.", CP, "Travaux en copropriété"],
      ["Tout passe par l’escalier", "Logistique", "Stationnement, ascenseur, étages : tout se prépare dès la visite.", P + "renovation-appartement-paris/", "Le prix à Paris"],
    ] },
    { b: "etapes", titre: "Un chantier à Paris, du premier appel aux clés", texte: "Le même déroulé dans les vingt arrondissements.", liste: [
      ["La visite", "Gratuite", "Nous regardons l’immeuble autant que l’appartement, et nous écoutons votre budget."],
      ["Le devis et les démarches", "Une à trois semaines", "Devis poste par poste, syndic prévenu, mairie ou assemblée si besoin.", CP, "Travaux en copropriété"],
      ["La logistique", "Avant de commencer", "Emplacement réservé, autorisation de voirie, protections des parties communes."],
      ["Le chantier", "Selon le projet", "Un interlocuteur unique et un point chaque semaine avec photos."],
      ["La réception", "Le dernier jour", "On fait le tour ensemble, les réserves sont écrites, puis levées."],
    ] },
  ],
  budget: ["Rénover à Paris dans votre budget", "Nous partons de la somme que vous voulez mettre.", [["Garder la place des pièces d’eau", "Les colonnes de l’immeuble décident.", B], ["Restaurer l’ancien", "Parquets et moulures valent plus restaurés.", "/metiers/sols/parquet/poncage-parquet/"], ["Préparer la copropriété tôt", "Un vote raté coûte des mois.", CP], ["Nous donner votre budget", "Le devis se construit autour.", P + "renovation-appartement-paris/"]]],
  faq: ["Rénover à Paris : vos questions", [
    ["Intervenez-vous dans tous les arrondissements ?", "Oui, dans les vingt, et partout en Île-de-France."],
    ["Faut-il une autorisation pour rénover un appartement à Paris ?", "Pas pour l’intérieur en général. Il faut prévenir le syndic, et demander des autorisations pour un mur porteur, les fenêtres, la façade ou une benne sur la rue.", CP, "Travaux en copropriété"],
    ["Combien coûte une rénovation à Paris ?", "Nous ne donnons pas de prix au m² sans visite. Donnez-nous votre budget, nous vous dirons ce qu’il permet.", P + "renovation-appartement-paris/", "Le prix d’une rénovation"],
    ["Combien de temps dure une rénovation complète ?", "Trois à cinq mois pour un appartement familial, plus si l’on déplace des pièces ou ouvre un mur porteur."],
    ["Rénovez-vous aussi les locaux professionnels ?", "Oui : bureaux, boutiques, restaurants, hôtels.", L, "Locaux professionnels"],
    ["Le devis est-il gratuit ?", "Oui, la visite et le devis sont gratuits et sans engagement."],
  ]],
  suite: ["Les travaux les plus demandés à Paris", "Et les départements autour.", [A, A + "renovation-appartement-haussmannien/", A + "renovation-studio-paris/", B, C, CP, L, P + "renovation-appartement-paris/", ZI, D92, D94, D93]],
  region: ["Paris, et toute l’Île-de-France", "Nos équipes rénovent dans les vingt arrondissements, et juste derrière le périphérique, à Boulogne, Levallois, Vincennes ou Montreuil, comme en grande couronne."],
});

export const zonesIdf = fiche({
  chemin: ZI, sujet: "rénovation en Île-de-France", travail: "la rénovation complète",
  meta: ["Entreprise rénovation Île-de-France : nos zones | Mosa Renov", "Entreprise de rénovation en Île-de-France : Paris, Hauts-de-Seine, Seine-Saint-Denis, Val-de-Marne, Yvelines, Essonne, Val-d’Oise, Seine-et-Marne."],
  court: "Zones d’intervention", h1: "Entreprise de rénovation dans toute l’Île-de-France",
  intro: "Une entreprise de rénovation en Île-de-France doit connaître un appartement du Marais comme une meulière du Val-de-Marne. Mosa Renov rénove à Paris et dans les sept départements autour. Choisissez votre département ou votre ville.",
  photo: ["toits-paris-horizon", "Les toits de Paris jusqu’à l’horizon, la tour Eiffel au loin"],
  bref: "Mosa Renov intervient dans toute l’Île-de-France : Paris, les Hauts-de-Seine, la Seine-Saint-Denis et le Val-de-Marne en petite couronne, les Yvelines, l’Essonne, le Val-d’Oise et la Seine-et-Marne en grande couronne. Appartements, maisons, locaux professionnels : la visite et le devis sont gratuits, et le devis part de votre budget.",
  reperes: [["Les départements", "Les huit d’Île-de-France"], ["Les projets", "Appartements, maisons, locaux"], ["La visite", "Gratuite"], ["Notre façon", "Partir de votre budget"]],
  ancre: ["#carte", "Choisir mon département"],
  blocs: [
    { b: "outil", id: "carte", titre: "Choisissez votre département", texte: "Chaque département a sa page, et ses villes principales aussi.", craie: true },
    { b: "points", id: "departements", titre: "Ce qu’on rénove dans chaque département", texte: "Le bâti change beaucoup d’un département à l’autre.", liste: [
      ["Paris", "Appartements et locaux", "Immeubles de toutes les époques, copropriétés, secteurs protégés.", Z, "Rénover à Paris"],
      ["Hauts-de-Seine (92)", "Immeubles et meulières", "Boulogne, Neuilly, Levallois, Issy, Courbevoie.", D92, "Le 92"],
      ["Seine-Saint-Denis (93)", "Pavillons et lofts", "Montreuil, Pantin, Saint-Denis, Bagnolet.", D93, "Le 93"],
      ["Val-de-Marne (94)", "Immeubles et bords de Marne", "Vincennes, Saint-Mandé, Saint-Maur, Nogent.", D94, "Le 94"],
      ["Yvelines (78)", "Maisons de caractère", "Versailles, Saint-Germain-en-Laye, Le Vésinet.", D78, "Le 78"],
      ["Essonne (91)", "Pavillons et maisons de bourg", "Évry, Massy, Palaiseau, Corbeil-Essonnes.", D91, "Le 91"],
      ["Val-d’Oise (95)", "Villas, pavillons, pierre", "Cergy, Enghien-les-Bains, Montmorency.", D95, "Le 95"],
      ["Seine-et-Marne (77)", "Maisons et longères", "Fontainebleau, Meaux, Melun, Marne-la-Vallée.", D77, "Le 77"],
    ] },
    { b: "tableau", id: "villes", titre: "Les villes où nous rénovons le plus", texte: "Et toutes les autres communes d’Île-de-France.", colonnes: ["La ville", "Le bâti", "Nos projets"], liste: [
      ["Boulogne-Billancourt", "Années 1930, haussmanniens, neuf", "Appartements familiaux", BB],
      ["Neuilly-sur-Seine", "Pierre, hôtels particuliers", "Haut de gamme", NE],
      ["Levallois-Perret", "Brique, pierre, récent", "Optimiser les surfaces", LE],
      ["Issy-les-Moulineaux", "Centre ancien, bords de Seine", "Appartements et maisons", IS],
      ["Courbevoie", "Résidences, maisons, tours", "Appartements et bureaux", CB],
      ["Vincennes", "Pierre et brique 1900", "Appartements anciens", VI],
      ["Saint-Mandé", "Immeubles bourgeois", "Appartements familiaux", SM],
      ["Saint-Maur-des-Fossés", "Meulières et villas", "Maisons, extensions", SMF],
      ["Versailles", "Centre protégé, maisons", "Ancien et caractère", VE],
      ["Saint-Germain-en-Laye", "Centre ancien, villas", "Appartements et maisons", SG],
    ] },
    { b: "etapes", titre: "Comment nous travaillons, partout en Île-de-France", texte: "La même méthode à Paris et en grande couronne.", liste: [
      ["La visite", "Gratuite", "Nous venons chez vous, nous regardons le bâti et nous écoutons votre budget."],
      ["Le devis", "Sous une à trois semaines", "Poste par poste, avec des variantes quand il y a un choix à faire."],
      ["Les démarches", "Avant le chantier", "Copropriété, mairie, Bâtiments de France ou voirie selon les travaux.", "/extension-maison/permis-de-construire/", "Permis et déclarations"],
      ["Le chantier", "Selon le projet", "Un interlocuteur unique, un point chaque semaine avec photos."],
      ["La réception", "Le dernier jour", "On fait le tour ensemble, les réserves sont écrites, puis levées."],
    ] },
  ],
  budget: ["Rénover en Île-de-France dans votre budget", "Nous partons de la somme que vous voulez mettre.", [["Isoler avec les aides", "Surtout pour les maisons.", E], ["Gagner de la surface sans extension", "Combles, sous-sol, redistribution.", "/extension-maison/amenagement-combles/"], ["Restaurer plutôt que remplacer", "Parquets, menuiseries, décors."], ["Nous donner votre budget", "Le devis se construit autour.", P]]],
  faq: ["Nos zones d’intervention : vos questions", [
    ["Intervenez-vous partout en Île-de-France ?", "Oui, dans les huit départements. Pour les communes les plus éloignées de Paris, nous regroupons les interventions."],
    ["Votre ville n’est pas dans la liste, intervenez-vous quand même ?", "Oui. Les villes listées sont celles où nous rénovons le plus souvent, pas les seules."],
    ["Rénovez-vous des maisons en grande couronne ?", "Oui : rénovation complète, isolation, extensions, combles, toitures.", MAISON, "Rénover une maison"],
    ["Faites-vous des extensions ?", "Oui : extension bois ou maçonnée, surélévation, véranda, garage transformé.", "/extension-maison/", "Les extensions"],
    ["Combien coûte une rénovation en Île-de-France ?", "Nous ne donnons pas de prix au m² sans visite. Donnez-nous votre budget, nous vous dirons ce qu’il permet.", P, "Les repères de prix"],
    ["Le devis est-il gratuit ?", "Oui, la visite et le devis sont gratuits et sans engagement."],
  ]],
  suite: ["Les travaux que nous faisons partout", "Intérieur, extérieur, extensions.", [Z, R, MAISON, "/renovation-exterieure/", "/extension-maison/", E, "/metiers/", P, D92, D94]],
  region: ["Toute l’Île-de-France, une seule méthode", "Paris et les sept départements autour : la même équipe, le même suivi, le même engagement de partir de votre budget."],
});
