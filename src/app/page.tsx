import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { preload } from "react-dom";
import Carte from "@/components/Carte";
import VuSurChantier from "@/components/Chantier";
import Coupe from "@/components/Coupe";
import Devis from "@/components/Devis";
import DevisRapide from "@/components/DevisRapide";
import Estimation from "@/components/Estimation";
import HeroImage from "@/components/HeroImage";
import JsonLd from "@/components/JsonLd";
import Metiers from "@/components/Metiers";
import Planning from "@/components/Planning";
import Region from "@/components/Region";
import "@/styles/region.css";
import Titre from "@/components/Titre";
import { coupe, devis, faq, garanties, hero, meta, metiers, paris, presentation, prix, zones } from "@/content/accueil";
import { enfants, page } from "@/content/arborescence";
import { grapheAccueil } from "@/lib/schema";

export const metadata: Metadata = {
  title: meta.titre,
  description: meta.description,
  alternates: { canonical: "/" },
  openGraph: { title: meta.titre, description: meta.description, url: "/", siteName: "Mosa Renov", locale: "fr_FR", type: "website" },
};

const lien = (chemin: string) => ({ chemin, nom: page(chemin).nom });

export default function Accueil() {
  preload("/images/trait-architecte-m.webp", { as: "image", type: "image/webp", fetchPriority: "high", imageSrcSet: "/images/trait-architecte-s.webp 800w, /images/trait-architecte-m.webp 1200w, /images/trait-architecte.webp 2600w", imageSizes: "(max-width: 899px) 120vw, 100vw" });

  return (
    <>
      <JsonLd data={grapheAccueil()} />

      <section className="hero">
        <div className="hero-texte">
          <h1><Titre>{hero.titre}</Titre></h1>
          <div>
            <p>{hero.texte}</p>
            <Link className="lien" href="/#prix">Estimer mon budget</Link>
          </div>
        </div>
        <HeroImage alt="Salle à manger d’un appartement haussmannien : moulures, niche, parquet en point de Hongrie et grande fenêtre" />
        <DevisRapide />
      </section>

      <section className="presentation">
        <p className="grand">{presentation.texte}</p>
        <dl>{presentation.reperes.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </section>

      <section className="coupe" id="chantiers">
        <div className="coupe-tete"><h2>{coupe.titre}</h2><p>{coupe.texte}</p></div>
        <Coupe lieux={coupe.lieux.map((l) => ({ ...l, liensNommes: [l.chemin, ...l.liens].map(lien) }))} />
      </section>

      <section className="metiers" id="metiers">
        <div className="tete-double"><h2>{metiers.titre}</h2><p>{metiers.texte} <Link href="/metiers/">Voir qui fait quoi</Link></p></div>
        <Metiers liste={metiers.liste.map((m) => ({ ...m, nom: page(m.chemin).nom, sous: enfants(m.chemin) }))} />
      </section>

      <VuSurChantier chemin="/" />

      <section className="planning" id="deroulement"><Planning /></section>

      <section className="prix" id="prix">
        <div className="prix-reponse"><h2>{prix.titre}</h2><p className="grand">{prix.texte}</p></div>
        <div className="prix-corps">
          <Estimation />
          <div className="postes">
            <h3>Où l’on peut économiser</h3>
            <table>
              <thead className="sr"><tr><th scope="col">Travaux</th><th scope="col">Comment payer moins</th></tr></thead>
              <tbody>
                {prix.postes.map((p) => (
                  <tr key={p.nom}><th scope="row"><Link href={p.chemin}>{p.nom}</Link></th><td>{p.note}</td></tr>
                ))}
              </tbody>
            </table>
            <Link className="lien" href="/prix/">Ce qui fait le prix, métier par métier</Link>
          </div>
        </div>
      </section>

      <section className="paris">
        <figure>
          <Image src="/images/appartement-ancien-a-renover.webp" alt="Appartement ancien avant travaux, papier peint décollé, cheminée et haute fenêtre à petits carreaux" width={1400} height={933} sizes="(min-width: 900px) 48vw, 100vw" loading="lazy" quality={82} />
        </figure>
        <div className="paris-texte">
          <h2>{paris.titre}</h2>
          <dl>
            {paris.points.map((p) => (
              <div key={p.titre}><dt>{p.titre}</dt><dd>{p.texte} <Link href={p.chemin}>{p.lien}</Link></dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="zones" id="zones">
        <div className="tete-double"><h2>{zones.titre}</h2><p>{zones.texte}</p></div>
        <Carte notes={zones.notes} />
      </section>
      <Region chemin="/" />

      <section className="garanties">
        <div className="tete-double"><h2>{garanties.titre}</h2><p>{garanties.texte}</p></div>
        <ul>
          {garanties.liste.map((g) => (
            <li key={g.nom} style={{ "--ans": g.duree } as React.CSSProperties}>
              <span className="garantie-barre" aria-hidden="true" />
              <h3>{g.duree}&nbsp;{g.duree > 1 ? "ans" : "an"}<span>{g.nom}</span></h3>
              <p>{g.texte}</p>
            </li>
          ))}
        </ul>
      </section>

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

      <section className="devis" id="devis">
        <div className="devis-tete"><h2>{devis.titre}</h2><p>{devis.texte}</p></div>
        <Devis />
      </section>
    </>
  );
}
