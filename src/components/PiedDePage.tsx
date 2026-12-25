import Link from "next/link";
import { enfants, page } from "@/content/arborescence";
import { site, telephoneLisible } from "@/content/site";
import BoutonAnim from "./BoutonAnim";

const blocs = ["/renovation-interieure/", "/metiers/", "/renovation-exterieure/", "/extension-maison/"];
const departements = enfants("/zones-intervention/");
const projet = ["/devis-gratuit/", "/aides-financement/", "/garanties/", "/prix/", "/conseils/", "/faq/", "/contact/"];

export default function PiedDePage() {
  return (
    <footer className="pied">
      <div className="pied-liens">
        {blocs.map((b) => (
          <nav key={b} aria-label={page(b).nom}>
            <h2><Link href={b}>{page(b).nom}</Link></h2>
            <ul>{enfants(b).map((p) => <li key={p.chemin}><Link href={p.chemin}>{p.nom}</Link></li>)}</ul>
          </nav>
        ))}
        <nav aria-label="Votre projet">
          <h2>Votre projet</h2>
          <ul>{projet.map((c) => <li key={c}><Link href={c}>{page(c).nom}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Zones d’intervention">
          <h2><Link href="/zones-intervention/">Zones</Link></h2>
          <ul>{departements.map((p) => <li key={p.chemin}><Link href={p.chemin}>{p.nom}</Link></li>)}</ul>
        </nav>
      </div>
      <p className="pied-nom" aria-hidden="true">Mosa Renov</p>
      <div className="pied-bas">
        <p>© {new Date().getFullYear()} {site.nom}{site.siret && `, SIRET ${site.siret}`}</p>
        {site.adresse && <p>{site.adresse.rue}, {site.adresse.codePostal} {site.adresse.ville}</p>}
        {site.telephone && <a href={`tel:${site.telephone}`}>{telephoneLisible(site.telephone)}</a>}
        {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
        <Link href="/mentions-legales/">Mentions légales</Link>
        <Link href="/politique-de-confidentialite/">Confidentialité</Link>
        <BoutonAnim className="pied-anim" />
        <p className="credits">Carte : Ville de Paris, licence ODbL. Photos d’illustration : Unsplash.</p>
      </div>
    </footer>
  );
}
