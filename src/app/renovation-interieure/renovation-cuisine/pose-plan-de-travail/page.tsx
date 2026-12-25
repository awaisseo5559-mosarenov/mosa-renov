import "@/styles/cuisines.css";
import { Depense, metaPage } from "@/components/Blocs";
import EssaisPlan from "@/components/EssaisPlan";
import Service, { Conseils, Etapes, Outil, Points } from "@/components/Service";
import * as c from "@/content/plan-de-travail";

export const metadata = metaPage(c.meta, c.chemin);

export default function PosePlanDeTravail() {
  return (
    <Service c={c} travail="la cuisine" decor={<div className="dalle" aria-hidden="true" />}>
      <Outil o={c.essais} id="essais"><EssaisPlan liste={c.essais.liste} /></Outil>
      <Points p={c.choisir} id="choisir" />
      <Depense budget={c.budget} sujet="plan de travail" />
      <Conseils p={c.details} />
      <Etapes d={c.deroule} />
    </Service>
  );
}
