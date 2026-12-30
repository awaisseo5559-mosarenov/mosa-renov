"use client";

import Link from "next/link";
import { travaux } from "@/content/demande";
import { site, telephoneLisible } from "@/content/site";
import { useEnvoi } from "@/lib/envoi";

/**
 * La demande de devis courte (chantier, lieu, coordonnées, projet), posée au pied de l'ouverture de chaque page.
 * `travail` présélectionne le chantier dont parle la page.
 */
export default function DevisRapide({ travail = travaux[0] }: { travail?: (typeof travaux)[number] }) {
  const { etat, message, retour, envoyer } = useEnvoi();

  return (
    <section className="rapide" id="devis-rapide" aria-labelledby="rapide-titre">
      {etat === "envoye" ? (
        <p className="rapide-merci" ref={retour} tabIndex={-1} role="status">
          C’est noté, merci. Nous vous rappelons pour parler du chantier et fixer une visite.
        </p>
      ) : (
        <form onSubmit={envoyer}>
          <div className="rapide-tete">
            <h2 id="rapide-titre">Votre devis gratuit</h2>
            <p>Gratuit et sans engagement</p>
          </div>
          <label className="rapide-travaux">À rénover
            <select name="travaux" defaultValue={travail}>{travaux.map((t) => <option key={t} value={t}>{t[0].toUpperCase() + t.slice(1)}</option>)}</select>
          </label>
          <label className="rapide-cp">Code postal et ville
            <input name="codePostal" type="text" pattern="[^0-9]*[0-9]{5}[^0-9]*" maxLength={60} placeholder="75015 Paris" autoComplete="postal-code" title="Un code postal à cinq chiffres et la ville, par exemple 75015 Paris" required />
          </label>
          <label className="rapide-nom">Nom
            <input name="nom" type="text" autoComplete="name" maxLength={80} placeholder="Prénom et nom" required />
          </label>
          <label className="rapide-tel">Téléphone
            <input name="telephone" type="tel" autoComplete="tel" pattern="[0-9+ .]{10,18}" placeholder="06 00 00 00 00" title="Dix chiffres" required />
          </label>
          <label className="rapide-mail">E-mail
            <input name="email" type="email" autoComplete="email" maxLength={120} placeholder="Pour recevoir votre devis" required />
          </label>
          <label className="rapide-projet">Votre projet en quelques mots
            <input name="message" type="text" maxLength={600} placeholder="Surface, étage, date souhaitée (facultatif)" />
          </label>
          <input className="piege" type="text" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" className="bouton" disabled={etat === "envoi"}>{etat === "envoi" ? "Envoi en cours" : "Demander mon devis"}</button>
          <p className="rapide-pied">
            {etat === "erreur" ? <strong role="alert">{message}</strong> : <>À Paris et dans toute l’Île-de-France. Vos coordonnées servent uniquement à vous répondre. <Link href="/politique-de-confidentialite/">Confidentialité</Link></>}
            {site.telephone && <a href={`tel:${site.telephone}`}>Ou appelez le {telephoneLisible(site.telephone)}</a>}
          </p>
        </form>
      )}
    </section>
  );
}
