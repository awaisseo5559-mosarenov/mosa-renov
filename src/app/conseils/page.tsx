import Image from "next/image";
import Link from "next/link";
import Ariane from "@/components/Ariane";
import { DevisComplet, metaPage, PhotoOuverture, Presentation } from "@/components/Blocs";
import DevisRapide from "@/components/DevisRapide";
import JsonLd from "@/components/JsonLd";
import Questions from "@/components/Questions";
import Titre from "@/components/Titre";
import Voisines from "@/components/Voisines";
import { enfants, page } from "@/content/arborescence";
import { accueilConseils as c, articles } from "@/content/conseils";
import { grapheGuide } from "@/lib/schema";
import "@/styles/banc.css";
import "@/styles/voiles-conseils.css";
import "@/styles/conseils.css";

export const metadata = metaPage(c.meta, c.chemin);

const lignes = ["46%", "72%", "64%", "76%", "58%", "38%"];

export default function Conseils() {
  return (
    <>
      <JsonLd data={grapheGuide(page(c.chemin), { titre: c.meta.titre, description: c.meta.description, faq: c.faq, guides: enfants(c.chemin) })} />
      <section className="ouverture">
        <div className="ouverture-texte">
          <Ariane chemin={c.chemin} nom="Conseils" />
          <h1 className="h1-long"><Titre>{c.titre}</Titre></h1>
          <p>{c.texte}</p>
          <a className="lien" href="#sujets">Voir les sujets</a>
        </div>
        <PhotoOuverture nom={c.photo} alt={c.alt}><div className="voile v-cahier" aria-hidden="true">{lignes.map((w, i) => <i key={i} style={{ "--i": i, "--w": w } as React.CSSProperties} />)}</div></PhotoOuverture>
        <DevisRapide travail="la rénovation complète" />
      </section>
      <section className="numeros" id="sujets">
        <div className="tete-double"><h2>{c.liste}</h2><p>{c.listeTexte}</p></div>
        <ul>
          {articles.map((a) => (
            <li key={a.chemin}>
              <Link href={a.chemin}>
                <figure><Image src={`/images/${a.photo[0]}-m.webp`} alt={a.photo[1]} width={1600} height={1067} sizes="(min-width: 1100px) 30vw, (min-width: 640px) 46vw, 92vw" loading="lazy" /></figure>
                <h3>{a.h1}</h3>
                <p>{a.resume}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Presentation bref={c.bref} />
      <Questions titre="Pour se lancer" liste={c.faq} />
      <Voisines titre="Passer au projet" texte="Nos pages par type de travaux." chemins={c.suite} />
      <DevisComplet travail="la rénovation complète" />
    </>
  );
}
