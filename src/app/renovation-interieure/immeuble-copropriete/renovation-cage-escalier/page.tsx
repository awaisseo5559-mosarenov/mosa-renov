import "@/styles/immeuble.css";
import { Depense, metaPage } from "@/components/Blocs";
import Service, { Accords, Comparatif, Conseils, Etapes, Outil } from "@/components/Service";
import TeintesEscalier from "@/components/TeintesEscalier";
import * as c from "@/content/escalier";

export const metadata = metaPage(c.meta, c.chemin);

export default function CageEscalier() {
  return (
    <Service c={c} travail="les parties communes" bien="un immeuble" ouverture="ouverture--droite" decor={<svg className="tournant" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle cx="55" cy="42" r="50" pathLength="100" transform="rotate(-70 55 42)" /></svg>}>
      <Outil o={c.teintes} id="teintes"><TeintesEscalier /></Outil>
      <Conseils p={c.methode} inverse={false} />
      <Comparatif t={c.elements} id="moderniser" />
      <Etapes d={c.deroule} />
      <Accords a={c.autorisations} />
      <Depense budget={c.budget} sujet="cage d’escalier" />
    </Service>
  );
}
