import Region from "@/components/Region";
import "@/styles/region.css";
import Titre from "@/components/Titre";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { preload } from "react-dom";
import Ariane from "@/components/Ariane";
import { Depense } from "@/components/Blocs";
import CuisineCoulisses from "@/components/CuisineCoulisses";
import CuisineLumiere from "@/components/CuisineLumiere";
import Devis from "@/components/Devis";
import DevisRapide from "@/components/DevisRapide";
import FormesCuisine from "@/components/FormesCuisine";
import JsonLd from "@/components/JsonLd";
import Questions from "@/components/Questions";
import Sources from "@/components/Sources";
import Voisines from "@/components/Voisines";
import { devis } from "@/content/accueil";
import { enfants, page } from "@/content/arborescence";
import { bref, budget, chemin, coordination, coulisses, entree, faq, formes, meta, ouvrir } from "@/content/cuisine";
import { grapheService } from "@/lib/schema";

const PHOTO = "/images/cuisine-ilot-paris";
const SRCSET = `${PHOTO}-s.webp 900w, ${PHOTO}-m.webp 1600w, ${PHOTO}.webp 2400w`;
const SIZES = "(max-width: 899px) 100vw, 64vw";

export const metadata: Metadata = {
  title: meta.titre,
  description: meta.description,
  alternates: { canonical: chemin },
  openGraph: { title: meta.titre, description: meta.description, url: chemin, siteName: "Mosa Renov", locale: "fr_FR", type: "website" },
};

export default function RenovationCuisine() {
  preload(`${PHOTO}-m.webp`, { as: "image", type: "image/webp", fetchPriority: "high", imageSrcSet: SRCSET, imageSizes: SIZES });
  const sous = enfants(chemin);
  return (
    <>
      <JsonLd data={grapheService(page(chemin), { titre: meta.titre, description: meta.description, image: `${PHOTO}.webp`, faq: faq.liste, sousServices: sous })} />

      <section className="ouverture ouverture--droite">
        <CuisineLumiere alt={entree.alt} srcSet={SRCSET} sizes={SIZES} />
        <div className="ouverture-texte">
          <Ariane chemin={chemin} nom="Cuisine" />
          <h1 className={entree.titre.length > 38 ? "h1-long" : undefined}><Titre>{entree.titre}</Titre></h1>
          <p>{entree.texte}</p>
          <a className="lien" href="#budget">Parler budget</a>
        </div>
        <DevisRapide travail="la cuisine" />
      </section>

      <section className="presentation">
        <p className="grand">{bref.texte}</p>
        <dl>{bref.reperes.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </section>

      <section className="derriere" id="coulisses">
        <div className="tete-double"><h2>{coulisses.titre}</h2><p>{coulisses.texte}</p></div>
        <CuisineCoulisses vues={coulisses.vues.map(({ liens, ...v }) => ({ ...v, liensNommes: liens.map((c) => ({ chemin: c, nom: page(c).nom })) }))} />
        <p className="mention">Sources : <Sources liste={coulisses.sources} />.</p>
      </section>

      <section className="outil" id="plans">
        <div className="tete-double"><h2>{formes.titre}</h2><p>{formes.texte}</p></div>
        <FormesCuisine formes={formes.liste} />
        <p className="mention outil-note">{formes.note}</p>
      </section>

      <section className="paris ouvrir">
        <figure>
          <Image src="/images/cuisine-vue-du-bureau.webp" alt={ouvrir.alt} width={1300} height={1950} sizes="(min-width: 900px) 47vw, 100vw" loading="lazy" quality={82} />
        </figure>
        <div className="paris-texte">
          <h2>{ouvrir.titre}</h2>
          <p className="garder-intro">{ouvrir.texte}</p>
          <dl>{ouvrir.liste.map((g) => <div key={g.nom}><dt>{g.nom}</dt><dd>{g.texte} <Link href={g.chemin}>{g.lien}</Link></dd></div>)}</dl>
        </div>
      </section>

      <Depense budget={budget} sujet="cuisine" />

      <section className="coordination" id="coordination">
        <div className="tete-double"><h2>{coordination.titre}</h2><p>{coordination.texte}</p></div>
        <ol>{coordination.temps.map((t) => <li key={t.quand}><h3>{t.quand}</h3><p>{t.texte}</p></li>)}</ol>
      </section>

      <Region chemin={chemin} />
      <Questions titre={faq.titre} liste={faq.liste} />
      <Voisines titre="Cuisine, en détail" texte="Une page par sujet, si vous savez déjà ce que vous cherchez." chemins={[...sous.map((s) => s.chemin), "/prix/renovation-cuisine/", "/prix/pose-de-cuisine/", "/conseils/amenager-petite-cuisine/", "/renovation-interieure/renovation-salle-de-bain/", "/renovation-interieure/renovation-appartement-paris/"]} />

      <section className="devis" id="devis">
        <div className="devis-tete"><h2>{devis.titre}</h2><p>{devis.texte}</p></div>
        <Devis travail="la cuisine" />
      </section>
    </>
  );
}
