import "@/styles/locaux.css";
import { Depense, metaPage } from "@/components/Blocs";
import PlateauBureaux from "@/components/PlateauBureaux";
import Service, { Comparatif, Conseils, Etapes, Outil, Points } from "@/components/Service";
import * as c from "@/content/bureaux";

export const metadata = metaPage(c.meta, c.chemin);

export default function Bureaux() {
  return (
    <Service c={c} travail="des locaux professionnels" bien="des bureaux" ouverture="ouverture--droite" decor={<div className="vitres" aria-hidden="true">{[0, 1, 2, 3].map((i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>}>
      <Outil o={c.surface} id="surface"><PlateauBureaux /></Outil>
      <Conseils p={c.confort} />
      <Comparatif t={c.cloisons} id="cloisons" />
      <Etapes d={c.deroule} />
      <Points p={c.regles} id="regles" />
      <Depense budget={c.budget} sujet="bureaux" />
    </Service>
  );
}
