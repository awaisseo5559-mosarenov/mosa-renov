import "@/styles/metiers.css";
import Image from "next/image";
import Link from "next/link";
import { Depense, metaPage } from "@/components/Blocs";
import OrdreMetiers from "@/components/OrdreMetiers";
import Service, { Comparatif, Etapes, Outil, Points } from "@/components/Service";
import * as c from "@/content/metiers";

export const metadata = metaPage(c.meta, c.chemin);

const visuel = (
  <nav className="ouverture-photo lames" aria-label="Choisir un métier">
    {c.lames.map((m, i) => (
      <Link key={m.chemin} href={m.chemin} style={{ "--o": i, "--y": i % 2 ? "-101%" : "101%" } as React.CSSProperties}>
        <Image src={`/images/${m.photo}.webp`} alt={m.alt} fill sizes="(max-width: 899px) 25vw, 30vw" preload={i === 0} loading={i ? "eager" : undefined} quality={75} />
        <span>{m.nom}</span>
      </Link>
    ))}
  </nav>
);

export default function Metiers() {
  return (
    <Service c={c} travail="la rénovation complète" visuel={visuel}>
      <Outil o={c.ordre} id="ordre" craie><OrdreMetiers /></Outil>
      <Points p={c.qui} id="qui-appeler" />
      <Comparatif t={c.comparaison} id="comparer" />
      <Etapes d={c.garanties} id="garanties" />
      <Depense budget={c.budget} sujet="plusieurs métiers" />
    </Service>
  );
}
