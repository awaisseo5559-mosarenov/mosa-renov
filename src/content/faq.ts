import { A, B, BOIS, C, I, MACON, P } from "@/content/liens";
import { typo } from "@/lib/typo";

type Q = { q: string; r: string; chemin?: string; lien?: string };

/** Les questions de toutes les pages, regroupées par thème. Les réponses reprennent ce que disent les pages détaillées. */
export const themes = typo([
  { id: "le-devis", titre: "Le devis et le budget", liste: [
    { q: "Le devis est-il gratuit ?", r: "Oui. La visite et le devis sont gratuits et ne vous engagent à rien.", chemin: "/devis-gratuit/", lien: "Demander un devis" },
    { q: "Donnez-vous un prix au m² ?", r: "Non. Le prix au m² cache ce qui fait la différence : l’état des réseaux, l’étage, les matériaux. Nous partons de votre budget et nous vous montrons ce qu’il permet.", chemin: P, lien: "Nos repères de prix" },
    { q: "Combien de temps pour recevoir le devis ?", r: "Quelques jours pour un petit chantier, une à trois semaines pour une rénovation complète : le temps de mesurer, de consulter les fournisseurs et de chiffrer chaque poste." },
    { q: "Combien coûte la rénovation complète d’un appartement à Paris ?", r: "L’état des réseaux, l’étage et le choix des matériaux font l’essentiel du prix. Donnez-nous votre budget : nous proposons ce qui rentre dedans, et nous en discutons.", chemin: P + "renovation-appartement-paris/", lien: "Le prix d’une rénovation d’appartement" },
    { q: "Un devis signé peut-il changer ?", r: "Seulement par un avenant écrit, que vous signez aussi. C’est le cas si vous ajoutez des travaux, ou si l’on découvre un problème caché en ouvrant un mur." },
  ] },
  { id: "chantier", titre: "Le chantier", liste: [
    { q: "Combien de temps durent les travaux ?", r: "Trois à six semaines pour un rafraîchissement, trois à cinq mois pour une rénovation complète, cinq à huit mois si l’on restructure. Ajoutez le temps des autorisations pour un mur porteur ou une façade.", chemin: A, lien: "La rénovation d’appartement" },
    { q: "Peut-on rester sur place pendant les travaux ?", r: "Pour une pièce à la fois, oui, avec un peu de patience. Pour une rénovation complète, mieux vaut partir : il y a plusieurs semaines sans eau ni électricité, et le chantier avance plus vite dans un logement vide." },
    { q: "Qui coordonne les différents artisans ?", r: "Nous. Vous avez un seul interlocuteur du devis à la réception, et un point chaque semaine, photos à l’appui.", chemin: "/metiers/", lien: "Nos métiers" },
    { q: "Peut-on faire du bruit le samedi ?", r: "Les travaux bruyants sont interdits le dimanche et les jours fériés. Le samedi et les horaires de semaine dépendent de la commune et du règlement de copropriété : nous les vérifions avant de commencer.", chemin: I, lien: "Travaux en copropriété" },
    { q: "Rénovez-vous aussi les bureaux et les commerces ?", r: "Oui : bureaux, boutiques, restaurants et hôtels, avec un planning qui gêne le moins possible l’activité.", chemin: "/renovation-interieure/locaux-professionnels/", lien: "Locaux professionnels" },
  ] },
  { id: "autorisations", titre: "Copropriété et autorisations", liste: [
    { q: "Faut-il l’accord de la copropriété ?", r: "Pour repeindre, changer un sol ou refaire une cuisine, non, sous réserve du règlement. Dès que les travaux touchent un mur porteur, la façade ou une colonne commune, il faut un vote en assemblée générale.", chemin: I, lien: "Travaux en copropriété" },
    { q: "Peut-on ouvrir un mur porteur dans un appartement ?", r: "Oui, avec une étude de structure et, en copropriété, un vote en assemblée générale à la majorité de l’article 25. Comptez plusieurs semaines avant de pouvoir commencer.", chemin: MACON + "ouverture-mur-porteur/", lien: "Ouvrir un mur porteur" },
    { q: "Faut-il une autorisation pour changer ses fenêtres ?", r: "Oui, une déclaration préalable en mairie dès que l’aspect extérieur change, avec l’accord de la copropriété et, près d’un monument historique, l’avis de l’architecte des Bâtiments de France.", chemin: BOIS + "fenetres/", lien: "Les fenêtres" },
    { q: "Faut-il un architecte ?", r: "Pas pour rénover l’intérieur d’un appartement. Pour une extension soumise à permis de construire, il devient obligatoire si la maison dépasse 150 m² après travaux.", chemin: "/extension-maison/permis-de-construire/", lien: "Permis et déclaration préalable" },
  ] },
  { id: "garanties", titre: "Garanties et assurances", liste: [
    { q: "Quelles garanties après les travaux ?", r: "Trois garanties légales partent de la réception : un an de parfait achèvement, deux ans de bon fonctionnement pour les équipements, dix ans de décennale pour ce qui touche la solidité ou l’usage du logement.", chemin: "/garanties/", lien: "Nos garanties" },
    { q: "Comment se passe la réception ?", r: "Nous faisons le tour ensemble, pièce par pièce. Chaque défaut est noté sur le procès-verbal comme une réserve, puis repris et levé lors d’un second passage." },
    { q: "Comment vérifier l’assurance décennale ?", r: "Demandez l’attestation avant de signer et regardez les activités couvertes : un contrat qui ne couvre pas l’étanchéité ne vous protège pas pour une terrasse ou une douche à l’italienne.", chemin: "/garanties/", lien: "Les garanties en détail" },
  ] },
  { id: "aides", titre: "Les aides", liste: [
    { q: "Quel est le taux de TVA sur les travaux ?", r: "10 % pour la plupart des travaux d’amélioration et 5,5 % pour la rénovation énergétique, dans un logement achevé depuis plus de deux ans. Depuis mars 2025, une mention sur le devis ou la facture remplace l’ancienne attestation.", chemin: "/aides-financement/", lien: "Aides et financement" },
    { q: "Ai-je droit à MaPrimeRénov’ en 2026 ?", r: "Pour une rénovation d’ampleur, si vous êtes propriétaire d’un logement de plus de 15 ans classé E, F ou G et que les travaux font gagner deux classes. Par geste, l’aide vise surtout le chauffage. Le rendez-vous France Rénov’ fixe vos droits.", chemin: "/aides-financement/", lien: "Voir les aides pour mon projet" },
    { q: "Y a-t-il des aides pour adapter une salle de bain ?", r: "Oui, MaPrimeAdapt’, pour les personnes de 70 ans ou plus ou en perte d’autonomie aux revenus modestes : douche de plain-pied, WC rehaussés, barres d’appui.", chemin: B + "remplacement-baignoire-par-douche/", lien: "Remplacer la baignoire par une douche" },
  ] },
  { id: "zones", titre: "Où nous travaillons", liste: [
    { q: "Travaillez-vous en banlieue ?", r: "Oui, dans toute l’Île-de-France : Hauts-de-Seine, Seine-Saint-Denis, Val-de-Marne, Yvelines, Essonne, Val-d’Oise et Seine-et-Marne.", chemin: "/zones-intervention/", lien: "Nos zones d’intervention" },
    { q: "Intervenez-vous dans tous les arrondissements de Paris ?", r: "Oui, dans les vingt. Chaque arrondissement a sa page, avec ses immeubles, ses règles et sa logistique.", chemin: "/zones-intervention/paris/", lien: "Rénover à Paris" },
    { q: "Faites-vous les cuisines et les salles de bain seules ?", r: "Oui, une pièce à la fois si vous le souhaitez, de la dépose aux finitions.", chemin: C, lien: "La cuisine" },
  ] },
] as { id: string; titre: string; liste: Q[] }[]);
