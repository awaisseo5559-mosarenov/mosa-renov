import "@/styles/cuisines.css";
import { Depense, metaPage } from "@/components/Blocs";
import MontageCuisine from "@/components/MontageCuisine";
import Service, { Comparatif, Conseils, Outil, Points } from "@/components/Service";
import * as c from "@/content/pose-cuisine";

export const metadata = metaPage(c.meta, c.chemin);

export default function PoseCuisine() {
  return (
    <Service c={c} travail="la cuisine" decor={<div className="placards" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>}>
      <Outil o={c.montage} id="montage"><MontageCuisine etapes={c.montage.etapes} origines={c.montage.origines} /></Outil>
      <Conseils p={c.verifier} />
      <Comparatif t={c.comprend} id="compris" />
      <Depense budget={c.budget} sujet="pose de cuisine" />
      <Points p={c.reperes} id="duree" />
    </Service>
  );
}
