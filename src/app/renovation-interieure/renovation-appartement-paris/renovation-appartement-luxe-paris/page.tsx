import "@/styles/appartement.css";
import Ambiance from "@/components/Ambiance";
import { Depense, metaPage } from "@/components/Blocs";
import Service, { Conseils, Etapes, Outil, Points } from "@/components/Service";
import * as c from "@/content/luxe";

export const metadata = metaPage(c.meta, c.chemin);

export default function RenovationLuxe() {
  return (
    <Service c={c} ouverture="ouverture--droite" classe="cadre-or" decor={<svg className="cadre-or-filet" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="100" pathLength="100" /></svg>}>
      <Conseils p={c.details} inverse={false} />
      <Outil o={c.matieres} id="matieres"><Ambiance /></Outil>
      <Points p={c.choisir} id="matieres-a-connaitre" />
      <Etapes d={c.deroule} />
      <Depense budget={c.budget} sujet="rénovation haut de gamme" />
    </Service>
  );
}
