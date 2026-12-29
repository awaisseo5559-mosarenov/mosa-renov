import Link from "next/link";
import { DevisComplet, metaPage } from "@/components/Blocs";
import Legal from "@/components/Legal";
import { enfants, page } from "@/content/arborescence";
import { site, telephoneLisible } from "@/content/site";
import { grapheContact } from "@/lib/schema";

const C = "/contact/";
const meta = { titre: "Contact : entreprise de rénovation à Paris | Mosa Renov", description: "Contactez Mosa Renov pour une rénovation à Paris et en Île-de-France : une question, un projet ou un devis à relire. Nous vous rappelons pour une visite gratuite." };
export const metadata = metaPage(meta, C);

const departements = enfants("/zones-intervention/");

export default function Page() {
  return (
    <Legal chemin={C} schema={grapheContact(page(C), meta)} classe="legal--contact" titre="Contacter votre entreprise de rénovation" apres={<DevisComplet />}
      chapo={`Une rénovation à prévoir, une question, un devis d’une autre entreprise à relire : laissez-nous un mot dans le formulaire en bas de page${site.telephone ? " ou appelez" : ""}. Nous vous rappelons pour fixer une visite, à Paris comme dans toute l’Île-de-France.`}>
      <section>
        <h2>Nous joindre</h2>
        <dl>
          {site.telephone && <><dt>Téléphone</dt><dd><a href={`tel:${site.telephone}`}>{telephoneLisible(site.telephone)}</a></dd></>}
          {site.email && <><dt>E-mail</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></>}
          {site.adresse && <><dt>Adresse</dt><dd>{`${site.adresse.rue}, ${site.adresse.codePostal} ${site.adresse.ville}`}</dd></>}
          <dt>{site.telephone ? "Le plus simple" : "Par écrit"}</dt><dd>Le formulaire en bas de cette page : quelques lignes, et nous vous rappelons.</dd>
        </dl>
      </section>
      <section>
        <h2>Ce qui se passe ensuite</h2>
        <ul>
          <li>Nous vous rappelons pour comprendre le projet et fixer une visite.</li>
          <li>La visite est gratuite : nous regardons le logement, l’immeuble, l’accès, et nous parlons de votre budget.</li>
          <li>Vous recevez un devis poste par poste, que nous ajustons avec vous jusqu’à ce qu’il tombe juste. <Link href="/devis-gratuit/">Comment se passe le devis</Link></li>
        </ul>
      </section>
      <section>
        <h2>Où nous intervenons</h2>
        <p>Dans les vingt arrondissements de Paris et dans tous les départements d’Île-de-France :</p>
        <ul className="contact-zones">{departements.map((p) => <li key={p.chemin}><Link href={p.chemin}>{p.nom}</Link></li>)}</ul>
      </section>
      <section>
        <h2>Avant d’appeler</h2>
        <ul>
          <li><Link href="/faq/">Les questions fréquentes</Link>, du devis aux garanties</li>
          <li><Link href="/aides-financement/">Les aides</Link> qui peuvent s’appliquer à votre projet</li>
          <li><Link href="/garanties/">Nos garanties</Link> après les travaux</li>
          <li><Link href="/prix/">Nos repères de prix</Link>, poste par poste</li>
        </ul>
      </section>
    </Legal>
  );
}
