import Region from "@/components/Region";
import "@/styles/region.css";
import Titre from "@/components/Titre";
import Image from "next/image";
import Link from "next/link";
import Ariane from "@/components/Ariane";
import { Depense, DevisComplet, ListeLiens, metaPage, PhotoOuverture, Presentation, Tete } from "@/components/Blocs";
import DevisRapide from "@/components/DevisRapide";
import EtagesHaussmann from "@/components/EtagesHaussmann";
import JsonLd from "@/components/JsonLd";
import Questions from "@/components/Questions";
import Sources from "@/components/Sources";
import Voisines from "@/components/Voisines";
import { page } from "@/content/arborescence";
import { bref, budget, chemin, cheminsVoisins, entree, etages, faq, garder, meta, passage, temps, voisines } from "@/content/haussmannien";
import { grapheService } from "@/lib/schema";

export const metadata = metaPage(meta, chemin);

export default function RenovationHaussmannien() {
  return (
    <>
      <JsonLd data={grapheService(page(chemin), { titre: meta.titre, description: meta.description, image: "/images/boiseries-cheminee-haussmannien.webp", faq: faq.liste, sousServices: cheminsVoisins.slice(0, 3).map(page) })} />

      <section className="ouverture ouverture--droite">
        <PhotoOuverture nom="boiseries-cheminee-haussmannien" alt={entree.alt} className="portes">
          {/* Les deux battants s'ouvrent sur la pièce. */}
          <div className="portes-battants" aria-hidden="true">{[0, 1].map((i) => <i key={i}><b /><b /><b /></i>)}</div>
        </PhotoOuverture>
        <div className="ouverture-texte">
          <Ariane chemin={chemin} nom="Haussmannien" />
          <h1 className={entree.titre.length > 38 ? "h1-long" : undefined}><Titre>{entree.titre}</Titre></h1>
          <p>{entree.texte}</p>
          <a className="lien" href="#budget">Voir les prix</a>
        </div>
        <DevisRapide />
      </section>

      <Presentation bref={bref} />

      <section className="derriere" id="etages">
        <Tete titre={etages.titre} texte={etages.texte} />
        <EtagesHaussmann etages={etages.liste} />
        <p className="mention">{etages.note} Source : <Sources liste={etages.sources} />.</p>
      </section>

      <section className="paris garder">
        <figure><Image src="/images/boiseries-creme-canape-cuir.webp" alt={garder.alt} width={2000} height={1500} sizes="(min-width: 900px) 70vw, 100vw" loading="lazy" quality={82} /></figure>
        <div className="paris-texte">
          <h2>{garder.titre}</h2>
          <p className="garder-intro">{garder.texte}</p>
          <ListeLiens liste={garder.liste} />
        </div>
      </section>

      <section className="passage" id="avant-apres">
        <Tete titre={passage.titre} texte={passage.texte} />
        <table>
          <caption className="sr">Rénovation d’un appartement haussmannien, avant et après</caption>
          <thead><tr><th scope="col">Pièce</th><th scope="col">Avant</th><th scope="col">Après</th></tr></thead>
          <tbody>{passage.lignes.map((l) => <tr key={l.piece}><th scope="row"><Link href={l.chemin}>{l.piece}</Link></th><td data-nom="Avant">{l.avant}</td><td data-nom="Après">{l.apres}</td></tr>)}</tbody>
        </table>
        <p className="mention">{passage.note}</p>
      </section>

      <Depense budget={budget} sujet="appartement haussmannien" />

      <section className="coordination" id="deroulement">
        <Tete titre={temps.titre} texte={temps.texte} />
        <ol>{temps.liste.map((t) => <li key={t.quand}><h3>{t.quand}</h3><p>{t.texte}</p></li>)}</ol>
      </section>

      <Region chemin={chemin} />
      <Questions titre={faq.titre} liste={faq.liste} />
      <Voisines titre={voisines.titre} texte={voisines.texte} chemins={cheminsVoisins} />
      <DevisComplet />
    </>
  );
}
