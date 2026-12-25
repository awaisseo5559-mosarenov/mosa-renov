"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { biens, travaux } from "@/content/demande";
import { site, telephoneLisible } from "@/content/site";
import { useEnvoi } from "@/lib/envoi";

export default function Devis({ travail = travaux[0], bien = biens[0] }: { travail?: (typeof travaux)[number]; bien?: (typeof biens)[number] }) {
  const { etat, message, retour, envoyer } = useEnvoi();
  const surface = useRef<HTMLInputElement>(null);
  const precision = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const recevoir = (e: Event) => { if (surface.current) surface.current.value = String((e as CustomEvent<number>).detail); };
    const noter = (e: Event) => {
      const champ = precision.current, ligne = (e as CustomEvent<string>).detail;
      if (!champ) return;
      const tete = (l: string) => l.split(" : ")[0].replace(/ \(.*/, "");
      champ.value = [...champ.value.split("\n").filter((l) => l.trim() && tete(l) !== tete(ligne)), ligne].join("\n");
    };
    addEventListener("mosa:surface", recevoir);
    addEventListener("mosa:message", noter);
    return () => {
      removeEventListener("mosa:surface", recevoir);
      removeEventListener("mosa:message", noter);
    };
  }, []);

  if (etat === "envoye") {
    return (
      <p className="devis-merci" ref={retour} tabIndex={-1} role="status">
        C’est noté, merci. Nous vous rappelons pour fixer une visite. D’ici là, rassemblez le plan de l’appartement et le règlement de copropriété si vous les avez, cela nous fera gagner du temps.
      </p>
    );
  }

  return (
    <form className="devis-form" onSubmit={envoyer}>
      <p className="phrase">
        Je voudrais rénover{" "}
        <select name="bien" aria-label="Type de bien" defaultValue={bien}>{biens.map((b) => <option key={b}>{b}</option>)}</select>{" "}
        d’environ <input ref={surface} name="surface" type="number" inputMode="numeric" min={1} max={9999} placeholder="60" aria-label="Surface en mètres carrés" className="court" />&nbsp;m²,
        code postal <input name="codePostal" type="text" inputMode="numeric" pattern="[0-9]{5}" maxLength={5} placeholder="75015" autoComplete="postal-code" aria-label="Code postal" title="Cinq chiffres, par exemple 75015" className="moyen" required />.
        Le plus important, c’est{" "}
        <select name="travaux" aria-label="Travaux souhaités" defaultValue={travail}>{travaux.map((t) => <option key={t}>{t}</option>)}</select>.
        Je m’appelle <input name="nom" type="text" autoComplete="name" maxLength={80} placeholder="prénom et nom" aria-label="Prénom et nom" className="long" required />,
        appelez-moi au <input name="telephone" type="tel" autoComplete="tel" pattern="[0-9+ .]{10,18}" placeholder="06 00 00 00 00" aria-label="Téléphone" title="Dix chiffres" className="long" required />{" "}
        ou écrivez à <input name="email" type="email" autoComplete="email" maxLength={120} placeholder="votre adresse e-mail" aria-label="E-mail, facultatif" className="long" />.
      </p>
      <label className="devis-message" htmlFor="precision">
        Une précision à ajouter ? <span>Facultatif</span>
        <textarea ref={precision} id="precision" name="message" rows={3} maxLength={2000} placeholder="Étage, ascenseur, date d’emménagement, photos à nous envoyer plus tard…" />
      </label>
      <input className="piege" type="text" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="devis-envoi">
        <button type="submit" className="bouton" disabled={etat === "envoi"}>{etat === "envoi" ? "Envoi en cours" : "Envoyer ma demande"}</button>
        {site.telephone && <a className="lien" href={`tel:${site.telephone}`}>ou appelez le {telephoneLisible(site.telephone)}</a>}
        <p className="mention">Vos coordonnées servent uniquement à répondre à cette demande. <Link href="/politique-de-confidentialite/">Confidentialité</Link></p>
      </div>
      {etat === "erreur" && <p className="erreur" role="alert">{message}</p>}
    </form>
  );
}
