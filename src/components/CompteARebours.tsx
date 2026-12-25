"use client";

import { useState } from "react";
import Joindre from "@/components/Joindre";
import { Choix, Curseur } from "@/components/Reglages";

const ampleurs = [{ id: "leger", nom: "Peinture et mobilier" }, { id: "interieur", nom: "Tout l’intérieur" }, { id: "vitrine", nom: "L’intérieur et la vitrine" }] as const;

/** Le planning à l'envers : des semaines qui restent jusqu'à l'ouverture. */
export default function CompteARebours() {
  const [a, setA] = useState<(typeof ampleurs)[number]["id"]>("interieur");
  const [m2, setM2] = useState(80);
  const [reste, setReste] = useState(7);
  const chantier = a === "leger" ? Math.ceil(1.5 + m2 / 60) : Math.min(10, Math.ceil(3 + m2 / 45) + (a === "vitrine" ? 1 : 0));
  const plan = a === "leger" ? 2 : 4, dossier = a === "leger" ? 0 : 17;
  const total = plan + dossier + chantier + 1, dispo = Math.round(reste * 4.33), marge = dispo - total, echelle = Math.max(total, dispo);
  const barres = [
    { id: "plan", nom: "Plan et devis", s: 0, d: plan }, { id: "dossier", nom: "Instruction en mairie", s: plan, d: dossier },
    { id: "commande", nom: "Commandes et fabrication", s: plan, d: a === "leger" ? 2 : Math.max(6, dossier - 5) }, { id: "chantier", nom: "Chantier", s: plan + dossier, d: chantier }, { id: "fin", nom: "Installation et stock", s: total - 1, d: 1 },
  ].filter((b) => b.d);
  const semaines = (n: number) => `${n} semaine${n > 1 ? "s" : ""}`;
  const verdict = marge >= 3 ? ["Oui, tranquillement", `Il reste ${semaines(marge)} de marge. Signez le plan dans le mois et tout suit.`] : marge >= 0 ? ["Oui, si l’on commence maintenant", marge ? `${semaines(marge)} de marge seulement. Les choix se font cette semaine.` : "Aucune marge. Les choix se font cette semaine."] : a === "leger" ? ["Trop court", `Il manque ${semaines(-marge)}. On peut ouvrir une moitié, puis l’autre.`] : ["Trop court en l’état", `Il manque ${semaines(-marge)}. On peut ouvrir d’abord avec un simple rafraîchissement, sans autorisation, et faire le reste ensuite.`];
  return (
    <div className="rebours">
      <form onSubmit={(e) => e.preventDefault()}>
        <Choix legende="Ce que je change" options={ampleurs} valeur={a} choisir={setA} />
        <Curseur nom="Surface de la boutique" valeur={m2} min={20} max={300} pas={10} affiche={`${m2} m²`} changer={setM2} />
        <Curseur nom="J’ouvre dans" valeur={reste} min={1} max={12} affiche={`${reste} mois`} changer={setReste} />
      </form>
      <div className="rebours-vue">
        <ul>{barres.map((b) => <li key={b.id} className={`rb-${b.id}`}><span>{b.nom}</span><b>{semaines(b.d)}</b><i style={{ "--s": b.s / echelle, "--d": b.d / echelle } as React.CSSProperties} /></li>)}</ul>
        <div className="rebours-axe" aria-hidden="true"><i style={{ "--s": dispo / echelle } as React.CSSProperties} className={dispo / echelle > 0.8 ? "a-gauche" : undefined}><span>Ouverture voulue</span></i></div>
      </div>
      <div className="pb-verdict" aria-live="polite"><strong key={verdict[0]}>{verdict[0]}</strong><p key={verdict[1]}>{verdict[1]}</p><Joindre surface={m2} message={`Boutique de ${m2} m², ${ampleurs.find((x) => x.id === a)!.nom.toLowerCase()}, ouverture souhaitée dans ${reste} mois.`}>Réserver ce planning</Joindre></div>
    </div>
  );
}
