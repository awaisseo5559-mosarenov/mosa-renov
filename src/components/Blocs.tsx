import type { Metadata } from "next";
import Link from "next/link";
import { preload } from "react-dom";
import Devis from "@/components/Devis";
import MonBudget from "@/components/MonBudget";
import { devis } from "@/content/accueil";
import type { biens, travaux } from "@/content/demande";

/** Les blocs communs à toutes les pages de service. */

/** `date` : seulement pour un conseil, qui devient un article aux yeux des réseaux sociaux. */
export const metaPage = (meta: { titre: string; description: string }, chemin: string, date?: string): Metadata => ({
  title: meta.titre,
  description: meta.description,
  alternates: { canonical: chemin },
  openGraph: { title: meta.titre, description: meta.description, url: chemin, siteName: "Mosa Renov", locale: "fr_FR", ...(date ? { type: "article", publishedTime: date, modifiedTime: date } : { type: "website" }) },
});

/** Photo d'ouverture en trois tailles. Les enfants se posent par-dessus. */
export function PhotoOuverture({ nom, alt, ratio = 2 / 3, className = "", children }: { nom: string; alt: string; ratio?: number; className?: string; children?: React.ReactNode }) {
  const p = `/images/${nom}`;
  const srcSet = `${p}-s.webp 900w, ${p}-m.webp 1600w, ${p}.webp 2600w`;
  const sizes = "(max-width: 899px) 100vw, 64vw";
  preload(`${p}-m.webp`, { as: "image", type: "image/webp", fetchPriority: "high", imageSrcSet: srcSet, imageSizes: sizes });
  return (
    <div className={`ouverture-photo ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${p}-m.webp`} srcSet={srcSet} sizes={sizes} width={2600} height={Math.round(2600 * ratio)} alt={alt} fetchPriority="high" />
      {children}
    </div>
  );
}

export type Bref = { texte: string; reperes: [string, string][] };
export function Presentation({ bref }: { bref: Bref }) {
  return (
    <section className="presentation">
      <p className="grand">{bref.texte}</p>
      <dl>{bref.reperes.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
    </section>
  );
}

export function Tete({ titre, texte }: { titre: string; texte: string }) {
  return <div className="tete-double"><h2>{titre}</h2><p>{texte}</p></div>;
}

export type Poste = { nom: string; note: string; chemin?: string };
export type Budget = { titre: string; texte: string; postes: Poste[] };
/** Aucun montant : le client donne son budget, la page montre où l'on peut l'alléger. */
export function Depense({ budget, sujet }: { budget: Budget; sujet: string }) {
  return (
    <section className="depense leviers" id="budget">
      <Tete titre={budget.titre} texte={budget.texte} />
      <div className="leviers-corps">
        <MonBudget sujet={sujet}>
          <h3>Dites-nous combien vous voulez y mettre</h3>
          <p>Nous construisons le devis autour de cette somme : ce qui rentre, ce qui peut attendre, ce que l’on peut faire plus simplement. Le prix se discute avant le chantier, pas pendant.</p>
        </MonBudget>
        <div>
          <table>
            <caption>Où l’on peut faire baisser la note</caption>
            <thead className="sr"><tr><th scope="col">Poste</th><th scope="col">Comment payer moins</th></tr></thead>
            <tbody>{budget.postes.map((p) => <tr key={p.nom}><th scope="row">{p.chemin ? <Link href={p.chemin}>{p.nom}</Link> : p.nom}</th><td>{p.note}</td></tr>)}</tbody>
          </table>
          <p className="leviers-pied">Vous avez déjà un devis ? Montrez-le-nous, nous regardons ligne par ligne ce que nous pouvons faire.</p>
        </div>
      </div>
    </section>
  );
}

export type LienListe = { nom: string; texte: string; chemin?: string; lien?: string };
export const ListeLiens = ({ liste }: { liste: LienListe[] }) => (
  <dl>{liste.map((g) => <div key={g.nom}><dt>{g.nom}</dt><dd>{g.texte} {g.chemin && <Link href={g.chemin}>{g.lien}</Link>}</dd></div>)}</dl>
);

export function DevisComplet({ travail, bien }: { travail?: (typeof travaux)[number]; bien?: (typeof biens)[number] }) {
  return (
    <section className="devis" id="devis">
      <div className="devis-tete"><h2>{devis.titre}</h2><p>{devis.texte}</p></div>
      <Devis travail={travail} bien={bien} />
    </section>
  );
}

export type Accord = { travaux: string; accord: string; note: string; chemin?: string };
/** Autorisations, ligne par ligne. Les lignes « Aucun » passent en vert. */
export function TableAccords({ lignes, legende }: { lignes: Accord[]; legende: string }) {
  return (
    <table>
      <caption className="sr">{legende}</caption>
      <thead><tr><th scope="col">Vos travaux</th><th scope="col">Accord nécessaire</th><th scope="col">À savoir</th></tr></thead>
      <tbody>
        {lignes.map((l) => (
          <tr key={l.travaux} className={l.accord.startsWith("Aucun") ? "libre" : undefined}>
            <th scope="row">{l.chemin ? <Link href={l.chemin}>{l.travaux}</Link> : l.travaux}</th>
            <td><span>{l.accord}</span></td>
            <td>{l.note}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
