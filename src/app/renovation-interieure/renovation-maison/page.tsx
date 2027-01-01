import Region from "@/components/Region";
import "@/styles/region.css";
import Titre from "@/components/Titre";
import Image from "next/image";
import Ariane from "@/components/Ariane";
import { Depense, DevisComplet, ListeLiens, metaPage, PhotoOuverture, Presentation, TableAccords, Tete } from "@/components/Blocs";
import VuSurChantier from "@/components/Chantier";
import DevisRapide from "@/components/DevisRapide";
import FacadesMaison from "@/components/FacadesMaison";
import JsonLd from "@/components/JsonLd";
import MaisonEtapes from "@/components/MaisonEtapes";
import Questions from "@/components/Questions";
import Sources from "@/components/Sources";
import Voisines from "@/components/Voisines";
import { page } from "@/content/arborescence";
import { aides, ancienne, bref, budget, chemin, cheminsVoisins, entree, epoques, faq, mairie, meta, ordre } from "@/content/maison";
import { grapheService } from "@/lib/schema";

export const metadata = metaPage(meta, chemin);

export default function RenovationMaison() {
  return (
    <>
      <JsonLd data={grapheService(page(chemin), { titre: meta.titre, description: meta.description, image: "/images/maison-brique-extension-vitree.webp", faq: faq.liste, sousServices: cheminsVoisins.slice(0, 5).map(page) })} />

      <section className="ouverture ouverture--droite">
        {/* La photo apparaît dans une silhouette de maison qui grandit. */}
        <PhotoOuverture nom="maison-brique-extension-vitree" alt={entree.alt} ratio={1679 / 2600} className="silhouette" />
        <div className="ouverture-texte">
          <Ariane chemin={chemin} nom="Maison" />
          <h1 className="h1-long"><Titre>{entree.titre}</Titre></h1>
          <p>{entree.texte}</p>
          <a className="lien" href="#ordre">Par quoi commencer ?</a>
        </div>
        <DevisRapide />
      </section>

      <Presentation bref={bref} />
      <VuSurChantier chemin={chemin} />

      <section className="coupe" id="ordre">
        <div className="coupe-tete"><h2>{ordre.titre}</h2><p>{ordre.texte}</p></div>
        <MaisonEtapes etapes={ordre.etapes.map(({ liens, ...e }) => ({ ...e, liensNommes: liens.map((c) => ({ chemin: c, nom: page(c).nom })) }))} />
        <p className="mention coupe-note">{ordre.note}<Sources liste={ordre.sources} />.</p>
      </section>

      <section className="epoques" id="epoque">
        <Tete titre={epoques.titre} texte={epoques.texte} />
        <ul>{epoques.liste.map((e) => (
          <li key={e.id}><FacadesMaison id={e.id} /><h3>{e.nom}</h3><p className="epoques-quand">{e.quand}</p><p>{e.texte}</p><p className="epoques-debut"><span>On commence par</span> {e.debut.toLowerCase()}</p></li>
        ))}</ul>
      </section>

      <section className="paris garder">
        <figure><Image src="/images/maison-ancienne-murs-pierre.webp" alt={ancienne.alt} width={2000} height={1334} sizes="(min-width: 900px) 80vw, 130vw" loading="lazy" quality={82} /></figure>
        <div className="paris-texte">
          <h2>{ancienne.titre}</h2>
          <p className="garder-intro">{ancienne.texte}</p>
          <ListeLiens liste={ancienne.liste} />
        </div>
      </section>

      <Depense budget={budget} sujet="maison" />

      <section className="accords" id="permis">
        <Tete titre={mairie.titre} texte={mairie.texte} />
        <TableAccords lignes={mairie.lignes} legende="Autorisations d’urbanisme pour rénover une maison" />
        <p className="mention accords-pied">Sources : <Sources liste={mairie.sources} />. Vérifié en décembre 2026.</p>
      </section>

      <section className="coordination tva aides" id="aides">
        <Tete titre={aides.titre} texte={aides.texte} />
        <ol>{aides.taux.map((t) => <li key={t.v}><strong>{t.v}</strong><h3>{t.nom}</h3><p>{t.texte}</p></li>)}</ol>
        <p className="mention">{aides.note}<Sources liste={aides.sources} />.</p>
      </section>

      <Region chemin={chemin} />
      <Questions titre={faq.titre} liste={faq.liste} />
      <Voisines titre="Autour de votre maison" texte="Le dehors, les mètres carrés en plus, et les départements où nous travaillons." chemins={cheminsVoisins} />
      <DevisComplet />
    </>
  );
}
