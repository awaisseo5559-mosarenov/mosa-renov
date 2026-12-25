import "@/styles/cuisines.css";
import { Depense, metaPage } from "@/components/Blocs";
import Credence from "@/components/Credence";
import Service, { Comparatif, Conseils, Etapes, Outil } from "@/components/Service";
import * as c from "@/content/credence";

export const metadata = metaPage(c.meta, c.chemin);
const tons = [4, 11, 1, 8, 14, 3, 9, 0, 12, 6, 2, 10, 5, 13, 7, 1, 11, 4, 8, 2, 14, 6, 0, 9];

export default function CarrelageCuisine() {
  return (
    <Service c={c} travail="la cuisine" ouverture="ouverture--droite" decor={<div className="carreaux" aria-hidden="true">{tons.map((v, i) => <i key={i} style={{ "--i": (i * 7) % 24, "--v": v } as React.CSSProperties} />)}</div>}>
      <Outil o={c.composer} id="composer" craie><Credence /></Outil>
      <Comparatif t={c.matieres} id="matieres" />
      <Conseils p={c.sol} />
      <Etapes d={c.deroule} />
      <Depense budget={c.budget} sujet="carrelage de cuisine" />
    </Service>
  );
}
