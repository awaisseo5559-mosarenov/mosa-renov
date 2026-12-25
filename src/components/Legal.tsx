import Link from "next/link";
import DevisRapide from "@/components/DevisRapide";
import JsonLd from "@/components/JsonLd";
import { page } from "@/content/arborescence";
import { graphePage } from "@/lib/schema";

/** Une information de l'entreprise, ou une marque bien visible tant qu'elle n'est pas fournie : rien n'est inventé. */
export function Info({ v }: { v: string | null | undefined }) {
  return v ? <>{v}</> : <mark className="a-completer">à compléter</mark>;
}

/** Gabarit sobre des pages légales, du contact et des questions : fil d'Ariane, titre, sections, puis la barre de devis comme partout. */
export default function Legal({ chemin, titre, chapo, maj, classe = "", schema, apres, children }: { chemin: string; titre: string; chapo: string; maj?: string; classe?: string; schema?: object; apres?: React.ReactNode; children: React.ReactNode }) {
  const p = page(chemin);
  return (
    <>
      <JsonLd data={schema ?? graphePage(p)} />
      <article className={`legal ${classe}`}>
        <nav className="ariane" aria-label="Fil d’Ariane">
          <ol>
            <li><Link href="/">Accueil</Link></li>
            <li aria-current="page">{p.nom}</li>
          </ol>
        </nav>
        <h1>{titre}</h1>
        <p className="chapo">{chapo}</p>
        {maj && <p className="legal-maj">Mise à jour : {maj}</p>}
        <div className="legal-corps">{children}</div>
      </article>
      <DevisRapide travail="la rénovation complète" />
      {apres}
    </>
  );
}
