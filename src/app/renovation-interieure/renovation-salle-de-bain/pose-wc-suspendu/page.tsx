import "@/styles/bain.css";
import BatiWc from "@/components/BatiWc";
import { Depense, metaPage } from "@/components/Blocs";
import Service, { Conseils, Etapes, Outil, Points } from "@/components/Service";
import * as c from "@/content/wc-suspendu";

export const metadata = metaPage(c.meta, c.chemin);

export default function PoseWcSuspendu() {
  return (
    <Service c={c} travail="la salle de bain" ouverture="ouverture--droite" classe="suspendre">
      <Outil o={c.bati} id="bati" craie><BatiWc /></Outil>
      <Etapes d={c.deroule} />
      <Points p={c.pour} id="inconvenients" />
      <Depense budget={c.budget} sujet="WC suspendu" />
      <Conseils p={c.details} cadrage="50% 70%" />
    </Service>
  );
}
