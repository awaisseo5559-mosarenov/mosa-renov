import Link from "next/link";
import { metaPage } from "@/components/Blocs";
import ContactDevis from "@/components/ContactDevis";
import JsonLd from "@/components/JsonLd";
import Region from "@/components/Region";
import { page } from "@/content/arborescence";
import { site, telephoneLisible } from "@/content/site";
import { grapheContact } from "@/lib/schema";
import "@/styles/region.css";
import "@/styles/contact.css";

const C = "/contact/";
const meta = { titre: "Contact : entreprise de rénovation à Paris | Mosa Renov", description: "Contactez Mosa Renov pour une rénovation à Paris et en Île-de-France. Choisissez vos travaux, laissez vos coordonnées : visite et devis gratuits, sans engagement." };
export const metadata = metaPage(meta, C);

const suite = [
  ["Nous vous rappelons", "Quelques questions sur le projet, l’immeuble et vos dates, puis nous fixons une visite."],
  ["Nous venons voir", "La visite est gratuite. Nous regardons les murs, les réseaux, l’accès, et nous parlons de votre budget."],
  ["Vous recevez le devis", "Il est détaillé poste par poste, avec des options quand il y a un choix à faire."],
  ["Nous l’ajustons", "On retire, on remplace, on échelonne, jusqu’à ce que le devis tombe juste. Vous signez ensuite, ou pas."],
];
const liens = [
  ["/prix/", "Ce qui fait le prix", "Poste par poste, et où l’on peut alléger."],
  ["/aides-financement/", "Les aides", "Celles qui peuvent s’appliquer à votre projet."],
  ["/garanties/", "Nos garanties", "Ce qui vous protège après les travaux."],
  ["/faq/", "Vos questions", "Durées, autorisations, copropriété."],
];

export default function Page() {
  return (
    <>
      <JsonLd data={grapheContact(page(C), meta)} />
      <ContactDevis>
        <nav className="ariane" aria-label="Fil d’Ariane">
          <ol><li><Link href="/">Accueil</Link></li><li aria-current="page">Contact</li></ol>
        </nav>
        <h1>Contacter votre entreprise de rénovation</h1>
        <p>
          Cochez, laissez vos coordonnées, et nous vous rappelons pour une visite gratuite, à Paris comme dans toute l’Île-de-France.
          {site.email && <> Vous préférez écrire ? <a href={`mailto:${site.email}`}>{site.email}</a></>}
          {site.telephone && <> Ou appelez le <a href={`tel:${site.telephone}`}>{telephoneLisible(site.telephone)}</a></>}
        </p>
      </ContactDevis>
      <section className="coordination">
        <h2>Une fois la demande envoyée</h2>
        <ol>{suite.map(([t, x]) => <li key={t}><h3>{t}</h3><p>{x}</p></li>)}</ol>
      </section>
      <Region chemin={C} />
      <section className="rdv-liens" aria-labelledby="avant">
        <h2 id="avant">À lire avant notre appel</h2>
        <ul>{liens.map(([h, t, x]) => <li key={h}><Link href={h}>{t}</Link><p>{x}</p></li>)}</ul>
      </section>
    </>
  );
}
