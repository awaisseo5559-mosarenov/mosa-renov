import "@/styles/locaux.css";
import { Depense, metaPage } from "@/components/Blocs";
import CompteARebours from "@/components/CompteARebours";
import Service, { Accords, Conseils, Outil, Points } from "@/components/Service";
import * as c from "@/content/boutique";

export const metadata = metaPage(c.meta, c.chemin);

export default function Boutique() {
  return (
    <Service c={c} travail="des locaux professionnels" bien="une boutique" decor={<div className="rideau-fer" aria-hidden="true" />}>
      <Outil o={c.calendrier} id="calendrier"><CompteARebours /></Outil>
      <Conseils p={c.vendre} />
      <Accords a={c.autorisations} />
      <Depense budget={c.budget} sujet="boutique" />
      <Points p={c.avant} id="bail" />
    </Service>
  );
}
