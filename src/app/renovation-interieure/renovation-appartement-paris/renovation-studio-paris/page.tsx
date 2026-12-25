import Region from "@/components/Region";
import "@/styles/region.css";
import Titre from "@/components/Titre";
import Image from "next/image";
import Ariane from "@/components/Ariane";
import { Depense, DevisComplet, ListeLiens, metaPage, PhotoOuverture, Presentation, Tete } from "@/components/Blocs";
import DevisRapide from "@/components/DevisRapide";
import JsonLd from "@/components/JsonLd";
import PlanStudio from "@/components/PlanStudio";
import Questions from "@/components/Questions";
import Sources from "@/components/Sources";
import Voisines from "@/components/Voisines";
import { page } from "@/content/arborescence";
import { astuces, bref, budget, chemin, cheminsVoisins, entree, faq, louer, meta, plan } from "@/content/studio";
import { grapheService } from "@/lib/schema";

export const metadata = metaPage(meta, chemin);

export default function RenovationStudio() {
  return (
    <>
      <JsonLd data={grapheService(page(chemin), { titre: meta.titre, description: meta.description, image: "/images/studio-cuisine-banquette.webp", faq: faq.liste, sousServices: cheminsVoisins.slice(0, 5).map(page) })} />

      <section className="ouverture">
        <div className="ouverture-texte">
          <Ariane chemin={chemin} nom="Studio" />
          <h1 className={entree.titre.length > 38 ? "h1-long" : undefined}><Titre>{entree.titre}</Titre></h1>
          <p>{entree.texte}</p>
          <a className="lien" href="#plan">Voir le plan avant après</a>
        </div>
        <PhotoOuverture nom="studio-cuisine-banquette" alt={entree.alt}>
          {/* Les façades de placard s'ouvrent l'une après l'autre. */}
          <div className="facades" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <i key={i} style={{ "--o": [2, 0, 3, 1, 1, 3, 0, 2][i] } as React.CSSProperties} />)}</div>
        </PhotoOuverture>
        <DevisRapide />
      </section>

      <Presentation bref={bref} />

      <section className="derriere" id="plan">
        <Tete titre={plan.titre} texte={plan.texte} />
        <PlanStudio vues={plan.vues} />
        <p className="mention">{plan.note}</p>
      </section>

      <section className="paris paris--inverse astuces">
        <figure><Image src="/images/studio-blanc-grande-fenetre.webp" alt={astuces.alt} width={2000} height={1333} sizes="(min-width: 900px) 80vw, 130vw" loading="lazy" quality={82} /></figure>
        <div className="paris-texte">
          <h2>{astuces.titre}</h2>
          <p className="garder-intro">{astuces.texte}</p>
          <ListeLiens liste={astuces.liste} />
        </div>
      </section>

      <Depense budget={budget} sujet="studio" />

      <section className="ecarts ecarts--clair" id="louer">
        <div><h2>{louer.titre}</h2><p>{louer.texte}</p><p className="mention">Source : <Sources liste={louer.source} />. Vérifié en décembre 2026.</p></div>
        <dl>{louer.liste.map((l) => <div key={l.nom}><dt>{l.nom} <strong>{l.valeur}</strong></dt><dd>{l.texte}</dd></div>)}</dl>
      </section>

      <Region chemin={chemin} />
      <Questions titre={faq.titre} liste={faq.liste} />
      <Voisines titre="Petites surfaces, grands détails" texte="Les pages qui complètent celle-ci, et les arrondissements où les studios sont nombreux." chemins={cheminsVoisins} />
      <DevisComplet />
    </>
  );
}
