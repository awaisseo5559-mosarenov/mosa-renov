import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DevisRapide from "@/components/DevisRapide";
import JsonLd from "@/components/JsonLd";
import { enfants, pages, parents, trouver, voisins } from "@/content/arborescence";
import { site } from "@/content/site";
import { graphePage } from "@/lib/schema";

/** Le chantier présélectionné dans la barre de devis, d'après l'adresse de la page. */
const travailDe = (c: string) =>
  /salle-de-bain|douche|baignoire|wc/.test(c) ? "la salle de bain"
  : /cuisine/.test(c) ? "la cuisine"
  : /peinture|sols|parquet|carrelage/.test(c) ? "les peintures et les sols"
  : /electri|plomberie/.test(c) ? "l’électricité ou la plomberie"
  : /extension|veranda/.test(c) ? "une extension"
  : /exterieure|toiture/.test(c) ? "la façade ou la toiture"
  : "la rénovation complète";

type Props = { params: Promise<{ chemin: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => pages.filter((p) => !p.pret).map((p) => ({ chemin: p.chemin.split("/").filter(Boolean) }));

const lire = async ({ params }: Props) => trouver(`/${(await params).chemin.join("/")}/`) ?? notFound();

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await lire(props);
  return {
    title: `${p.nom} | ${site.nom}`,
    alternates: { canonical: p.chemin },
    robots: { index: false, follow: true },
  };
}

/** Les pages terminées (`pret: true`) ont leur propre dossier dans src/app. Gabarit d'attente : maillage et fil d'Ariane définitifs, contenu à rédiger page par page. */
export default async function PageInterieure(props: Props) {
  const p = await lire(props);
  const sous = enfants(p.chemin);
  const autres = voisins(p.chemin);
  return (
    <>
    <JsonLd data={graphePage(p)} />
    <article className="attente">
      <nav className="ariane" aria-label="Fil d’Ariane">
        <ol>
          <li><Link href="/">Accueil</Link></li>
          {parents(p.chemin).map((x) => <li key={x.chemin}><Link href={x.chemin}>{x.nom}</Link></li>)}
          <li aria-current="page">{p.nom}</li>
        </ol>
      </nav>
      <h1>{p.nom}</h1>
      <p className="chapo">Cette page est en cours de rédaction. En attendant, laissez-nous vos coordonnées : nous répondons à toutes les questions sur ce sujet.</p>
      <DevisRapide travail={travailDe(p.chemin)} />
      {sous.length > 0 && (
        <section>
          <h2>Dans cette rubrique</h2>
          <ul className="liens liens--grands">{sous.map((x) => <li key={x.chemin}><Link href={x.chemin}>{x.nom}</Link></li>)}</ul>
        </section>
      )}
      {autres.length > 0 && (
        <section>
          <h2>À voir aussi</h2>
          <ul className="liens liens--grands">{autres.map((x) => <li key={x.chemin}><Link href={x.chemin}>{x.nom}</Link></li>)}</ul>
        </section>
      )}
    </article>
    </>
  );
}
