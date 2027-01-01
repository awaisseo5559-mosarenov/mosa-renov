import Region from "@/components/Region";
import "@/styles/region.css";
import Titre from "@/components/Titre";
import Image from "next/image";
import Link from "next/link";
import Ariane from "@/components/Ariane";
import { Depense, DevisComplet, ListeLiens, metaPage, PhotoOuverture, Presentation, Tete } from "@/components/Blocs";
import VuSurChantier from "@/components/Chantier";
import DevisRapide from "@/components/DevisRapide";
import JsonLd from "@/components/JsonLd";
import Questions from "@/components/Questions";
import SolDouche from "@/components/SolDouche";
import Sources from "@/components/Sources";
import Voisines from "@/components/Voisines";
import { page } from "@/content/arborescence";
import { bref, budget, chemin, cheminsVoisins, choisir, entree, erreurs, faq, meta, tailles, test } from "@/content/douche-italienne";
import { grapheService } from "@/lib/schema";

export const metadata = metaPage(meta, chemin);

export default function DoucheItalienne() {
  return (
    <>
      <JsonLd data={grapheService(page(chemin), { titre: meta.titre, description: meta.description, image: "/images/douche-italienne-carrelee.webp", faq: faq.liste, sousServices: cheminsVoisins.slice(1, 5).map(page) })} />

      <section className="ouverture">
        <div className="ouverture-texte">
          <Ariane chemin={chemin} nom="Douche à l’italienne" />
          <h1 className={entree.titre.length > 38 ? "h1-long" : undefined}><Titre>{entree.titre}</Titre></h1>
          <p>{entree.texte}</p>
          <a className="lien" href="#test">Tester mon sol</a>
        </div>
        <PhotoOuverture nom="douche-italienne-carrelee" alt={entree.alt} className="vidange">
          {/* L'eau se retire par la bonde. */}
          <div className="vidange-eau" aria-hidden="true" />
        </PhotoOuverture>
        <DevisRapide travail="la salle de bain" />
      </section>

      <Presentation bref={bref} />
      <VuSurChantier chemin={chemin} />

      <section className="outil outil--craie" id="test">
        <Tete titre={test.titre} texte={test.texte} />
        <SolDouche sols={test.sols} />
        <p className="mention outil-note">{test.note}<Sources liste={test.sources} />. Les hauteurs du dessin sont agrandies pour rester lisibles.</p>
      </section>

      <section className="tailles" id="dimensions">
        <Tete titre={tailles.titre} texte={tailles.texte} />
        <ul>{tailles.liste.map((t) => (
          <li key={t.l}>
            <svg viewBox="-6 -6 196 116" aria-hidden="true">
              <rect className="taille-sol" y={104 - t.h} width={t.l} height={t.h} />
              <path className="taille-pente" d={`M0 ${104 - t.h}L${t.l} 104M${t.l} ${104 - t.h}L0 104`} />
              {(t.l > 170 ? [0.28, 0.72] : [0.5]).map((k) => <g key={k}><ellipse className="taille-corps" cx={t.l * k} cy={104 - t.h / 2} rx="25" ry="14" /><circle className="taille-tete" cx={t.l * k} cy={104 - t.h / 2} r="9.5" /></g>)}
              <path className="taille-mur" d={`M0 106V${102 - t.h}H${t.l}`} />
              <path className="taille-verre" d={t.l === 80 ? `M${t.l} ${104 - t.h}V104H0` : `M${t.l * (t.l > 120 ? 0.6 : 1)} 104H0`} />
            </svg>
            <h3>{t.nom}</h3><p className="types-surface">{`${t.l} × ${t.h} cm`}</p><p>{t.texte}</p>
          </li>
        ))}</ul>
      </section>

      <section className="paris paris--inverse choisir">
        <figure><Image src="/images/pomme-de-douche.webp" alt={choisir.alt} width={2000} height={1333} sizes="(min-width: 900px) 80vw, 130vw" loading="lazy" quality={82} /></figure>
        <div className="paris-texte">
          <h2>{choisir.titre}</h2>
          <p className="garder-intro">{choisir.texte}</p>
          <ListeLiens liste={choisir.liste} />
        </div>
      </section>

      <Depense budget={budget} sujet="douche à l’italienne" />

      <section className="ecarts ecarts--clair" id="inconvenients">
        <div>
          <h2>{erreurs.titre}</h2><p>{erreurs.texte}</p>
          <Link className="lien" href="/renovation-interieure/renovation-salle-de-bain/#etancheite">Voir une douche se construire couche par couche</Link>
          <p className="mention">Sources : <Sources liste={erreurs.sources} />.</p>
        </div>
        <dl>{erreurs.liste.map((l) => <div key={l.nom}><dt>{l.nom} <strong>{l.valeur}</strong></dt><dd>{l.texte}</dd></div>)}</dl>
      </section>

      <Region chemin={chemin} />
      <Questions titre={faq.titre} liste={faq.liste} />
      <Voisines titre="Autour de la douche" texte="Le reste de la salle de bain, et les métiers qui la tiennent au sec." chemins={cheminsVoisins} />
      <DevisComplet travail="la salle de bain" />
    </>
  );
}
