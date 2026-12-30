"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { biens, delais, majuscule, travaux } from "@/content/demande";
import { site, telephoneLisible } from "@/content/site";
import { useEnvoi } from "@/lib/envoi";

export type Selection = [string[], React.Dispatch<React.SetStateAction<string[]>>];
/** Coche ou décoche, sans perdre un choix fait juste avant. */
export const basculer = (t: string) => (l: string[]) => (l.includes(t) ? l.filter((x) => x !== t) : [...l, t]);

/**
 * La demande de devis complète : des choix à toucher, puis les coordonnées.
 * `selection` laisse un parent (le dessin de la page contact) partager les travaux cochés.
 */
export default function Devis({ travail, bien, selection }: { travail?: (typeof travaux)[number]; bien?: (typeof biens)[number]; selection?: Selection }) {
  const { etat, message, retour, envoyer } = useEnvoi();
  const interne = useState<string[]>(travail && travail !== "autre chose" ? [travail] : []);
  const [choisis, choisir] = selection ?? interne;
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
      <fieldset>
        <legend>Vous rénovez</legend>
        <div className="pastilles">
          {biens.map((b) => <label key={b}><input type="radio" name="bien" value={b} defaultChecked={b === bien} /><span>{majuscule(b)}</span></label>)}
        </div>
      </fieldset>
      <fieldset>
        <legend>Les travaux <small>Plusieurs choix possibles</small></legend>
        <div className="pastilles pastilles--multi">
          {travaux.map((t) => (
            <label key={t}>
              <input type="checkbox" name="travaux" value={t} checked={choisis.includes(t)} onChange={() => choisir(basculer(t))} />
              <span>{majuscule(t)}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Pour quand ?</legend>
        <div className="pastilles">
          {delais.map((d) => <label key={d}><input type="radio" name="delai" value={d} /><span>{majuscule(d)}</span></label>)}
        </div>
      </fieldset>
      <div className="devis-champs">
        <label className="devis-lieu">Code postal et ville
          <input name="codePostal" type="text" pattern="[^0-9]*[0-9]{5}[^0-9]*" maxLength={60} placeholder="75015 Paris" autoComplete="postal-code" title="Un code postal à cinq chiffres et la ville, par exemple 75015 Paris" required />
        </label>
        <label className="devis-surface">Surface en m²
          <input ref={surface} name="surface" type="number" inputMode="numeric" min={1} max={9999} placeholder="60" />
        </label>
        <label>Nom
          <input name="nom" type="text" autoComplete="name" maxLength={80} placeholder="Prénom et nom" required />
        </label>
        <label>Téléphone
          <input name="telephone" type="tel" autoComplete="tel" pattern="[0-9+ .]{10,18}" placeholder="06 00 00 00 00" title="Dix chiffres" required />
        </label>
        <label>E-mail
          <input name="email" type="email" autoComplete="email" maxLength={120} placeholder="vous@exemple.fr" required />
        </label>
        <label className="devis-message">Une précision à ajouter ? <small>Facultatif</small>
          <textarea ref={precision} name="message" rows={3} maxLength={2000} placeholder="Étage, ascenseur, budget, ce qui vous gêne aujourd’hui" />
        </label>
      </div>
      <input className="piege" type="text" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="devis-envoi">
        <button type="submit" className="bouton" disabled={etat === "envoi"}>{etat === "envoi" ? "Envoi en cours" : "Demander mon devis gratuit"}</button>
        {site.telephone && <a className="lien" href={`tel:${site.telephone}`}>ou appelez le {telephoneLisible(site.telephone)}</a>}
        <p className="mention">Vos coordonnées servent uniquement à répondre à cette demande. <Link href="/politique-de-confidentialite/">Confidentialité</Link></p>
      </div>
      {etat === "erreur" && <p className="erreur" role="alert">{message}</p>}
    </form>
  );
}
