import Region from "@/components/Region";
import "@/styles/region.css";
import Titre from "@/components/Titre";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { preload } from "react-dom";
import Ariane from "@/components/Ariane";
import { Depense } from "@/components/Blocs";
import Devis from "@/components/Devis";
import VuSurChantier from "@/components/Chantier";
import DevisRapide from "@/components/DevisRapide";
import DoucheCouches from "@/components/DoucheCouches";
import JsonLd from "@/components/JsonLd";
import PlanBain from "@/components/PlanBain";
import Questions from "@/components/Questions";
import Sources from "@/components/Sources";
import Voisines from "@/components/Voisines";
import VolumesBain from "@/components/VolumesBain";
import { devis } from "@/content/accueil";
import { enfants, page } from "@/content/arborescence";
import { agenda, bref, budget, chemin, choisir, couches, entree, faq, meta, plan, volumes } from "@/content/salle-de-bain";
import { grapheService } from "@/lib/schema";

const PHOTO = "/images/salle-de-bain-marbre-paris";
const SRCSET = `${PHOTO}-s.webp 900w, ${PHOTO}-m.webp 1600w, ${PHOTO}.webp 2600w`;
const SIZES = "(max-width: 899px) 100vw, 64vw";
const JOURS = ["Lun", "Mar", "Mer", "Jeu", "Ven"];
const COLS = 8, RANGS = 6;

export const metadata: Metadata = {
  title: meta.titre,
  description: meta.description,
  alternates: { canonical: chemin },
  openGraph: { title: meta.titre, description: meta.description, url: chemin, siteName: "Mosa Renov", locale: "fr_FR", type: "website" },
};

export default function RenovationSalleDeBain() {
  preload(`${PHOTO}-m.webp`, { as: "image", type: "image/webp", fetchPriority: "high", imageSrcSet: SRCSET, imageSizes: SIZES });
  const sous = enfants(chemin);
  return (
    <>
      <JsonLd data={grapheService(page(chemin), { titre: meta.titre, description: meta.description, image: `${PHOTO}.webp`, faq: faq.liste, sousServices: sous })} />

      <section className="ouverture pose">
        <div className="ouverture-texte">
          <Ariane chemin={chemin} nom="Salle de bain" />
          <h1 className={entree.titre.length > 38 ? "h1-long" : undefined}><Titre>{entree.titre}</Titre></h1>
          <p>{entree.texte}</p>
          <a className="lien" href="#budget">Parler budget</a>
        </div>
        <div className="ouverture-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${PHOTO}-m.webp`} srcSet={SRCSET} sizes={SIZES} width={2600} height={1733} alt={entree.alt} fetchPriority="high" />
          {/* La photo se découvre carreau par carreau, dans l'ordre où un carreleur les pose. */}
          <div className="pose-carreaux" aria-hidden="true">
            {Array.from({ length: COLS * RANGS }, (_, i) => <i key={i} style={{ "--o": (RANGS - 1 - Math.floor(i / COLS)) * 1.6 + (i % COLS) * 0.9 } as React.CSSProperties} />)}
          </div>
        </div>
        <DevisRapide travail="la salle de bain" />
      </section>

      <section className="presentation">
        <p className="grand">{bref.texte}</p>
        <dl>{bref.reperes.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </section>

      <VuSurChantier chemin={chemin} />

      <section className="coupe" id="etancheite">
        <div className="coupe-tete"><h2>{couches.titre}</h2><p>{couches.texte}</p></div>
        <DoucheCouches etapes={couches.etapes.map(({ liens, ...e }) => ({ ...e, liensNommes: liens.map((c) => ({ chemin: c, nom: page(c).nom })) }))} />
      </section>

      <section className="outil" id="plan">
        <div className="tete-double"><h2>{plan.titre}</h2><p>{plan.texte}</p></div>
        <PlanBain />
        <p className="mention outil-note">{plan.note}</p>
      </section>

      <section className="paris paris--inverse choisir">
        <figure>
          <Image src="/images/douche-plain-pied-laiton.webp" alt={choisir.alt} width={1300} height={1860} sizes="(min-width: 900px) 47vw, 100vw" loading="lazy" quality={82} />
        </figure>
        <div className="paris-texte">
          <h2>{choisir.titre}</h2>
          <dl>{choisir.liste.map((g) => <div key={g.nom}><dt>{g.nom}</dt><dd>{g.texte} <Link href={g.chemin}>{g.lien}</Link></dd></div>)}</dl>
        </div>
      </section>

      <Depense budget={budget} sujet="salle de bain" />

      <section className="agenda" id="planning">
        <div className="tete-double"><h2>{agenda.titre}</h2><p>{agenda.texte}</p></div>
        <ol className="agenda-grille">
          {agenda.semaines.map((s, i) => (
            <li key={i}>
              <h3>Semaine {i + 1}</h3>
              <ol>{s.map((j, k) => <li key={k} className={j.e}><span>{JOURS[k]}</span><p>{j.t}</p>{j.e && <em>{agenda.legende[j.e]}</em>}</li>)}</ol>
            </li>
          ))}
        </ol>
      </section>

      <section className="volumes" id="electricite">
        <VolumesBain />
        <div>
          <h2>{volumes.titre}</h2>
          <p>{volumes.texte}</p>
          <dl>{volumes.liste.map((v) => <div key={v.id} className={`vol-${v.id}`}><dt>{v.nom}</dt><dd>{v.texte}</dd></div>)}</dl>
          <p className="mention"><Link href="/metiers/electricite/mise-aux-normes-electrique/">La mise aux normes électrique</Link>. Sources : <Sources liste={volumes.sources} />.</p>
        </div>
      </section>

      <Region chemin={chemin} />
      <Questions titre={faq.titre} liste={faq.liste} />
      <Voisines titre="Salle de bain, en détail" texte="Une page par sujet, si vous savez déjà ce que vous cherchez." chemins={[...sous.map((s) => s.chemin), "/prix/renovation-salle-de-bain/", "/devis-gratuit/salle-de-bain/", "/renovation-interieure/renovation-cuisine/", "/renovation-interieure/renovation-appartement-paris/"]} />

      <section className="devis" id="devis">
        <div className="devis-tete"><h2>{devis.titre}</h2><p>{devis.texte}</p></div>
        <Devis travail="la salle de bain" />
      </section>
    </>
  );
}
