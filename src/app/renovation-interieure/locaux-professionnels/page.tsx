import "@/styles/locaux.css";
import Image from "next/image";
import Link from "next/link";
import { Depense, metaPage } from "@/components/Blocs";
import Formalites from "@/components/Formalites";
import Service, { Comparatif, Etapes, Outil, Points } from "@/components/Service";
import * as c from "@/content/locaux";

export const metadata = metaPage(c.meta, c.chemin);

const visuel = (
  <nav className="ouverture-photo pieces lieux" aria-label="Choisir une activité">
    {c.lieux.map((p, i) => (
      <Link key={p.id} href={p.chemin} className={`lieux-${p.id}`} style={{ "--o": i } as React.CSSProperties}>
        <Image src={`/images/${p.photo}.webp`} alt={p.alt} fill sizes={p.id === "boutique" ? "(max-width: 899px) 130vw, 55vw" : "(max-width: 899px) 75vw, 44vw"} preload={i === 0} loading={i ? "eager" : undefined} quality={75} />
        <span>{p.nom}</span>
      </Link>
    ))}
    <div className="pancarte" aria-hidden="true"><div><i>Fermé</i><i>Ouvert</i></div></div>
  </nav>
);

export default function LocauxProfessionnels() {
  return (
    <Service c={c} travail="des locaux professionnels" bien="une boutique" visuel={visuel}>
      <Outil o={c.formalites} id="formalites" craie><Formalites /></Outil>
      <Comparatif t={c.repartition} id="qui-paie" />
      <Points p={c.ouvert} id="sans-fermer" />
      <Etapes d={c.methode} />
      <Depense budget={c.budget} sujet="local professionnel" />
    </Service>
  );
}
