import { A, B, C, EAU, ELEC, I, P, PEINTURE, PLACO, R } from "@/content/liens";
import { fiche } from "@/lib/fiche";

const DEVIS = "/devis-gratuit/", GAR = "/garanties/", AIDES = "/aides-financement/";

export const devisPeinture = fiche({
  chemin: DEVIS + "peinture/", sujet: "devis peinture", travail: "les peintures et les sols",
  meta: ["Devis peinture gratuit à Paris et Île-de-France | Mosa Renov", "Devis peinture gratuit à Paris et en Île-de-France : les lignes à retrouver, de la préparation des murs aux boiseries. Visite, devis détaillé, à votre budget."],
  court: "Devis peinture", h1: "Devis peinture gratuit : tout se joue avant la couleur",
  intro: "Deux devis peinture pour le même appartement peuvent aller du simple au double. La différence n’est presque jamais dans le pot, elle est dans la préparation des murs. Voyez les lignes que le vôtre doit contenir, puis demandez le nôtre : il est gratuit, à Paris et dans toute l’Île-de-France.",
  ancre: ["#lignes", "Ce que doit contenir mon devis"],
  photo: ["rouleau-mur-deux-tons", "Rouleau de peinture sur un mur, moitié ancien ton beige, moitié blanc neuf"],
  bref: "Un bon devis peinture sépare la préparation, la sous-couche et les couches de finition. Il donne les surfaces au m² pour les murs et les plafonds, compte les portes et les radiateurs à l’unité, nomme la peinture utilisée et dit qui protège et qui nettoie. Pour une pièce ou un appartement, nous passons voir les murs avant de chiffrer.",
  reperes: [["La visite", "Gratuite"], ["Ce qui pèse", "L’état des murs"], ["La TVA", "10 % après deux ans"], ["Notre façon", "Partir de votre budget"]],
  blocs: [
    { b: "outil", id: "lignes", titre: "Quelles lignes pour votre peinture ?", texte: "Dites-nous dans quel état sont les murs. La feuille se complète toute seule.", craie: true, note: "Les lignes habituelles d’un devis de peinture intérieure. Aucun montant n’est affiché." },
    { b: "tableau", id: "comparer", titre: "Comparer deux devis de peinture", texte: "Le total ne dit rien si les lignes ne sont pas les mêmes.", colonnes: ["La ligne", "Quand elle est floue", "Quand elle est claire"], liste: [
      ["Préparation", "« Préparation des supports »", "Rebouchage, ponçage, enduit sur deux passes, pièce par pièce", PEINTURE + "enduit-lissage-murs/"],
      ["Surfaces", "« Peinture salon et chambres »", "42 m² de murs et 18 m² de plafond, mesurés sur place"],
      ["Couches", "« Peinture blanche »", "Une sous-couche et deux couches, finition mate ou velours"],
      ["Produit", "« Peinture professionnelle »", "La marque, la gamme et la classe d’émission dans l’air"],
      ["Boiseries", "Rien, et la surprise arrive ensuite", "Six portes, deux faces, et vingt mètres de plinthes", PEINTURE + "peinture-boiseries-moulures/"],
    ] },
    { b: "etapes", titre: "De votre message au devis", texte: "Une peinture se chiffre vite quand on a vu les murs.", liste: [
      ["Vous nous écrivez", "Deux minutes", "Le nombre de pièces, l’étage, et si le logement est vide ou habité."],
      ["Nous passons", "Une demi-heure", "On regarde les murs en lumière rasante, on mesure et on note les fissures."],
      ["Le devis arrive", "Quelques jours", "Avec une variante quand deux niveaux de finition sont possibles."],
      ["On ajuste", "Avant de signer", "Une chambre en moins, une finition plus simple : le devis suit votre budget."],
    ] },
    { b: "points", id: "preparer", titre: "Ce qui aide à chiffrer juste", texte: "Trois informations suffisent pour une première réponse sérieuse.", liste: [
      ["Des photos", "En plein jour", "Une par mur, prise de biais. Les défauts se voient mieux que de face."],
      ["La hauteur", "Sous plafond", "Au-delà de trois mètres, il faut un échafaudage roulant, et cela se compte.", A + "renovation-appartement-haussmannien/", "Les appartements haussmanniens"],
      ["L’occupation", "Vide ou meublé", "Un logement habité se peint pièce après pièce, avec les meubles au milieu."],
      ["L’âge de l’immeuble", "Avant 1949", "D’anciennes peintures peuvent contenir du plomb. On vérifie avant de poncer.", A + "renovation-appartement-ancien/", "Rénover dans l’ancien"],
    ], sources: [{ nom: "Service-public.fr, constat de risque d’exposition au plomb", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1142?lang=fr" }] },
  ],
  budget: ["Un devis peinture à votre budget", "Donnez-nous la somme que vous voulez y mettre. Nous cherchons où la dépenser pour que cela se voie.", [
    ["Garder un mur sain", "Un mur lisse et propre n’a pas besoin d’enduit. Nous vous le disons."],
    ["Choisir ses pièces", "L’entrée et le séjour d’abord, les chambres plus tard."],
    ["Une seule couleur", "Moins de découpes, moins de pots entamés."],
    ["Vider les pièces", "Une pièce vide se peint plus vite. Si vous pouvez pousser les meubles, le devis baisse."],
    ["Peindre avec le reste", "Après un parquet ou une électricité, la préparation est déjà faite en partie.", R],
  ]],
  faq: ["Devis peinture : vos questions", [
    ["Le devis peinture est-il gratuit ?", "Oui. La visite et le devis sont gratuits et ne vous engagent pas, à Paris comme en Île-de-France."],
    ["Peut-on avoir un devis peinture en ligne, sans visite ?", "Avec de bonnes photos et les dimensions, nous pouvons vous dire si le projet tient dans votre budget. Le devis ferme vient après la visite : une fissure ou un enduit qui sonne creux ne se voit pas sur une photo."],
    ["Pourquoi les prix varient-ils autant d’un peintre à l’autre ?", "À cause de la préparation. Reboucher, poncer et enduire prend souvent plus de temps que peindre. Un devis très bas a en général raccourci cette étape."],
    ["Comment sont comptés les m² ?", "On mesure les murs et les plafonds, pas le sol. Une chambre de 12 m² au sol a plus de 30 m² de murs. L’usage est de déduire les grandes ouvertures.", PEINTURE + "peinture-interieure/", "La peinture intérieure"],
    ["Quelle TVA sur des travaux de peinture ?", "10 % dans un logement terminé depuis plus de deux ans, 20 % dans un logement neuf ou un local professionnel. La peinture qui accompagne directement une isolation peut suivre le taux de 5,5 %.", AIDES, "La TVA et les aides"],
    ["Qui fournit la peinture ?", "L’un ou l’autre. Si nous la fournissons, elle est sur le devis et nous en répondons. Si vous l’avez déjà, dites-le : nous vérifions qu’elle convient au support."],
  ]],
  suite: ["Pour aller plus loin", "Les travaux de peinture et ce qui les accompagne.", [PEINTURE, PEINTURE + "peinture-interieure/", PEINTURE + "peinture-plafond/", PEINTURE + "enduit-lissage-murs/", PEINTURE + "peinture-boiseries-moulures/", DEVIS, DEVIS + "salle-de-bain/", "/conseils/choisir-entreprise-renovation/", P, GAR]],
  region: ["Un peintre qui se déplace dans toute l’Île-de-France", "Un studio à Belleville, un cinq pièces à Neuilly, un pavillon à Massy : la visite est gratuite partout. En grande couronne, nous groupons les rendez-vous d’une même commune sur une journée."],
});

export const devisBain = fiche({
  chemin: DEVIS + "salle-de-bain/", sujet: "devis salle de bain", travail: "la salle de bain",
  meta: ["Devis salle de bain gratuit à Paris et IDF | Mosa Renov", "Devis salle de bain gratuit à Paris et en Île-de-France : plomberie, étanchéité, carrelage, équipements. Les lignes à vérifier, et un devis à votre budget."],
  court: "Devis salle de bain", h1: "Devis salle de bain gratuit, du tuyau au miroir",
  intro: "Un devis salle de bain réunit cinq métiers dans quatre mètres carrés. C’est là que les oublis coûtent le plus : une évacuation, une étanchéité, une ventilation. Cochez votre projet, lisez les lignes qui doivent y être, puis demandez un devis gratuit à Paris ou en Île-de-France.",
  ancre: ["#lignes", "Ce que doit contenir mon devis"],
  photo: ["salle-de-bain-pierre-claire", "Salle de bain claire avec douche vitrée, meuble vasque blanc et WC suspendu"],
  bref: "Un devis salle de bain complet détaille la dépose, la plomberie, l’étanchéité, le carrelage, l’électricité, la ventilation et chaque équipement avec sa référence. Les travaux durent une à deux semaines si l’eau et l’électricité ne bougent pas, trois à quatre si l’on refait les réseaux et le sol. Nous venons mesurer avant de chiffrer.",
  reperes: [["La visite", "Gratuite"], ["Ce qui pèse", "Déplacer l’eau"], ["Le chantier", "Une à quatre semaines"], ["Notre façon", "Partir de votre budget"]],
  blocs: [
    { b: "outil", id: "lignes", titre: "Quelles lignes pour votre salle de bain ?", texte: "Chaque choix ajoute un travail. Voyez lequel, et pourquoi.", craie: true, note: "Les lignes habituelles d’un devis de salle de bain. Aucun montant n’est affiché." },
    { b: "tableau", id: "oublis", titre: "Les oublis qui coûtent cher", texte: "Ce qui manque sur un devis de salle de bain finit en supplément, au pire moment.", colonnes: ["Ce qui manque", "Ce qui arrive", "Ce qu’il faut lire"], liste: [
      ["L’étanchéité", "Une fuite chez le voisin du dessous", "Un produit nommé, sous le carrelage de la douche et au sol", B + "douche-italienne/"],
      ["Les gravats", "Des sacs dans l’entrée, sans savoir qui les enlève", "La descente, le transport et la déchetterie"],
      ["La robinetterie", "Un modèle de base posé par défaut", "La marque et la référence de chaque équipement"],
      ["Les finitions", "Des murs non repeints autour du carrelage", "Peinture, joints, seuil de porte et silicone", PEINTURE],
      ["La coupure d’eau", "Une vanne d’immeuble que personne ne peut fermer", "La demande au gardien ou au syndic, et sa date", I],
    ] },
    { b: "etapes", titre: "De la visite au devis", texte: "Nous mesurons tout, y compris ce qui ne se voit pas.", liste: [
      ["Votre message", "Deux minutes", "La surface, l’étage, et ce que vous voulez garder."],
      ["La visite", "Une heure", "On repère la colonne, la pente possible, le tableau électrique et la ventilation."],
      ["Le choix des équipements", "À votre rythme", "Nous partons de vos modèles, ou nous en proposons dans votre budget."],
      ["Le devis", "Une à deux semaines", "Avec une variante quand un choix change beaucoup le total."],
    ] },
    { b: "points", id: "preparer", titre: "Avant de demander un devis", texte: "Quelques réponses à préparer. Si vous n’en avez aucune, nous les cherchons avec vous.", liste: [
      ["Ce qui reste", "Baignoire, WC, murs", "Tout ce que l’on ne déplace pas fait gagner du temps."],
      ["Douche ou baignoire", "Ou les deux", "Une baignoire remplacée par une douche au même endroit reste un petit chantier.", B + "remplacement-baignoire-par-douche/", "Remplacer la baignoire"],
      ["Qui l’utilise", "Enfants, parents âgés", "Un siège, une barre ou un sol sans marche se prévoient avant le carrelage."],
      ["L’immeuble", "Appartement ou maison", "Toucher à une colonne commune demande l’accord de la copropriété.", "/conseils/autorisation-travaux-copropriete/", "Ce qu’il faut faire voter"],
    ] },
  ],
  budget: ["Un devis salle de bain à votre budget", "Dites-nous combien vous voulez y mettre. Nous vous montrons ce que cela permet.", [
    ["Ne pas déplacer le WC", "C’est la plus grosse économie, et elle ne se voit pas."],
    ["Carreler moins haut", "Jusqu’au plafond dans la douche, à mi-hauteur ailleurs."],
    ["Un format courant", "Les carreaux de taille moyenne se posent plus vite que les très grands."],
    ["Garder le meuble", "Un nouveau plan et un robinet suffisent parfois."],
    ["Voir ce qui fait le prix", "Poste par poste, sans tarif au m².", P + "renovation-salle-de-bain/"],
  ]],
  faq: ["Devis salle de bain : vos questions", [
    ["Le devis salle de bain est-il gratuit ?", "Oui, la visite et le devis sont gratuits, à Paris et dans toute l’Île-de-France. Vous restez libre de ne pas donner suite."],
    ["Peut-on faire un devis salle de bain en ligne ?", "On peut commencer en ligne : la surface, des photos, vos envies et votre budget. Nous vous disons si cela tient. Le devis ferme demande une visite, parce que la pente et la colonne ne se devinent pas."],
    ["Puis-je acheter moi-même le carrelage et la robinetterie ?", "Oui. Le devis sépare alors la pose et la fourniture. Nous vérifions les références avant la commande. En cas de défaut, la garantie du produit reste entre vous et le magasin."],
    ["Faut-il l’accord de la copropriété ?", "Pas pour refaire la pièce à l’identique. Oui si l’on touche à une colonne, à la façade ou à un mur porteur. Dans tous les cas, prévenez le gardien pour la coupure d’eau.", I, "Rénover en copropriété"],
    ["Quelle TVA pour une salle de bain ?", "10 % dans un logement de plus de deux ans quand l’entreprise fournit et pose. Le mobilier simplement posé et les achats faits par vous-même restent à 20 %.", AIDES, "La TVA et les aides"],
    ["Combien de temps le devis reste-t-il valable ?", "La durée est écrite dessus, souvent un à trois mois. Passé ce délai, le prix des matériaux peut avoir bougé et nous le mettons à jour."],
  ]],
  suite: ["Pour aller plus loin", "Les travaux de salle de bain, un par un.", [B, B + "douche-italienne/", B + "remplacement-baignoire-par-douche/", B + "salle-de-bain-cle-en-main/", B + "renovation-salle-d-eau-wc/", EAU, ELEC, PLACO, DEVIS, DEVIS + "peinture/", C, P + "renovation-salle-de-bain/", GAR]],
  region: ["Votre salle de bain, de Paris à la grande couronne", "Dans un immeuble parisien, tout part de la colonne commune et de ses horaires de coupure. Dans une maison de Créteil, de Poissy ou de Melun, on est chez soi : l’eau se coupe à la cave et l’évacuation se déplace plus facilement."],
});
