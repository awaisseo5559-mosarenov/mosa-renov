import Link from "next/link";
import { enfants } from "@/content/arborescence";
import { site, telephoneLisible } from "@/content/site";
import LienDevis from "./LienDevis";
import Logo from "./Logo";
import Navigation from "./Navigation";

const colonne = (chemin: string) => enfants(chemin).map((p) => ({ ...p, sous: enfants(p.chemin).slice(0, 4) }));

const menu = [
  { nom: "Rénovation", chemin: "/renovation-interieure/", colonnes: colonne("/renovation-interieure/") },
  { nom: "Métiers", chemin: "/metiers/", colonnes: colonne("/metiers/") },
  { nom: "Extérieur", chemin: "/renovation-exterieure/", colonnes: colonne("/renovation-exterieure/") },
  { nom: "Extension", chemin: "/extension-maison/", colonnes: colonne("/extension-maison/") },
  { nom: "Prix", chemin: "/prix/", colonnes: [] },
  { nom: "Réalisations", chemin: "/realisations/", colonnes: [] },
  { nom: "Zones", chemin: "/zones-intervention/", colonnes: [] },
  { nom: "Conseils", chemin: "/conseils/", colonnes: [] },
];

export default function Entete() {
  return (
    <header className="entete">
      <Link href="/" className="logo" aria-label="Mosa Renov, accueil">
        <Logo />
        <span>Mosa Renov</span>
      </Link>
      <Navigation menu={menu} />
      <div className="entete-actions">
        {site.telephone && <a className="tel" href={`tel:${site.telephone}`}>{telephoneLisible(site.telephone)}</a>}
        <LienDevis className="bouton bouton--petit">Devis gratuit</LienDevis>
      </div>
    </header>
  );
}
