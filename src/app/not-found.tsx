import type { Metadata } from "next";
import Link from "next/link";
import DevisRapide from "@/components/DevisRapide";
import { page } from "@/content/arborescence";

export const metadata: Metadata = { title: "Page introuvable | Mosa Renov" };

const pistes = ["/renovation-interieure/", "/metiers/", "/renovation-exterieure/", "/extension-maison/", "/prix/", "/zones-intervention/", "/conseils/", "/contact/"];

export default function Introuvable() {
  return (
    <>
      <article className="attente">
        <h1>Cette porte ne mène nulle part</h1>
        <p className="chapo">La page a été déplacée ou l’adresse contient une erreur. Voici les autres pièces de la maison.</p>
        <ul className="attente-pistes">{pistes.map((c) => <li key={c}><Link href={c}>{page(c).nom}</Link></li>)}</ul>
        <Link className="bouton" href="/">Revenir à l’accueil</Link>
      </article>
      <DevisRapide />
    </>
  );
}
