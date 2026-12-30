import Link from "next/link";
import { metaPage } from "@/components/Blocs";
import Legal, { Info } from "@/components/Legal";
import { site } from "@/content/site";

const C = "/politique-de-confidentialite/";
export const metadata = metaPage({ titre: "Politique de confidentialité | Mosa Renov", description: "Ce que Mosa Renov fait des informations envoyées par le formulaire de devis : usage, durée de conservation, destinataires, cookies et vos droits." }, C);

export default function Page() {
  const contact = site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <Info v={null} />;
  return (
    <Legal chemin={C} titre="Vos données, en clair" maj="17 décembre 2026" chapo="Quand vous nous écrivez, vous nous confiez votre nom et de quoi vous rappeler. Voici ce que nous en faisons, et ce que nous n’en faisons pas.">
      <section>
        <h2>Qui est responsable de vos données</h2>
        <p>{site.nom} (<Info v={site.raisonSociale} />), dont l’adresse et le numéro d’immatriculation figurent dans les <Link href="/mentions-legales/">mentions légales</Link>. Pour toute question sur vos données : {contact}.</p>
      </section>
      <section>
        <h2>Ce que nous recevons</h2>
        <p>Seulement ce que vous écrivez dans le formulaire de devis :</p>
        <ul>
          <li>votre nom, votre téléphone et votre adresse e-mail ;</li>
          <li>le code postal et la ville du chantier, le type de bien, la surface, les travaux envisagés et la date souhaitée ;</li>
          <li>votre message, et le résultat d’un outil du site si vous choisissez de le joindre ;</li>
          <li>la page depuis laquelle vous avez écrit, pour savoir de quel projet vous parlez.</li>
        </ul>
        <p>Pour bloquer les envois automatiques, l’adresse IP de l’envoi est gardée quelques minutes en mémoire, puis effacée. Elle n’est jamais rattachée à votre demande.</p>
      </section>
      <section>
        <h2>Pourquoi, et sur quelle base</h2>
        <p>Pour vous répondre, préparer la visite et établir le devis que vous demandez. C’est la base légale des « mesures précontractuelles prises à votre demande » prévue par le règlement général sur la protection des données (article 6.1.b). Si un contrat est signé, les données servent ensuite à le réaliser, puis à respecter nos obligations comptables et d’assurance.</p>
        <p>Nous ne vous inscrivons à aucune lettre d’information et nous ne vendons, ne louons ni n’échangeons vos coordonnées.</p>
      </section>
      <section>
        <h2>Qui les voit</h2>
        <ul>
          <li>l’équipe de {site.nom} qui suit votre projet ;</li>
          <li>le service qui achemine les e-mails du formulaire jusqu’à nous, et l’hébergeur du site, qui n’agissent que pour notre compte ;</li>
          <li>si vous signez, les artisans et partenaires qui interviennent sur votre chantier, pour le strict nécessaire (adresse, accès, téléphone).</li>
        </ul>
        <p>Certains de ces prestataires peuvent être établis hors de l’Union européenne. Dans ce cas, le transfert est encadré par les garanties prévues par le règlement, comme les clauses contractuelles types de la Commission européenne.</p>
      </section>
      <section>
        <h2>Combien de temps</h2>
        <ul>
          <li>une demande sans suite : trois ans après notre dernier échange, puis elle est effacée ;</li>
          <li>un chantier réalisé : la durée des garanties légales, dix ans pour la garantie décennale, et dix ans pour les pièces comptables.</li>
        </ul>
      </section>
      <section>
        <h2>Cookies et mesure d’audience</h2>
        <p>Ce site ne dépose aucun cookie publicitaire ni de mesure d’audience, et n’affiche pas de bandeau pour cette raison. Il garde seulement dans votre navigateur votre choix d’activer ou non les animations, pour ne pas vous le redemander. Ce réglage ne sort jamais de votre appareil.</p>
      </section>
      <section>
        <h2>Vos droits</h2>
        <p>Vous pouvez à tout moment consulter vos données, les corriger, les faire effacer, en limiter l’usage, vous opposer à leur traitement ou les récupérer dans un format lisible. Écrivez-nous à {contact} : nous répondons sous un mois au plus.</p>
        <p>Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL, la Commission nationale de l’informatique et des libertés, sur cnil.fr.</p>
      </section>
    </Legal>
  );
}
