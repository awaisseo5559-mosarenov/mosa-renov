import "@/styles/bain.css";
import { Depense, metaPage } from "@/components/Blocs";
import PetitsPlans from "@/components/PetitsPlans";
import Service, { Comparatif, Outil, Points } from "@/components/Service";
import * as c from "@/content/salle-d-eau";

export const metadata = metaPage(c.meta, c.chemin);

export default function SalleDEau() {
  return (
    <Service c={c} travail="la salle de bain" ouverture="ouverture--droite" decor={<div className="coulissante" aria-hidden="true" />}>
      <Outil o={c.plans} id="plans" craie><PetitsPlans liste={c.plans.liste} /></Outil>
      <Comparatif t={c.avant} id="avant-apres" />
      <Depense budget={c.budget} sujet="WC et salle d’eau" />
      <Points p={c.creer} id="creer" />
    </Service>
  );
}
