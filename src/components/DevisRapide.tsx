"use client";

import Link from "next/link";
import { useState } from "react";
import { travaux } from "@/content/demande";
import { site, telephoneLisible } from "@/content/site";
import { useEnvoi } from "@/lib/envoi";

/**
 * La demande en quatre champs, posée au pied de l'ouverture de chaque page.
 * `travail` présélectionne le chantier dont parle la page.
 */
export default function DevisRapide({ travail = travaux[0] }: { travail?: (typeof travaux)[number] }) {
  const { etat, message, retour, envoyer } = useEnvoi();
  const [question, setQuestion] = useState(false);

  return (
    <section className="rapide" id="devis-rapide" aria-labelledby="rapide-titre">
      {etat === "envoye" ? (
        <p className="rapide-merci" ref={retour} tabIndex={-1} role="status">
          {question ? "Votre question est bien arrivée, merci. Nous vous répondons personnellement." : "C’est noté, merci. Nous vous rappelons pour parler du chantier et fixer une visite."}
        </p>
      ) : (
        <form onSubmit={envoyer} className={question ? "rapide-question" : undefined}>
          <input type="hidden" name="demande" value={question ? "question" : "devis"} />
          <div className="rapide-tete">
            <h2 id="rapide-titre" key={question ? "q" : "d"}>{question ? "Posez votre question" : "Votre devis gratuit"}</h2>
            <button type="button" aria-pressed={question} onClick={() => setQuestion(!question)} key={question ? "vers-devis" : "vers-question"}>
              {question ? "Demander plutôt un devis" : "Juste une question ?"}
            </button>
          </div>
          {question ? (
            <label className="rapide-large">Votre question
              <input key="message" name="message" type="text" maxLength={600} placeholder="Peut-on ouvrir ce mur ?" required />
            </label>
          ) : (
            <>
              <label className="rapide-travaux">À rénover
                <select key="travaux" name="travaux" defaultValue={travail}>{travaux.map((t) => <option key={t} value={t}>{t[0].toUpperCase() + t.slice(1)}</option>)}</select>
              </label>
              <label className="rapide-cp">Code postal
                <input key="cp" name="codePostal" type="text" inputMode="numeric" pattern="[0-9]{5}" maxLength={5} placeholder="75015" autoComplete="postal-code" title="Cinq chiffres, par exemple 75015" required />
              </label>
            </>
          )}
          <label className="rapide-nom">Nom
            <input name="nom" type="text" autoComplete="name" maxLength={80} placeholder="Prénom et nom" required />
          </label>
          {question ? (
            <label className="rapide-tel">Téléphone ou e-mail
              <input key="contact" name="contact" type="text" maxLength={120} placeholder="Pour vous répondre" required />
            </label>
          ) : (
            <label className="rapide-tel">Téléphone
              <input key="tel" name="telephone" type="tel" autoComplete="tel" pattern="[0-9+ .]{10,18}" placeholder="06 00 00 00 00" title="Dix chiffres" required />
            </label>
          )}
          <input className="piege" type="text" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" className="bouton" disabled={etat === "envoi"} key={etat === "envoi" ? "e" : question ? "q" : "d"}>
            {etat === "envoi" ? "Envoi en cours" : question ? "Envoyer" : "Être rappelé"}
          </button>
          <p className="rapide-pied">
            {etat === "erreur" ? <strong role="alert">{message}</strong> : <>Sans engagement, à Paris et dans toute l’Île-de-France. Vos coordonnées servent uniquement à vous répondre. <Link href="/politique-de-confidentialite/">Confidentialité</Link></>}
            {site.telephone && <a href={`tel:${site.telephone}`}>Ou appelez le {telephoneLisible(site.telephone)}</a>}
          </p>
        </form>
      )}
    </section>
  );
}
