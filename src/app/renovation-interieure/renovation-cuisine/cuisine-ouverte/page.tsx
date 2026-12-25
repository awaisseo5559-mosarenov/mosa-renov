import "@/styles/cuisines.css";
import { Depense, metaPage } from "@/components/Blocs";
import OuvrirCuisine from "@/components/OuvrirCuisine";
import Service, { Accords, Conseils, Etapes, Outil, Points } from "@/components/Service";
import * as c from "@/content/cuisine-ouverte";

export const metadata = metaPage(c.meta, c.chemin);

export default function CuisineOuverte() {
  return (
    <Service c={c} travail="la cuisine" ouverture="ouverture--droite" decor={<div className="cloison" aria-hidden="true"><i /><i /></div>}>
      <Outil o={c.ouvrir} id="ouvrir" craie><OuvrirCuisine /></Outil>
      <Points p={c.solutions} id="solutions" />
      <Accords a={c.autorisations} />
      <Conseils p={c.vivre} inverse={false} />
      <Etapes d={c.deroule} />
      <Depense budget={c.budget} sujet="cuisine ouverte" />
    </Service>
  );
}
