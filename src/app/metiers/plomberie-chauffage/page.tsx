import "@/styles/metiers.css";
import { Depense, metaPage } from "@/components/Blocs";
import BruitsEau from "@/components/BruitsEau";
import Service, { Comparatif, Conseils, Etapes, Outil, Points } from "@/components/Service";
import * as c from "@/content/plomberie";

export const metadata = metaPage(c.meta, c.chemin);

// Cinq tubes cintrés, posés l'un après l'autre.
const tubes = [0, 1, 2, 3, 4].map((i) => `M${60 + i * 34} 720V${330 + i * 34}q0-26 26-26H${640 + i * 34}q26 0 26-26V-20`);

export default function Plomberie() {
  return (
    <Service c={c} travail="l’électricité ou la plomberie" decor={<svg className="trappe" viewBox="0 0 920 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-400" y="-400" width="1800" height="1600" />{tubes.map((d, i) => <g key={d} style={{ "--i": i } as React.CSSProperties}><path d={d} pathLength="100" /><path className="eclat" d={d} pathLength="100" /></g>)}</svg>}>
      <Outil o={c.bruits} id="bruits"><BruitsEau /></Outil>
      <Comparatif t={c.tuyaux} id="tuyaux" />
      <Conseils p={c.conseils} cadrage="60% 50%" />
      <Points p={c.prestations} id="prestations" />
      <Etapes d={c.deroule} />
      <Depense budget={c.budget} sujet="plomberie" />
    </Service>
  );
}
