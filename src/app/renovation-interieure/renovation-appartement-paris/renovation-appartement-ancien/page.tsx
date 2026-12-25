import "@/styles/appartement.css";
import { Depense, metaPage } from "@/components/Blocs";
import Epoque from "@/components/Epoque";
import Service, { Comparatif, Conseils, Etapes, Outil } from "@/components/Service";
import * as c from "@/content/ancien";

export const metadata = metaPage(c.meta, c.chemin);

export default function AppartementAncien() {
  return (
    <Service c={c} decor={<div className="papiers" aria-hidden="true">{[2, 0, 3, 1, 4].map((o) => <i key={o} style={{ "--o": o } as React.CSSProperties} />)}</div>}>
      <Outil o={c.epoque} id="epoque"><Epoque /></Outil>
      <Etapes d={c.deroule} id="par-ou-commencer" />
      <Comparatif t={c.avantApres} id="avant-apres" />
      <Depense budget={c.budget} sujet="appartement ancien" />
      <Conseils p={c.isoler} cadrage="50% 40%" />
    </Service>
  );
}
