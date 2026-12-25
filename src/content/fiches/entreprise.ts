import { A, B, BOIS, C, EAU, I, MACON, P, PEINTURE, PLACO, R, X } from "@/content/liens";
import { fiche } from "@/lib/fiche";

const E = "/metiers/renovation-energetique/", V = "/extension-maison/", ZI = "/zones-intervention/", AIDES = "/aides-financement/", GAR = "/garanties/", DEVIS = "/devis-gratuit/", FAQ = "/faq/";
const PAC = EAU + "pompe-a-chaleur/", ITE = X + "ravalement-facade/isolation-exterieure-ite/", DOUCHE = B + "douche-italienne/", BAIGNOIRE = B + "remplacement-baignoire-par-douche/", TERRASSE = X + "toiture/etancheite-terrasse/";

export const aides = fiche({
  chemin: AIDES, sujet: "vos aides", travail: "la rénovation complète",
  meta: ["Aides rénovation 2026 : MaPrimeRénov’, TVA, éco-PTZ | Mosa Renov", "Aides à la rénovation en 2026 à Paris et en Île-de-France : MaPrimeRénov’, TVA réduite, éco-PTZ, prime énergie, MaPrimeAdapt’. Voyez ce qui vous concerne."],
  court: "Aides et financement", h1: "Aides à la rénovation en 2026 : ce qui s’applique à vous",
  intro: "Les aides à la rénovation ont beaucoup bougé en 2026. MaPrimeRénov’ s’est resserrée, la TVA réduite reste, l’éco-prêt à taux zéro aussi. Dites-nous qui vous êtes et ce que vous voulez faire : nous vous montrons les aides à étudier, à Paris comme dans toute l’Île-de-France.",
  ancre: ["#aides", "Quelles aides pour mon projet ?"],
  photo: ["maison-ancienne-murs-pierre", "Pièce d’une maison ancienne aux murs de pierre mis à nu, avant isolation"],
  bref: "Six aides comptent pour des travaux dans un logement : la TVA à taux réduit, MaPrimeRénov’ d’ampleur, MaPrimeRénov’ par geste, l’éco-prêt à taux zéro, la prime énergie des certificats d’économies d’énergie et MaPrimeAdapt’, qui aide à adapter un logement à l’âge. Les cinq premières visent surtout l’énergie. Nous ne vendons pas d’aides : nous chiffrons les travaux, nous vous disons lesquelles regarder, et le conseiller France Rénov’ fixe vos droits.",
  reperes: [["La TVA", "5,5 % ou 10 %"], ["Le rendez-vous", "France Rénov’, gratuit"], ["Les primes", "Avant de signer"], ["Notre façon", "Partir de votre budget"]],
  blocs: [
    { b: "outil", id: "aides", titre: "Quelles aides pour votre projet ?", texte: "Votre situation, votre logement, vos travaux : la liste se met à jour. Un point vert est possible, un point ocre est à vérifier.", craie: true, note: "Règles générales de 2026, volontairement prudentes. Elles changent souvent : seul France Rénov’ fixe vos droits.", sources: [{ nom: "Service-Public, MaPrimeRénov’", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F35083" }, { nom: "Service-Public, éco-prêt à taux zéro", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F19905" }] },
    { b: "tableau", id: "detail", titre: "Les aides, une par une", texte: "Pour qui, pour quels travaux, et le piège à éviter pour chacune.", colonnes: ["L’aide", "Pour qui, pour quoi", "À savoir"], liste: [
      ["TVA à taux réduit", "Tout logement de plus de deux ans : 5,5 % pour l’énergie, 10 % pour le reste", "Une mention sur le devis remplace l’attestation depuis mars 2025. Une extension reste à 20 %", E],
      ["MaPrimeRénov’ d’ampleur", "Propriétaires, logement de plus de 15 ans classé E, F ou G", "Deux classes gagnées, deux postes d’isolation au moins, un Accompagnateur Rénov’ obligatoire"],
      ["MaPrimeRénov’ par geste", "Propriétaires aux revenus modestes à intermédiaires", "En 2026, surtout la pompe à chaleur et le raccordement à un réseau de chaleur", PAC],
      ["Éco-prêt à taux zéro", "Propriétaires, sans condition de revenus", "Un prêt sans intérêts pour les travaux d’énergie, proposé par les banques jusqu’à fin 2027"],
      ["Prime énergie (CEE)", "Tous les occupants, selon les travaux", "Versée par un fournisseur d’énergie, elle se demande avant de signer le devis"],
      ["MaPrimeAdapt’", "70 ans ou plus, ou perte d’autonomie, revenus modestes", "Douche de plain-pied, WC rehaussés, barres d’appui, avec un accompagnateur agréé", BAIGNOIRE],
    ] },
    { b: "points", id: "ordre", titre: "Dans quel ordre faire les choses", texte: "L’ordre compte : une aide demandée trop tard est perdue.", liste: [
      ["Le rendez-vous France Rénov’", "Avant tout", "Gratuit, il fait le point sur vos droits et, pour une rénovation d’ampleur, vous oriente vers un Accompagnateur Rénov’."],
      ["La prime énergie", "Avant le devis signé", "Une prime demandée après la signature est refusée. Elle se compare d’un fournisseur à l’autre."],
      ["Le devis", "Poste par poste", "Avec le bon taux de TVA, et l’entreprise RGE indiquée pour chaque travail d’énergie.", DEVIS, "Notre devis"],
      ["Le dossier MaPrimeRénov’", "Avant les travaux", "Déposé en ligne. Les travaux ne doivent pas commencer avant le dépôt du dossier."],
      ["L’éco-prêt", "En parallèle", "Votre banque l’instruit sur la base des devis. Il peut financer le reste à payer."],
    ] },
    { b: "etapes", titre: "Comment nous vous accompagnons", texte: "Nous ne déposons pas les dossiers à votre place, mais nous les rendons simples.", liste: [
      ["La visite", "Gratuite", "Nous regardons le logement, vos factures d’énergie si vous les avez, et nous écoutons votre budget."],
      ["Le devis", "Une à trois semaines", "Poste par poste, les travaux d’énergie séparés du reste, pour que chaque dossier d’aide soit clair."],
      ["Les dossiers", "Avant le chantier", "Vous les déposez avec France Rénov’ ou votre accompagnateur. Nous fournissons devis, attestations et fiches techniques."],
      ["Le chantier", "Selon le projet", "Un interlocuteur unique et un point chaque semaine, photos à l’appui."],
      ["Les factures", "À la fin", "Détaillées comme le devis, pour toucher les aides sans aller-retour."],
    ] },
  ],
  budget: ["Financer les travaux dans votre budget", "Les aides réduisent la facture, elles ne la remplacent pas. Nous partons de ce que vous voulez mettre.", [["Isoler avant de changer le chauffage", "La pompe à chaleur sera plus petite.", PAC], ["Grouper les travaux d’énergie", "C’est ce que la rénovation d’ampleur récompense.", E], ["Séparer l’énergie du reste", "Le taux de TVA n’est pas le même."], ["Nous donner votre budget", "Le devis se construit autour.", P]]],
  faq: ["Aides à la rénovation : vos questions", [
    ["Faut-il une entreprise RGE ?", "Oui pour MaPrimeRénov’, l’éco-prêt et la prime énergie : chaque travail d’énergie doit être réalisé par une entreprise RGE dans le domaine concerné, et le devis doit l’indiquer. La TVA à 5,5 % ne l’exige pas."],
    ["Peut-on cumuler les aides ?", "En grande partie : MaPrimeRénov’, la prime énergie, l’éco-prêt et la TVA réduite se cumulent, dans la limite d’un plafond qui dépend de vos revenus. Le conseiller France Rénov’ fait le calcul."],
    ["Les aides marchent-elles dans un appartement en copropriété ?", "Oui, pour les travaux dans votre logement. Pour les parties communes, une façade ou une chaufferie, c’est la copropriété qui demande MaPrimeRénov’ Copropriété.", I, "Travaux en copropriété"],
    ["Un propriétaire bailleur peut-il toucher MaPrimeRénov’ ?", "Oui, pour un logement loué en résidence principale, avec un engagement de location. L’Anah précise les conditions au moment du dossier."],
    ["Y a-t-il des aides pour une cuisine ou une salle de bain ?", "Pas pour l’esthétique. La TVA à 10 % s’applique, et MaPrimeAdapt’ aide à adapter une salle de bain si une personne âgée ou en perte d’autonomie y vit.", BAIGNOIRE, "Remplacer la baignoire par une douche"],
    ["Le devis est-il gratuit ?", "Oui, la visite et le devis sont gratuits et sans engagement.", DEVIS, "Demander un devis"],
  ]],
  suite: ["Les travaux que les aides concernent", "Et les pages pour les préparer.", [E, ITE, PAC, BOIS + "fenetres/", V + "amenagement-combles/", PLACO + "doublage-isolation-interieure/", P + "renovation-maison/", GAR, DEVIS, ZI, "/conseils/dpe-location-travaux/"]],
  region: ["Les aides, à Paris et dans toute l’Île-de-France", "Les aides nationales sont les mêmes partout. Certaines villes et certains départements en ajoutent : le conseiller France Rénov’ de votre secteur les connaît. Nous travaillons à Paris et dans tous les départements d’Île-de-France."],
});

export const garanties = fiche({
  chemin: GAR, sujet: "les garanties", travail: "la rénovation complète",
  meta: ["Garantie décennale, biennale, parfait achèvement | Mosa Renov", "Garantie décennale, de bon fonctionnement et de parfait achèvement : ce que couvrent les garanties des travaux, combien de temps, et comment les faire jouer."],
  court: "Nos garanties", h1: "Les garanties de vos travaux : décennale, biennale, parfait achèvement",
  intro: "Après la réception des travaux, trois garanties légales vous protègent pendant un, deux et dix ans. Chacune couvre un type de problème. Choisissez le vôtre et le moment où il apparaît : nous vous disons laquelle joue, et comment la faire valoir.",
  ancre: ["#garantie", "Quelle garantie pour mon problème ?"],
  photo: ["salon-cheminee-parquet-chevrons", "Pièce rénovée avec une cheminée en marbre noir et un parquet en chevrons"],
  bref: "Toute entreprise du bâtiment doit ces trois garanties, prévues par le Code civil. Elles partent du même jour, la réception, quand vous acceptez les travaux, avec ou sans réserves. L’entreprise doit aussi être assurée en décennale et mentionner cette assurance sur ses devis et ses factures. Demandez l’attestation avant de signer, à nous comme aux autres.",
  reperes: [["Parfait achèvement", "1 an"], ["Bon fonctionnement", "2 ans"], ["Décennale", "10 ans"], ["Point de départ", "La réception"]],
  blocs: [
    { b: "outil", id: "garantie", titre: "Quelle garantie pour votre problème ?", texte: "Choisissez le désordre, puis le moment où il est apparu après la réception.", craie: true, note: "Règles générales du Code civil. Un cas précis peut demander l’avis d’un juriste ou de votre assureur." },
    { b: "tableau", id: "trois", titre: "Les trois garanties, côte à côte", texte: "Ce que chacune couvre, et à qui écrire.", colonnes: ["La garantie", "Ce qu’elle couvre", "Comment la faire jouer"], liste: [
      ["Parfait achèvement, 1 an", "Tout désordre noté à la réception ou signalé dans l’année, quelle que soit sa gravité", "Lettre recommandée à l’entreprise, qui fixe avec vous un délai de reprise"],
      ["Bon fonctionnement, 2 ans", "Les équipements que l’on démonte sans abîmer le bâti : robinets, portes, volets, radiateurs", "Lettre recommandée à l’entreprise, avec photos"],
      ["Décennale, 10 ans", "Ce qui menace la solidité ou rend le logement impropre à son usage : structure, étanchéité, plancher chauffant", "Déclaration à votre assureur dommages-ouvrage si vous en avez un, sinon à l’entreprise et à son assureur"],
    ] },
    { b: "points", id: "reception", titre: "La réception, le jour qui compte", texte: "Toutes les garanties partent de ce jour-là. Il se prépare.", liste: [
      ["Faire le tour ensemble", "Pièce par pièce", "Robinets ouverts, prises testées, portes et fenêtres manœuvrées, à la lumière du jour."],
      ["Écrire les réserves", "Sur le procès-verbal", "Chaque défaut, même petit, est noté. Ce qui n’est pas écrit devient difficile à réclamer."],
      ["Fixer la reprise", "Avec l’entreprise", "Chaque réserve a une date de reprise, puis un second passage pour la lever."],
      ["La retenue de garantie", "5 % au plus", "Un contrat peut prévoir de garder jusqu’à 5 % du prix pendant un an après la réception, ou une caution bancaire à la place."],
      ["Garder les papiers", "Dix ans", "Devis, factures, procès-verbal, attestation décennale : tout ce qui servira si un problème apparaît."],
    ] },
    { b: "etapes", titre: "Si un problème apparaît", texte: "Le même chemin, quelle que soit l’entreprise.", liste: [
      ["Photographier", "Tout de suite", "Le désordre, sa date et son évolution."],
      ["Écrire à l’entreprise", "Lettre recommandée", "En décrivant le problème et en demandant une intervention."],
      ["Déclarer à l’assureur", "Pour la décennale", "À votre dommages-ouvrage si vous en avez souscrit une : elle répond dans des délais fixés par la loi, puis se retourne contre l’entreprise."],
      ["L’expertise", "Si besoin", "Un expert constate la cause et l’étendue des dommages."],
      ["La réparation", "Selon le cas", "Par l’entreprise, ou financée par l’assurance."],
    ] },
  ],
  budget: ["Protéger votre budget", "Les garanties protègent aussi ce que vous avez payé.", [["Payer par étapes", "Un acompte, puis des paiements liés à l’avancement."], ["La retenue de garantie", "5 % au plus, rendus après un an."], ["L’assurance dommages-ouvrage", "Prévue par la loi pour les gros travaux, souvent oubliée.", V], ["Nous donner votre budget", "Le devis se construit autour.", P]]],
  faq: ["Les garanties des travaux : vos questions", [
    ["Qu’est-ce que la garantie décennale ?", "La responsabilité de l’entreprise pendant dix ans après la réception, pour les dommages qui menacent la solidité du logement ou le rendent impropre à son usage. Toute entreprise du bâtiment doit être assurée pour cela."],
    ["La décennale couvre-t-elle une rénovation intérieure ?", "Oui, quand les travaux touchent ce qui fait la solidité ou l’étanchéité du logement : ouverture de mur porteur, douche à l’italienne, plancher chauffant. Les finitions, peinture ou papier peint, relèvent plutôt du parfait achèvement.", MACON + "ouverture-mur-porteur/", "Ouvrir un mur porteur"],
    ["Comment vérifier l’assurance d’une entreprise ?", "Demandez l’attestation décennale avant de signer. Vérifiez le nom de l’entreprise, les dates de validité et surtout les activités couvertes : un contrat qui ne couvre pas l’étanchéité ne vous protège pas pour une terrasse.", TERRASSE, "L’étanchéité de terrasse"],
    ["Faut-il une assurance dommages-ouvrage ?", "La loi la demande au maître d’ouvrage pour les travaux qui relèvent de la décennale, comme une extension ou une surélévation. Elle paie vite, sans attendre de savoir qui est responsable.", V, "Les extensions"],
    ["Que se passe-t-il si l’entreprise disparaît ?", "La décennale reste due par l’assureur qui la couvrait à l’ouverture du chantier. C’est pour cela qu’il faut garder l’attestation valable à cette date."],
    ["Le devis est-il gratuit ?", "Oui, la visite et le devis sont gratuits et sans engagement.", DEVIS, "Demander un devis"],
  ]],
  suite: ["Préparer un chantier bien protégé", "Les pages où les garanties comptent le plus.", [DEVIS, I, MACON + "ouverture-mur-porteur/", DOUCHE, TERRASSE, V, V + "permis-de-construire/", AIDES, FAQ, "/contact/", "/conseils/choisir-entreprise-renovation/"]],
  region: ["Les mêmes garanties partout en Île-de-France", "Les garanties légales ne changent pas d’une ville à l’autre. Nous travaillons à Paris et dans toute l’Île-de-France, avec la même réception, pièce par pièce, à la fin de chaque chantier."],
});

export const devis = fiche({
  chemin: DEVIS, sujet: "votre devis", travail: "la rénovation complète",
  meta: ["Devis travaux gratuit à Paris et en Île-de-France | Mosa Renov", "Devis travaux gratuit à Paris et en Île-de-France : visite, devis poste par poste, construit autour de votre budget. Et un outil pour vérifier un devis reçu."],
  court: "Devis gratuit", h1: "Devis travaux gratuit, poste par poste, autour de votre budget",
  intro: "Un devis de travaux gratuit commence par une visite, pas par un prix au m². Nous venons voir le logement, nous écoutons votre budget et nous vous remettons un devis détaillé, à Paris comme dans toute l’Île-de-France. Vous avez déjà un devis d’une autre entreprise ? Vérifiez qu’il contient tout.",
  ancre: ["#lire", "Mon devis est-il complet ?"],
  photo: ["maquette-appartement", "Maquette en trois dimensions d’un appartement vu du dessus, pièce par pièce"],
  bref: "Un devis de travaux engage l’entreprise sur ce qu’elle fera et à quel prix. Le nôtre est gratuit et sans engagement. Il décrit chaque poste avec ses quantités, sépare les taux de TVA, donne les délais et mentionne l’assurance décennale. Pour une rénovation complète, comptez une à trois semaines entre la visite et le devis.",
  reperes: [["La visite", "Gratuite"], ["Le devis", "Poste par poste"], ["Le délai", "Une à trois semaines"], ["Notre façon", "Partir de votre budget"]],
  blocs: [
    { b: "outil", id: "lire", titre: "Votre devis est-il complet ?", texte: "Cochez ce que vous trouvez sur le devis reçu. Ce qui manque apparaît en rouge sur la feuille.", craie: true, note: "Les mentions attendues sur un devis de travaux chez un particulier. Aucun montant n’est affiché." },
    { b: "etapes", titre: "Du premier appel au devis signé", texte: "Ce qui se passe entre votre demande et le début du chantier.", liste: [
      ["Votre demande", "Deux minutes", "Le formulaire en haut de page, ou la phrase à compléter en bas. Nous vous rappelons pour fixer une visite."],
      ["La visite", "Une heure environ", "Nous regardons le logement, l’immeuble et l’accès, et nous parlons de votre budget."],
      ["Le devis", "Une à trois semaines", "Poste par poste, avec des variantes quand il y a un choix à faire."],
      ["Les ajustements", "Autant qu’il faut", "On retire, on remplace, on décale : le devis bouge jusqu’à tomber juste."],
      ["La signature", "Quand vous êtes prêt", "Avec le planning et les conditions de paiement."],
    ] },
    { b: "tableau", id: "notre-devis", titre: "Ce que contient notre devis", texte: "Un devis se lit ligne par ligne. Voici ce que vous y trouverez.", colonnes: ["La partie", "Ce que vous y lisez", "Pourquoi c’est utile"], liste: [
      ["Les postes", "Chaque travail décrit, avec quantités et matériaux", "Comparer avec un autre devis, ligne par ligne"],
      ["Les variantes", "Deux options quand un choix change le prix", "Décider où mettre votre budget"],
      ["La TVA", "5,5 %, 10 % ou 20 % selon les postes", "Ne pas payer trop, et préparer les aides", AIDES],
      ["Les délais", "Date de début, durée, grandes étapes", "Prévoir un déménagement, une location, les voisins"],
      ["Le paiement", "Un acompte, puis des paiements par étape", "Payer ce qui est fait, pas davantage"],
      ["L’assurance", "La décennale et les activités qu’elle couvre", "Savoir qui paie si un problème apparaît", GAR],
    ] },
    { b: "points", id: "par-travaux", titre: "Un devis pour chaque type de travaux", texte: "Le même devis gratuit, de la peinture d’une pièce à la rénovation complète.", liste: [
      ["Rénovation complète", "Appartement ou maison", "Tous les corps de métier dans un seul devis.", A, "La rénovation d’appartement"],
      ["Salle de bain", "Devis salle de bain", "Plomberie, étanchéité, carrelage et équipements.", DEVIS + "salle-de-bain/", "Le devis salle de bain"],
      ["Cuisine", "Devis cuisine", "Meubles posés, plan de travail, réseaux, crédence.", C, "La cuisine"],
      ["Peinture", "Devis peinture", "Préparation des murs comprise, pièce par pièce.", DEVIS + "peinture/", "Le devis peinture"],
      ["Extension", "Devis extension", "Avec l’étude, le permis et les fondations.", V, "Les extensions"],
      ["Façade et toiture", "Devis ravalement", "Échafaudage et démarches en mairie compris.", X + "ravalement-facade/", "Le ravalement"],
    ] },
  ],
  budget: ["Un devis à votre budget", "Nous partons de la somme que vous voulez mettre, pas d’un prix au m².", [["Dire votre budget dès l’appel", "Le devis se construit autour."], ["Demander des variantes", "Pour voir où le prix se joue."], ["Garder une marge", "Pour ce qu’on découvre en ouvrant les murs."], ["Voir nos repères de prix", "Ce qui fait monter ou baisser chaque poste.", P]]],
  faq: ["Le devis : vos questions", [
    ["Le devis est-il vraiment gratuit ?", "Oui. La visite et le devis sont gratuits et ne vous engagent à rien."],
    ["Combien de temps pour recevoir le devis ?", "Quelques jours pour un petit chantier, une à trois semaines pour une rénovation complète : le temps de mesurer, de consulter les fournisseurs et de chiffrer chaque poste."],
    ["Donnez-vous un prix au m² ?", "Non. Le prix au m² cache ce qui fait la différence : l’état des réseaux, l’étage, les matériaux. Nous préférons partir de votre budget et vous montrer ce qu’il permet.", P, "Nos repères de prix"],
    ["Un devis signé peut-il changer ?", "Seulement par un avenant écrit, que vous signez aussi. C’est le cas si vous ajoutez des travaux, ou si l’on découvre un problème caché en ouvrant un mur."],
    ["Pouvez-vous relire le devis d’une autre entreprise ?", "Oui. Dites-le dans votre demande, nous vous le demanderons en vous rappelant. Nous vous dirons ce qui manque et ce qui nous paraît sous-estimé, sans engagement."],
    ["Faut-il demander plusieurs devis ?", "Pour un gros chantier, c’est une bonne idée. Comparez-les poste par poste, pas seulement le total : un devis moins cher oublie parfois une ligne."],
  ]],
  suite: ["Les devis les plus demandés", "Et ce qu’il faut savoir avant de signer.", [A, R + "renovation-maison/", B, C, PEINTURE, V, X + "ravalement-facade/", P, AIDES, GAR, "/contact/", "/devis-gratuit/peinture/", "/devis-gratuit/salle-de-bain/", "/conseils/choisir-entreprise-renovation/"]],
  region: ["Un devis gratuit à Paris et dans toute l’Île-de-France", "Nous nous déplaçons pour la visite à Paris et dans les sept départements autour. Pour les communes les plus éloignées, nous regroupons les rendez-vous."],
});
