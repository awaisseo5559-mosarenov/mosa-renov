import Region from "@/components/Region";
import "@/styles/region.css";
import Titre from "@/components/Titre";
import Image from "next/image";
import Link from "next/link";
import Ariane from "@/components/Ariane";
import { Depense, DevisComplet, metaPage, Presentation, Tete } from "@/components/Blocs";
import Comparer from "@/components/Comparer";
import DevisRapide from "@/components/DevisRapide";
import JsonLd from "@/components/JsonLd";
import Questions from "@/components/Questions";
import Voisines from "@/components/Voisines";
import { enfants, page } from "@/content/arborescence";
import { bref, budget, chemin, comparer, entree, faq, meta, methode, pieces, repertoire } from "@/content/interieur";
import { grapheService } from "@/lib/schema";

export const metadata = metaPage(meta, chemin);

export default function RenovationInterieure() {
  return (
    <>
      <JsonLd data={grapheService(page(chemin), { titre: meta.titre, description: meta.description, image: "/images/sejour-moulures-bleu.webp", faq: faq.liste, sousServices: enfants(chemin) })} />

      <section className="ouverture">
        <div className="ouverture-texte">
          <Ariane chemin={chemin} nom="Rénovation intérieure" />
          <h1 className={entree.titre.length > 38 ? "h1-long" : undefined}><Titre>{entree.titre}</Titre></h1>
          <p>{entree.texte}</p>
          <a className="lien" href="#comparer">Comparer les projets</a>
        </div>
        {/* Un plan d'appartement dont chaque pièce s'allume et mène à sa page. */}
        <nav className="ouverture-photo pieces" aria-label="Choisir une pièce">
          {pieces.map((p, i) => (
            <Link key={p.id} href={p.chemin} className={`pieces-${p.id}`} style={{ "--o": i } as React.CSSProperties}>
              <Image src={`/images/${p.image}.webp`} alt={p.alt} fill sizes={p.id === "sejour" ? "(max-width: 899px) 67vw, 40vw" : "(max-width: 899px) 67vw, 34vw"} preload={p.id === "sejour"} loading={p.id === "sejour" ? undefined : "eager"} quality={75} />
              <span>{p.nom}</span>
            </Link>
          ))}
        </nav>
        <DevisRapide />
      </section>

      <Presentation bref={bref} />

      <section className="outil outil--craie" id="comparer">
        <Tete titre={comparer.titre} texte={comparer.texte} />
        <Comparer lieux={comparer.lieux} />
      </section>

      <section className="repertoire" id="pages">
        <Tete titre={repertoire.titre} texte={repertoire.texte} />
        <ul>{repertoire.groupes.map((g) => {
          const sous = g.plus ? g.plus.map(page) : enfants(g.chemin);
          return (
            <li key={g.chemin}>
              <h3><Link href={g.chemin}>{g.nom}</Link></h3>
              <p>{g.texte}</p>
              <ul>{sous.map((s) => <li key={s.chemin}><Link href={s.chemin}>{s.nom}</Link></li>)}</ul>
            </li>
          );
        })}</ul>
      </section>

      <section className="coordination" id="methode">
        <Tete titre={methode.titre} texte={methode.texte} />
        <ol>{methode.liste.map((t) => <li key={t.quand}><h3>{t.quand}</h3><p>{t.texte}</p></li>)}</ol>
      </section>

      <Depense budget={budget} sujet="rénovation intérieure" />
      <Region chemin={chemin} />
      <Questions titre={faq.titre} liste={faq.liste} />
      <Voisines titre="Les métiers du chantier" texte="Vous n’avez besoin que d’un seul corps de métier ? Chacun a sa page." chemins={[...enfants("/metiers/").map((m) => m.chemin), "/conseils/"]} />
      <DevisComplet />
    </>
  );
}
