import { A, B, BOIS, C, MACON, P, R } from "@/content/liens";
import { fiche, type Bloc, type FicheMetier } from "@/lib/fiche";
import type { Bati } from "@/components/outils/VotreImmeuble";

export type OutilZone = { lieu: string; types: Bati[]; defaut: Bati; protege?: string };
export type FicheZone = FicheMetier & { outil: OutilZone };
type Ligne3 = [nom: string, attention: string, atout: string, chemin?: string];
type Point = [nom: string, valeur: string, texte: string, chemin?: string, lien?: string];
type Q = [string, string, string?, string?];

export type Zone = Omit<FicheMetier, "blocs" | "ancre" | "budget" | "faq" | "suite" | "travail" | "sujet"> & {
  dans: string; // « dans le 11e », « à Vincennes », « dans les Hauts-de-Seine »
  outil: OutilZone;
  bati: [titre: string, texte: string, Ligne3[]];
  projets: [titre: string, texte: string, Point[]];
  regles?: [travaux: string, accord: string, note: string, chemin?: string][];
  logistique: string;
  astuces: [nom: string, note: string, chemin?: string][];
  questions: Q[];
  voisins: string[];
  paris?: boolean;
  ordre?: number;
};

const CP = R + "immeuble-copropriete/";
const voirie = (paris: boolean): [string, string, string] => paris
  ? ["Benne ou monte-meubles sur la rue", "Autorisation de voirie", "Demandée à la Ville de Paris plusieurs semaines avant"]
  : ["Benne ou échafaudage sur la rue", "Permis de stationnement", "Demandé à la mairie avant l’installation"];

/** Une page de zone : un outil sur l'immeuble, le bâti du lieu, ses projets, ses règles, et comment se passe un chantier sur place. */
export function zone(z: Zone): FicheZone {
  const { dans, outil, bati, projets, regles = [], logistique, astuces, questions, voisins, paris = false, ordre = 0, ...reste } = z;
  const pro = outil.protege;
  const outilBloc: Bloc = { b: "outil", id: "immeuble", titre: `Avant les travaux ${dans} : ce qu’il faut préparer`, texte: "Choisissez l’immeuble, l’étage et les travaux. La liste montre ce qui se prépare avant le chantier, et que nous préparons avec vous.", craie: true, note: "Règles générales. Le règlement de votre copropriété ou le plan local d’urbanisme peuvent en ajouter." };
  const batiBloc: Bloc = { b: "tableau", id: "bati", titre: bati[0], texte: bati[1], colonnes: ["Le bâti", "Ce qu’on surveille", "Ce qu’on en tire"], liste: bati[2] };
  const projetsBloc: Bloc = { b: "points", id: "projets", titre: projets[0], texte: projets[1], liste: projets[2] };
  const accords: Bloc = { b: "accords", titre: `Les autorisations ${dans}`, texte: pro ? `${pro} : la façade, les fenêtres et les toits passent par l’architecte des Bâtiments de France.` : "Ce qui se demande, à qui, et avant quoi.", liste: [
    ...regles,
    ["Ouvrir un mur porteur", outil.defaut === "maison" ? "Étude de structure" : "Vote en assemblée générale", outil.defaut === "maison" ? "Toujours avant d’ouvrir" : "Article 25, étude de structure jointe", MACON + "ouverture-mur-porteur/"],
    ["Changer les fenêtres", pro ? "Déclaration préalable, avis de l’ABF" : "Déclaration préalable", pro ? "Deux mois d’instruction" : "Un mois d’instruction", BOIS + "fenetres/"],
    voirie(paris),
  ] };
  const etapes: Bloc = { b: "etapes", titre: `Un chantier ${dans}, du premier appel aux clés`, texte: "Le déroulé est le même partout. Ce qui change, c’est la préparation.", liste: [
    ["La visite", "Gratuite", `Nous venons sur place ${dans}, nous regardons l’immeuble autant que l’appartement, et nous écoutons votre budget.`],
    ["Le devis et les démarches", "Une à trois semaines", "Devis poste par poste. En parallèle, syndic, mairie ou assemblée selon les travaux.", CP, "Travaux en copropriété"],
    ["La logistique", "Avant de commencer", logistique],
    ["Le chantier", "Selon le projet", "Un interlocuteur unique, un point chaque semaine avec photos, des voisins prévenus."],
    ["La réception", "Le dernier jour", "On fait le tour ensemble, les réserves sont écrites, puis levées."],
  ] };
  const blocs = ordre % 2 === 0 ? [outilBloc, batiBloc, projetsBloc, accords, etapes] : [batiBloc, outilBloc, projetsBloc, etapes, accords];
  return { ...fiche({
    ...reste,
    sujet: `rénovation ${dans}`,
    travail: "la rénovation complète",
    blocs,
    ancre: ["#immeuble", "Ce qu’il faut préparer"],
    budget: [`Rénover ${dans} sans exploser le budget`, "Nous partons de la somme que vous voulez mettre, pas d’un prix au m².", [...astuces, ["Nous donner votre budget", "Le devis se construit autour.", P + "renovation-appartement-paris/"]]],
    faq: [`Rénover ${dans} : vos questions`, [...questions, ["Intervenez-vous vraiment " + dans + " ?", "Oui, partout à Paris et en Île-de-France. La visite et le devis sont gratuits et sans engagement."] as Q, ["Combien coûte une rénovation " + dans + " ?", "Nous ne donnons pas de prix au m² sans visite. Donnez-nous votre budget : nous vous dirons ce qu’il permet, et le devis se construit autour.", P + "renovation-appartement-paris/", "Le prix d’une rénovation"] as Q]],
    suite: ["Pour aller plus loin", "Les travaux que nous faisons le plus souvent ici, et les zones voisines.", voisins],
  }), outil };
}

export const liensBase = { A, B, C, R, CP };
