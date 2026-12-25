import Link from "next/link";
import { parents } from "@/content/arborescence";

/**
 * Au-delà d'environ 38 signes, la page en cours passe seule sur sa ligne au téléphone,
 * et les niveaux intermédiaires laissent place à « … » : le fil garde la même hauteur
 * quelle que soit la police affichée. Les données structurées gardent le fil complet.
 */
export default function Ariane({ chemin, nom }: { chemin: string; nom: string }) {
  const p = parents(chemin), long = ["Accueil", ...p.map((x) => x.nom), nom].join("").length >= 38;
  const replie = long && p.length >= 2;
  return (
    <nav className={long ? "ariane long" : "ariane"} aria-label="Fil d’Ariane">
      <ol>
        <li><Link href="/">Accueil</Link></li>
        {replie && <li className="replie" aria-hidden="true">…</li>}
        {p.map((x, i) => <li key={x.chemin} className={replie && i < p.length - 1 ? "milieu" : undefined}><Link href={x.chemin}>{x.nom}</Link></li>)}
        <li aria-current="page">{nom}</li>
      </ol>
    </nav>
  );
}
