import { A, BOIS, D91, D95, EAU, ELEC, I, PLACO, R, X, Z } from "@/content/liens";
import { fiche } from "@/lib/fiche";

const V = "/extension-maison/";

export const energie = fiche({
  chemin: "/metiers/renovation-energetique/", sujet: "rénovation énergétique", travail: "la rénovation complète",
  meta: ["Rénovation énergétique à Paris et Île-de-France | Mosa Renov", "Rénovation énergétique à Paris et en Île-de-France : appartement, maison, copropriété, ordre des travaux, aides 2026. Voyez vos pertes, devis gratuit."],
  court: "Rénovation énergétique",
  h1: "Rénovation énergétique à Paris et en Île-de-France",
  intro: "Une nouvelle chaudière dans une maison qui fuit, c’est un seau plus grand sous un trou. On bouche le trou, puis on choisit le seau.",
  ancre: ["#pertes", "Par où part ma chaleur ?"],
  photo: ["combles-isoles-charpente", "Combles isolés sous une charpente en bois"],
  bref: "Une rénovation énergétique se fait dans un ordre précis : le toit, les murs, les fenêtres, l’air, puis le chauffage. Dans une maison ancienne non isolée, le toit laisse partir 25 à 30 % de la chaleur. Dans un appartement, on agit surtout sur les murs, les fenêtres et la ventilation. Les aides se demandent avant de signer.",
  reperes: [["Commencer par", "Le toit et les fuites d’air"], ["Finir par", "Le chauffage"], ["Durée", "De deux semaines à quatre mois"], ["Aides", "Avant de signer le devis"]],
  blocs: [
    { b: "outil", id: "pertes", titre: "Par où part votre chaleur ?", texte: "Cochez les travaux un par un. La maison change de couleur, et la puissance à chauffer diminue.", craie: true, note: "Maison d’avant 1974 sans isolation. Les baisses sont des ordres de grandeur : un audit mesure votre cas.", sources: [{ nom: "ADEME, isoler sa maison", url: "https://www.ledepartement66.fr/wp-content/uploads/2019/08/guide-pratique-isoler-sa-maison.pdf" }] },
    { b: "etapes", titre: "Le bon ordre, et pourquoi", texte: "Dans le désordre, on paie deux fois.", liste: [
      ["Mesurer", "Audit ou DPE", "Savoir d’où l’on part. L’audit propose aussi plusieurs chemins et leurs résultats."],
      ["Le toit", "Deux à cinq jours", "La plus grande perte, et souvent le chantier le plus simple.", X + "toiture/", "La toiture"],
      ["Les murs", "Une à quatre semaines", "Par l’intérieur en ville, par l’extérieur quand la façade le permet.", PLACO + "doublage-isolation-interieure/", "L’isolation des murs"],
      ["Les fenêtres et l’air", "Une semaine", "Ensemble, toujours. Un logement fermé sans ventilation moisit.", BOIS + "fenetres/", "Les fenêtres"],
      ["Le chauffage", "Une semaine", "En dernier, parce qu’il sera deux fois plus petit.", EAU + "pompe-a-chaleur/", "La pompe à chaleur"],
    ] },
    { b: "tableau", id: "logement", titre: "Maison, appartement ou copropriété", texte: "Le même objectif, trois chemins très différents.", colonnes: ["Le logement", "Ce que l’on peut décider seul", "Ce qui se décide à plusieurs"], liste: [
      ["Maison", "Tout, ou presque", "Une déclaration en mairie pour la façade et le toit", R + "renovation-maison/"],
      ["Appartement", "Isolation intérieure, ventilation, radiateurs", "Fenêtres, façade, chauffage collectif", A],
      ["Copropriété", "Peu de choses", "Toit, façades, caves et chaufferie, votés en assemblée", I],
      ["Bureau ou commerce", "Éclairage, régulation, vitrines", "Selon le bail et l’immeuble"],
    ] },
    { b: "conseils", titre: "Les aides, sans promesse", texte: "Elles changent souvent, et les démarchages aussi. Quelques règles qui tiennent.", photo: "toits-tour-eiffel", alt: "Toits de Paris avec la tour Eiffel au loin", droite: true, liste: [
      ["On demande avant", "Un devis signé trop tôt peut faire perdre l’aide. Commencez par un conseiller France Rénov’, c’est gratuit."],
      ["L’entreprise doit être RGE", "C’est la condition de la plupart des aides, pour chaque type de travaux. Demandez le certificat et vérifiez sa date."],
      ["Viser un vrai saut", "En 2026, MaPrimeRénov’ soutient surtout les rénovations d’ampleur, avec un gain d’au moins deux classes et un accompagnateur."],
      ["Raccrocher au démarchage", "Personne de sérieux ne vend une isolation par téléphone. Et personne ne vous demande vos codes d’accès."],
    ] },
    { b: "points", id: "regles", titre: "Les dates à connaître si vous louez", texte: "La loi avance par classe. Le logement mal classé ne peut plus être loué à partir de ces dates.", liste: [
      ["Classe G", "Depuis janvier 2025", "Pour les nouveaux contrats et les renouvellements."],
      ["Classe F", "Janvier 2028", "Il reste peu de temps pour faire voter des travaux en copropriété."],
      ["Classe E", "Janvier 2034", "C’est le bon moment pour les prévoir avec le reste."],
      ["TVA", "5,5 %", "Pour les travaux d’amélioration énergétique, dans un logement de plus de deux ans."],
    ], sources: [{ nom: "Service-public.fr, logements énergivores", url: "https://www.service-public.gouv.fr/particuliers/actualites/A17975?lang=fr" }, { nom: "Service-public.fr, TVA réduite", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23568?lang=fr" }, { nom: "France Rénov’", url: "https://france-renov.gouv.fr/aides/maprimerenov-renovation-ampleur" }] },
  ],
  budget: ["Avancer par étapes, sans se tromper d’ordre", "On n’est pas obligé de tout faire la même année. Il faut seulement que la première étape ne gêne pas la dernière.", [
    ["Les combles perdus", "Le geste le plus simple, et l’un des plus efficaces.", V + "amenagement-combles/"],
    ["Les fuites d’air", "Des joints, une trappe isolée, un conduit fermé : une journée."],
    ["Profiter d’une rénovation", "Si l’on refait les murs et l’électricité, l’isolant ne coûte presque que sa matière.", ELEC + "renovation-electrique/"],
    ["Garder les radiateurs", "Dans une maison isolée, les anciens suffisent avec une eau moins chaude.", EAU + "chauffage/"],
    ["Compter les aides à la fin", "Nous faisons un budget qui tient sans elles. Ce qui arrive en plus est une bonne nouvelle."],
  ]],
  faq: ["Vos questions sur la rénovation énergétique", [
    ["Par quoi commencer une rénovation énergétique ?", "Par un bilan, puis par le toit et les fuites d’air. Le chauffage vient en dernier, quand on connaît les nouveaux besoins."],
    ["Que peut-on faire dans un appartement ?", "Isoler les murs froids par l’intérieur, améliorer les fenêtres, installer une bonne ventilation et régler le chauffage. On gagne souvent plus en confort qu’on ne l’imagine."],
    ["Faut-il isoler par l’intérieur ou par l’extérieur ?", "Par l’extérieur si la façade et les règles le permettent : on garde la surface et l’on traite mieux les jonctions. En ville ancienne, c’est presque toujours par l’intérieur."],
    ["Qu’est-ce qu’une rénovation globale ?", "Plusieurs travaux pensés ensemble pour gagner au moins deux classes au DPE. C’est la voie la mieux aidée en 2026."],
    ["La copropriété est-elle obligée de rénover ?", "Passé quinze ans, l’immeuble doit faire établir un projet de plan de travaux sur dix ans et le présenter en assemblée. Voter les travaux reste un choix, mais les logements G ne se louent plus, et les F suivront en 2028.", I, "Les copropriétés"],
    ["Quel budget pour une rénovation énergétique ?", "Il dépend du point de départ plus que de la surface. Donnez-nous votre DPE, quelques photos et la somme dont vous disposez. Nous vous dirons quelle première étape rapporte le plus."],
  ]],
  suite: ["Les travaux, un par un", "Chaque étape a sa page.", [PLACO + "doublage-isolation-interieure/", BOIS + "fenetres/", EAU + "pompe-a-chaleur/", EAU + "chauffage/", EAU + "plancher-chauffant/", X + "toiture/", V + "amenagement-combles/", R + "renovation-maison/", "/aides-financement/", Z + "paris-13/", D91, D95, "/conseils/dpe-location-travaux/"]],
  region: ["Trois paysages, trois méthodes", "À Paris et en petite couronne, l’énergie se joue en assemblée générale. Dans les pavillons des années 1960 de Sartrouville, de Drancy ou de Draveil, tout est à faire, et tout est possible. Dans les villages du Vexin et de la Brie, on isole sans étouffer des murs qui respirent."],
});
