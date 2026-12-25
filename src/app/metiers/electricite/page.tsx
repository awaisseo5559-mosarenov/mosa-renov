import "@/styles/metiers.css";
import { Depense, metaPage } from "@/components/Blocs";
import PrisesPlan from "@/components/PrisesPlan";
import Service, { Comparatif, Conseils, Etapes, Outil, Points } from "@/components/Service";
import * as c from "@/content/electricite";

export const metadata = metaPage(c.meta, c.chemin);

export default function Electricite() {
  return (
    <Service c={c} travail="l’électricité ou la plomberie" classe="electricien" decor={<div className="disjoncteurs" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>}>
      <Comparatif t={c.signes} id="signes" />
      <Outil o={c.prises} id="prises" craie><PrisesPlan /></Outil>
      <Conseils p={c.conseils} inverse={false} cadrage="50% 50%" />
      <Points p={c.prestations} id="prestations" />
      <Etapes d={c.deroule} />
      <Depense budget={c.budget} sujet="électricité" />
    </Service>
  );
}
