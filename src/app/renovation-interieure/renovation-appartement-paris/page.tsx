import Region from "@/components/Region";
import "@/styles/region.css";
import Titre from "@/components/Titre";
import Voisines from "@/components/Voisines";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { preload } from "react-dom";
import Devis from "@/components/Devis";
import DevisRapide from "@/components/DevisRapide";
import JsonLd from "@/components/JsonLd";
import Maquette from "@/components/Maquette";
import Niveaux from "@/components/Niveaux";
import { devis } from "@/content/accueil";
import { accords, bref, chemin, entree, faq, garder, maquette, meta, niveaux, quartiers, types } from "@/content/appartement";
import { enfants, page, parents } from "@/content/arborescence";
import { pieces } from "@/content/maquette";
import { grapheService } from "@/lib/schema";

const PHOTO = "/images/salon-cheminee-parquet-chevrons";
const SRCSET = `${PHOTO}-s.webp 900w, ${PHOTO}-m.webp 1600w, ${PHOTO}.webp 2600w`;
const SIZES = "(max-width: 899px) 120vw, 100vw";
const p = page(chemin);
const lien = (c: string) => ({ chemin: c, nom: page(c).nom });

export const metadata: Metadata = {
  title: meta.titre,
  description: meta.description,
  alternates: { canonical: chemin },
  openGraph: { title: meta.titre, description: meta.description, url: chemin, siteName: "Mosa Renov", locale: "fr_FR", type: "website" },
};

export default function RenovationAppartement() {
  preload(`${PHOTO}-m.webp`, { as: "image", type: "image/webp", fetchPriority: "high", imageSrcSet: SRCSET, imageSizes: SIZES });
  const sous = enfants(chemin);

  return (
    <>
      <JsonLd data={grapheService(p, { titre: meta.titre, description: meta.description, image: `${PHOTO}.webp`, faq: faq.liste, sousServices: sous })} />

      <section className="seuil">
        <div className="seuil-scene">
          <div className="seuil-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${PHOTO}-m.webp`} srcSet={SRCSET} sizes={SIZES} width={2600} height={1733} alt={entree.alt} fetchPriority="high" />
          </div>
          <div className="seuil-texte">
            <nav className="ariane" aria-label="Fil d’Ariane">
              <ol>
                <li><Link href="/">Accueil</Link></li>
                {parents(chemin).map((x) => <li key={x.chemin}><Link href={x.chemin}>{x.nom}</Link></li>)}
                <li aria-current="page">Appartement</li>
              </ol>
            </nav>
            <h1 className={entree.titre.length > 38 ? "h1-long" : undefined}><Titre>{entree.titre}</Titre></h1>
            <p>{entree.texte}</p>
            <Link className="lien" href="#budget">Parler budget</Link>
          </div>
          <DevisRapide />
        </div>
      </section>

      <section className="presentation">
        <p className="grand">{bref.texte}</p>
        <dl>{bref.reperes.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </section>

      <section className="coupe" id="chantier">
        <div className="coupe-tete"><h2>{maquette.titre}</h2><p>{maquette.texte}</p></div>
        <Maquette etapes={maquette.etapes.map((e) => ({ ...e, liensNommes: e.liens.map(lien) }))} pieces={pieces} />
      </section>

      <section className="niveaux" id="budget">
        <div className="tete-double"><h2>{niveaux.titre}</h2><p>{niveaux.texte}</p></div>
        <Niveaux />
      </section>

      <section className="paris garder">
        <figure>
          <Image src="/images/porte-ancienne-cheminee.webp" alt={garder.alt} width={1500} height={1426} sizes="(min-width: 900px) 70vw, 100vw" loading="lazy" quality={82} />
        </figure>
        <div className="paris-texte">
          <h2>{garder.titre}</h2>
          <p className="garder-intro">{garder.texte}</p>
          <dl>{garder.liste.map((g) => <div key={g.nom}><dt>{g.nom}</dt><dd>{g.texte} <Link href={g.chemin}>{g.lien}</Link></dd></div>)}</dl>
        </div>
      </section>

      <section className="accords" id="autorisations">
        <div className="tete-double"><h2>{accords.titre}</h2><p>{accords.texte}</p></div>
        <table>
          <thead><tr><th scope="col">Vos travaux</th><th scope="col">Accord nécessaire</th><th scope="col">À savoir</th></tr></thead>
          <tbody>
            {accords.lignes.map((l) => (
              <tr key={l.travaux} className={l.accord.startsWith("Aucun") ? "libre" : undefined}>
                <th scope="row">{l.chemin ? <Link href={l.chemin}>{l.travaux}</Link> : l.travaux}</th>
                <td><span>{l.accord}</span></td>
                <td>{l.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="accords-pied">
          <p>{accords.amiante} <Link href="/metiers/maconnerie/demolition-curage/">Dépose et curage</Link></p>
          <p className="mention">Sources : {accords.sources.map((s, i) => <span key={s.url}>{i > 0 && ", "}<a href={s.url} rel="noopener" target="_blank">{s.nom}</a></span>)}. Vérifié en décembre 2026.</p>
        </div>
      </section>

      <section className="types" id="types">
        <div className="tete-double"><h2>{types.titre}</h2><p>{types.texte}</p></div>
        <ul>
          {types.liste.map((t) => (
            <li key={t.chemin}>
              <svg viewBox={`0 0 16.4 ${t.h + 0.4}`} aria-hidden="true">
                <g transform={`translate(0.2 0.2)`}>
                  <rect width={t.l} height={t.h} className="plan-sol" />
                  {t.murs.map((m, i) => <line key={i} x1={m[0]} y1={t.h - m[1]} x2={m[2]} y2={t.h - m[3]} />)}
                  <rect width={t.l} height={t.h} className="plan-mur" />
                </g>
              </svg>
              <div>
                <h3><Link href={t.chemin}>{t.nom}</Link></h3>
                <p className="types-surface">{t.surface}</p>
                <p>{t.texte}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Region chemin={chemin} />
      <section className="faq" id="questions">
        <h2>{faq.titre}</h2>
        <div>
          {faq.liste.map((f, i) => (
            <details key={f.q} name="questions" open={i === 0}>
              <summary><h3>{f.q}</h3></summary>
              <p>{f.r} {f.chemin && <Link href={f.chemin}>{f.lien}</Link>}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="quartiers">
        <div><h2>{quartiers.titre}</h2><p>{quartiers.texte}</p></div>
        <ul>{enfants("/zones-intervention/paris/").map((z) => <li key={z.chemin}><Link href={z.chemin}>{z.nom}</Link></li>)}</ul>
      </section>

      <Voisines titre="Bien préparer le chantier" texte="Nos conseils, et ce qu’il faut savoir avant de signer." chemins={["/conseils/", ...enfants("/conseils/").map((c) => c.chemin), "/devis-gratuit/", "/garanties/", "/prix/renovation-appartement-paris/"]} />

      <section className="devis" id="devis">
        <div className="devis-tete"><h2>{devis.titre}</h2><p>{devis.texte}</p></div>
        <Devis />
      </section>
    </>
  );
}
