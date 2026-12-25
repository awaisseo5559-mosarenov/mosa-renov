import "@/styles/locaux.css";
import { Depense, metaPage } from "@/components/Blocs";
import HotelEtages from "@/components/HotelEtages";
import Service, { Comparatif, Conseils, Etapes, Outil, Points } from "@/components/Service";
import * as c from "@/content/hotel";

export const metadata = metaPage(c.meta, c.chemin);

export default function Hotel() {
  return (
    <Service c={c} travail="des locaux professionnels" bien="un hôtel" decor={<div className="nuitee" aria-hidden="true">{Array.from({ length: 20 }, (_, i) => <i key={i} style={{ "--i": (i * 13) % 20 } as React.CSSProperties} />)}</div>}>
      <Outil o={c.etages} id="etages"><HotelEtages /></Outil>
      <Conseils p={c.temoin} />
      <Comparatif t={c.niveaux} id="niveaux" />
      <Etapes d={c.deroule} />
      <Depense budget={c.budget} sujet="hôtel" />
      <Points p={c.regles} id="regles" />
    </Service>
  );
}
