import Region from "@/components/Region";
import "@/styles/region.css";
import Titre from "@/components/Titre";
import type { Metadata } from "next";
import Link from "next/link";
import Ariane from "@/components/Ariane";
import Composer from "@/components/Composer";
import Devis from "@/components/Devis";
import DevisRapide from "@/components/DevisRapide";
import FeuilleDevis from "@/components/FeuilleDevis";
import JsonLd from "@/components/JsonLd";
import LireDevis from "@/components/LireDevis";
import Questions from "@/components/Questions";
import Sources from "@/components/Sources";
import { devis } from "@/content/accueil";
import { enfants, page } from "@/content/arborescence";
import { articles, bref, chemin, composer, ecarts, entree, exemple, faq, lire, meta, tableau, tva } from "@/content/prix";
import { grapheGuide } from "@/lib/schema";

export const metadata: Metadata = {
  title: meta.titre,
  description: meta.description,
  alternates: { canonical: chemin },
  openGraph: { title: meta.titre, description: meta.description, url: chemin, siteName: "Mosa Renov", locale: "fr_FR", type: "website" },
};

export default function PrixTravaux() {
  return (
    <>
      <JsonLd data={grapheGuide(page(chemin), { titre: meta.titre, description: meta.description, faq: faq.liste, guides: enfants(chemin) })} />

      <section className="ouverture ouverture--prix">
        <div className="ouverture-texte">
          <Ariane chemin={chemin} nom="Prix" />
          <h1 className={entree.titre.length > 38 ? "h1-long" : undefined}><Titre>{entree.titre}</Titre></h1>
          <p>{entree.texte}</p>
          <a className="lien" href="#composer">Lister mes travaux</a>
        </div>
        <div className="bureau"><FeuilleDevis titre={entree.exemple} articles={articles} choix={exemple} /></div>
        <DevisRapide travail="la rénovation complète" />
      </section>

      <section className="presentation">
        <p className="grand">{bref.texte}</p>
        <dl>{bref.reperes.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </section>

      <section className="outil outil--clair" id="composer">
        <div className="tete-double"><h2>{composer.titre}</h2><p>{composer.texte}</p></div>
        <Composer articles={articles} depart={exemple} />
        <p className="mention outil-note">{composer.note}</p>
      </section>

      <section className="depense tarifs" id="tarifs">
        <div className="tete-double"><h2>{tableau.titre}</h2><p>{tableau.texte}</p></div>
        {tableau.groupes.map((g) => (
          <table key={g.nom}>
            <caption>{g.nom}</caption>
            <thead className="sr"><tr><th scope="col">Travaux</th><th scope="col">Ce qui pèse</th><th scope="col">Ce qui allège</th></tr></thead>
            <tbody>{g.lignes.map((l) => <tr key={l.nom}><th scope="row">{l.chemin ? <Link href={l.chemin}>{l.nom}</Link> : l.nom}</th><td>{l.haut}</td><td>{l.bas}</td></tr>)}</tbody>
          </table>
        ))}
      </section>

      <section className="derriere" id="lire-un-devis">
        <div className="tete-double"><h2>{lire.titre}</h2><p>{lire.texte}</p></div>
        <LireDevis points={lire.points} />
        <p className="mention">Sources : <Sources liste={lire.sources} />.</p>
      </section>

      <section className="ecarts" id="ecarts">
        <div><h2>{ecarts.titre}</h2><p>{ecarts.texte}</p></div>
        <dl>{ecarts.liste.map((e) => <div key={e.nom}><dt>{e.nom}<strong>{e.prix}</strong></dt><dd>{e.texte}{e.chemin && <> <Link href={e.chemin}>{e.lien}</Link></>}</dd></div>)}</dl>
      </section>

      <section className="coordination tva" id="tva">
        <h2>{tva.titre}</h2>
        <ol>{tva.liste.map((t) => <li key={t.taux}><strong>{t.taux}</strong><h3>{t.nom}</h3><p>{t.texte}</p></li>)}</ol>
        <p className="mention">Source : <a href={tva.source.url} rel="noopener" target="_blank">{tva.source.nom}</a>.</p>
      </section>

      <Region chemin={chemin} />
      <Questions titre={faq.titre} liste={faq.liste} />

      <section className="devis" id="devis">
        <div className="devis-tete"><h2>{devis.titre}</h2><p>{devis.texte}</p></div>
        <Devis travail="la rénovation complète" />
      </section>
    </>
  );
}
