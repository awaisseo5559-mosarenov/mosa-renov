import "@/styles/bain.css";
import { Depense, metaPage } from "@/components/Blocs";
import QuinzeJours from "@/components/QuinzeJours";
import Service, { Comparatif, Conseils, Outil, Points } from "@/components/Service";
import * as c from "@/content/cle-en-main";

export const metadata = metaPage(c.meta, c.chemin);

export default function SalleDeBainCleEnMain() {
  return (
    <Service c={c} travail="la salle de bain" classe="serrure">
      <Comparatif t={c.partage} id="qui-fait-quoi" />
      <Outil o={c.planning} id="planning"><QuinzeJours jours={c.planning.jours} /></Outil>
      <Conseils p={c.choix} inverse={false} />
      <Depense budget={c.budget} sujet="salle de bain clé en main" />
      <Points p={c.surfaces} id="surfaces" />
    </Service>
  );
}
