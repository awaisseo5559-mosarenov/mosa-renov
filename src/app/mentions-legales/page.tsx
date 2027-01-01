import Link from "next/link";
import { metaPage } from "@/components/Blocs";
import Legal, { Info } from "@/components/Legal";
import { mentionsPretes, site, telephoneLisible } from "@/content/site";

const C = "/mentions-legales/";
export const metadata = { ...metaPage({ titre: "Mentions légales | Mosa Renov", description: "Mentions légales du site Mosa Renov, entreprise de rénovation à Paris et en Île-de-France : éditeur, directeur de la publication, hébergeur, assurance." }, C), ...(!mentionsPretes && { robots: { index: false, follow: true } }) };

export default function Page() {
  const a = site.adresse;
  return (
    <Legal chemin={C} titre="Mentions légales" maj="1er janvier 2027" chapo="Qui édite ce site, qui l’héberge, et ce que vous pouvez en faire. Ces informations sont demandées par la loi pour la confiance dans l’économie numérique.">
      <section>
        <h2>L’éditeur du site</h2>
        <dl>
          <dt>Nom commercial</dt><dd>{site.nom}</dd>
          <dt>Raison sociale</dt><dd><Info v={site.raisonSociale} /></dd>
          <dt>Forme juridique</dt><dd><Info v={site.formeJuridique} /></dd>
          <dt>Capital social</dt><dd><Info v={site.capital} /></dd>
          <dt>Siège</dt><dd><Info v={a && `${a.rue}, ${a.codePostal} ${a.ville}`} /></dd>
          <dt>SIRET</dt><dd><Info v={site.siret} /></dd>
          <dt>Immatriculation</dt><dd><Info v={site.rcs} /></dd>
          <dt>TVA intracommunautaire</dt><dd><Info v={site.tva} /></dd>
          <dt>Téléphone</dt><dd><Info v={site.telephone && telephoneLisible(site.telephone)} /></dd>
          <dt>E-mail</dt><dd>{site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <Info v={null} />}</dd>
        </dl>
      </section>
      <section>
        <h2>Le directeur de la publication</h2>
        <p><Info v={site.directeurPublication} /></p>
      </section>
      <section>
        <h2>L’hébergeur</h2>
        <dl>
          <dt>Société</dt><dd><Info v={site.hebergeur?.nom} /></dd>
          <dt>Adresse</dt><dd><Info v={site.hebergeur?.adresse} /></dd>
          {site.hebergeur?.telephone && <><dt>Téléphone</dt><dd>{site.hebergeur.telephone}</dd></>}
        </dl>
      </section>
      <section>
        <h2>L’assurance des travaux</h2>
        <p>Comme toute entreprise du bâtiment, {site.nom} est couverte par une assurance de responsabilité civile décennale pour les travaux qu’elle réalise. L’attestation est jointe à chaque devis.</p>
        <dl>
          <dt>Assureur</dt><dd><Info v={site.assuranceDecennale?.assureur} /></dd>
          <dt>Contrat</dt><dd><Info v={site.assuranceDecennale?.contrat} /></dd>
          <dt>Zone couverte</dt><dd><Info v={site.assuranceDecennale?.zone} /></dd>
        </dl>
      </section>
      <section>
        <h2>Les textes et les images</h2>
        <p>Les textes, les illustrations et les outils de ce site ont été écrits et dessinés pour {site.nom}. Vous pouvez en citer de courts passages en indiquant la source et un lien vers la page. Pour toute autre reprise, demandez-nous d’abord.</p>
        <p>Les photos de la page <Link href="/realisations/">Nos chantiers en photos</Link>, reprises dans les sections « vu sur nos chantiers », appartiennent à {site.nom}. Les autres photographies viennent de la banque d’images Unsplash et sont utilisées selon sa licence : elles illustrent des lieux et des intérieurs, ce ne sont pas nos chantiers.</p>
        <p>La carte des arrondissements est tracée à partir des données ouvertes de la Ville de Paris, sous licence <a href="https://opendatacommons.org/licenses/odbl/">ODbL</a>.</p>
      </section>
      <section>
        <h2>Les liens et les informations</h2>
        <p>Les règles citées sur ce site (copropriété, urbanisme, aides publiques) sont résumées pour vous aider à préparer un projet. Elles changent parfois : vérifiez-les avec nous, votre syndic ou votre mairie avant de vous engager. Les liens vers d’autres sites sont donnés pour information, nous ne contrôlons pas leur contenu.</p>
      </section>
      <section>
        <h2>Vos données</h2>
        <p>Ce que nous faisons des informations envoyées par le formulaire est expliqué dans notre <Link href="/politique-de-confidentialite/">politique de confidentialité</Link>.</p>
      </section>
      <section>
        <h2>Litiges et médiation</h2>
        <p>Le site est soumis au droit français. Si un désaccord sur un chantier ne trouve pas de solution avec nous, vous pouvez saisir gratuitement un médiateur de la consommation : <Info v={null} />. À défaut d’accord, les tribunaux compétents sont ceux prévus par la loi.</p>
      </section>
    </Legal>
  );
}
