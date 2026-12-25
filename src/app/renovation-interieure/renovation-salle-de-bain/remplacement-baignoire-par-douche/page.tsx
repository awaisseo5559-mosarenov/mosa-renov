import "@/styles/bain.css";
import { Depense, metaPage } from "@/components/Blocs";
import PlaceDouche from "@/components/PlaceDouche";
import Service, { Comparatif, Conseils, Etapes, Outil, Points } from "@/components/Service";
import * as c from "@/content/baignoire-douche";

export const metadata = metaPage(c.meta, c.chemin);

export default function BaignoireDouche() {
  return (
    <Service c={c} travail="la salle de bain" decor={<div className="rideau" aria-hidden="true"><i /></div>}>
      <Outil o={c.place} id="place"><PlaceDouche /></Outil>
      <Comparatif t={c.solutions} id="solutions" />
      <Depense budget={c.budget} sujet="baignoire remplacée par une douche" />
      <Conseils p={c.confort} />
      <Etapes d={c.deroule} />
      <Points p={c.droits} id="aides" />
    </Service>
  );
}
