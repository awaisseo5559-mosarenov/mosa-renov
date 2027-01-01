import Link from "next/link";
import Ariane from "@/components/Ariane";
import { DevisComplet, metaPage } from "@/components/Blocs";
import { PhotoChantier } from "@/components/Chantier";
import DevisRapide from "@/components/DevisRapide";
import Galerie from "@/components/Galerie";
import JsonLd from "@/components/JsonLd";
import Region from "@/components/Region";
import { page } from "@/content/arborescence";
import { ouverture, paires, photos, type NomPhoto } from "@/content/chantiers";
import { grapheGalerie } from "@/lib/schema";
import { typo } from "@/lib/typo";
import "@/styles/region.css";

const C = "/realisations/";
const meta = { titre: "Réalisations : nos chantiers de rénovation en photos | Mosa Renov", description: "Salles de bain, carrelage, peinture, placo, plomberie : les photos de nos chantiers de rénovation, prises sur place pendant les travaux et une fois terminés." };
export const metadata = metaPage(meta, C);

const noms = Object.keys(photos) as NomPhoto[];
const ailleurs = new Set<NomPhoto>([...ouverture, ...paires.flatMap((p) => [p.avant, p.apres])]);

export default function Realisations() {
  return (
    <>
      <JsonLd data={grapheGalerie(page(C), meta, noms.map((n) => ({ url: `/images/chantiers/${n}.webp`, texte: photos[n].alt })))} />
      <section className="ouverture">
        <div className="ouverture-texte">
          <Ariane chemin={C} nom="Réalisations" />
          <h1>Nos chantiers de rénovation en photos</h1>
          <p>{typo("Ce sont nos photos, prises au téléphone entre deux étapes. On y voit les pièces finies, et aussi ce qui disparaît ensuite derrière une cloison ou sous un carrelage.")}</p>
          <a className="lien" href="#galerie">Voir toutes les photos</a>
        </div>
        <div className="ouverture-photo triptyque">
          {ouverture.map((n, i) => <div key={n} style={{ "--o": i } as React.CSSProperties}><PhotoChantier nom={n} sizes="(max-width: 899px) 34vw, 22vw" vite /></div>)}
        </div>
        <DevisRapide />
      </section>

      <section className="paires" aria-labelledby="paires">
        <div className="tete-double"><h2 id="paires">Le même endroit, pendant et après</h2><p>{typo("Une fois le mur fermé, personne ne voit plus l’isolant ni les tuyaux. C’est pourtant là que se joue la tenue des travaux.")}</p></div>
        <div className="paires-liste">
          {paires.map((p) => (
            <article key={p.titre}>
              <div className="paire">
                {([["Pendant", p.avant], ["Après", p.apres]] as const).map(([t, n]) => <figure key={n}><PhotoChantier nom={n} sizes="(max-width: 999px) 46vw, 23vw" /><figcaption>{t}</figcaption></figure>)}
              </div>
              <h3>{p.titre}</h3>
              <p>{p.texte} <Link href={photos[p.apres].chemin}>{page(photos[p.apres].chemin).nom}</Link></p>
            </article>
          ))}
        </div>
      </section>

      <section className="galerie-section" id="galerie">
        <h2>Toutes les photos, par type de travaux</h2>
        <Galerie photos={noms.filter((n) => !ailleurs.has(n)).map((n) => ({
          cle: n, famille: photos[n].famille, large: "large" in photos[n],
          vue: <figure><div><PhotoChantier nom={n} sizes="(max-width: 699px) 46vw, (max-width: 1099px) 31vw, 23vw" /></div><figcaption>{photos[n].legende} <Link href={photos[n].chemin}>{page(photos[n].chemin).nom}</Link></figcaption></figure>,
        }))} />
      </section>

      <Region chemin={C} />
      <DevisComplet />
    </>
  );
}
