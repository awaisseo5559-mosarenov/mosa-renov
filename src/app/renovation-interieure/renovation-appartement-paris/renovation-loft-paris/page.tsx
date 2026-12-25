import "@/styles/appartement.css";
import { Depense, metaPage } from "@/components/Blocs";
import CoupeLoft from "@/components/CoupeLoft";
import Service, { Conseils, Etapes, Outil, Points } from "@/components/Service";
import * as c from "@/content/loft";

export const metadata = metaPage(c.meta, c.chemin);

/** Les carreaux s'éclaircissent depuis le milieu de la verrière. */
const ordre = [6, 4, 2, 3, 5, 5, 2, 0, 1, 4, 7, 4, 1, 3, 6];

export default function RenovationLoft() {
  return (
    <Service c={c} decor={<div className="carreaux-atelier" aria-hidden="true">{ordre.map((o, i) => <i key={i} style={{ "--o": o } as React.CSSProperties} />)}</div>}>
      <Outil o={c.hauteur} id="hauteur"><CoupeLoft /></Outil>
      <Conseils p={c.coins} />
      <Etapes d={c.deroule} />
      <Points p={c.obstacles} id="avant-achat" />
      <Depense budget={c.budget} sujet="loft" />
    </Service>
  );
}
