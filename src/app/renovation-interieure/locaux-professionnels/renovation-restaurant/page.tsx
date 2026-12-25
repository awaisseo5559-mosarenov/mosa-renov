import "@/styles/locaux.css";
import { Depense, metaPage } from "@/components/Blocs";
import Circuits from "@/components/Circuits";
import Service, { Conseils, Etapes, Outil, Points } from "@/components/Service";
import * as c from "@/content/restaurant";

export const metadata = metaPage(c.meta, c.chemin);

export default function Restaurant() {
  return (
    <Service c={c} travail="des locaux professionnels" bien="un restaurant" ouverture="ouverture--droite" decor={<div className="battantes" aria-hidden="true"><i /><i /></div>}>
      <Outil o={c.circuits} id="circuits" craie><Circuits liste={c.circuits.liste} /></Outil>
      <Etapes d={c.deroule} />
      <Points p={c.bloquants} id="avant-le-bail" />
      <Depense budget={c.budget} sujet="restaurant" />
      <Conseils p={c.salle} />
    </Service>
  );
}
