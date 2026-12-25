import "@/styles/appartement.css";
import { Depense, metaPage } from "@/components/Blocs";
import Mansarde from "@/components/Mansarde";
import Service, { Comparatif, Conseils, Outil, Points } from "@/components/Service";
import * as c from "@/content/chambre-de-bonne";

export const metadata = metaPage(c.meta, c.chemin);

export default function ChambreDeBonne() {
  return (
    <Service c={c} classe="lucarne">
      <Outil o={c.calcul} id="louer" craie><Mansarde /></Outil>
      <Comparatif t={c.plans} id="amenager" />
      <Depense budget={c.budget} sujet="chambre de bonne" />
      <Conseils p={c.coins} />
      <Points p={c.regles} id="regles" />
    </Service>
  );
}
