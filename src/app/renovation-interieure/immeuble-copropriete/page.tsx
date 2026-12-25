import "@/styles/immeuble.css";
import { Depense, metaPage } from "@/components/Blocs";
import Service, { Comparatif, Conseils, Etapes, Outil, Points } from "@/components/Service";
import VoteCopro from "@/components/VoteCopro";
import * as c from "@/content/immeuble";

export const metadata = metaPage(c.meta, c.chemin);

export default function ImmeubleCopropriete() {
  return (
    <Service c={c} travail="les parties communes" bien="un immeuble" decor={<div className="etages" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>}>
      <Outil o={c.vote} id="vote" craie><VoteCopro /></Outil>
      <Etapes d={c.ordre} id="ordre" />
      <Comparatif t={c.quiPaie} id="qui-paie" />
      <Conseils p={c.voisins} cadrage="50% 40%" />
      <Depense budget={c.budget} sujet="immeuble" />
      <Points p={c.entier} id="immeuble-entier" />
    </Service>
  );
}
