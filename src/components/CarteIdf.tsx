import Link from "next/link";
import { contours, ex, ey, p } from "@/components/Region";
import { pages as arborescence } from "@/content/arborescence";

const ZI = "/zones-intervention/";
const lien = (d: string) => d === "75" ? ZI + "paris/" : arborescence.find((x) => x.chemin.startsWith(ZI) && x.chemin.endsWith(`-${d}/`))!.chemin;
const nom = (d: string) => arborescence.find((x) => x.chemin === lien(d))!.nom;

/** La carte des départements d'Île-de-France : chaque département mène à sa page, et ses villes sont listées à côté. */
export default function CarteIdf() {
  const deps = Object.keys(contours);
  return (
    <div className="carte-idf">
      <svg viewBox="-6 -6 454 357" role="group" aria-label="Carte des départements d’Île-de-France">
        {deps.map((d) => {
          const [pts, lon, lat] = contours[d];
          return (
            <Link key={d} href={lien(d)} aria-label={`${nom(d)} : rénovation`} data-d={d}>
              <polygon points={pts.split(" ").map((c) => `${ex(p[c][0])},${ey(p[c][1])}`).join(" ")} />
              <text x={ex(lon)} y={ey(lat)} dy="0.35em" aria-hidden="true">{d}</text>
            </Link>
          );
        })}
      </svg>
      <ul>
        {deps.map((d) => {
          const villes = arborescence.filter((x) => x.chemin.startsWith(lien(d)) && x.chemin !== lien(d) && x.chemin.split("/").length === lien(d).split("/").length + 1);
          return (
            <li key={d}>
              <Link href={lien(d)}><b>{d}</b> {nom(d)}</Link>
              {villes.length > 0 && d !== "75" && <span>{villes.map((v, i) => <span key={v.chemin}>{i > 0 && ", "}<Link href={v.chemin}>{v.nom}</Link></span>)}</span>}
              {d === "75" && <span>Les 20 arrondissements</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
