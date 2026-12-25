import Link from "next/link";
import Titre from "@/components/Titre";
import { enfants } from "@/content/arborescence";
import { regions } from "@/content/region";

// Points de frontière partagés (longitude, latitude), pour que les départements se touchent sans trou. Carte simplifiée, à facettes.
export const p: Record<string, [number, number]> = {
  a: [1.63, 49.08], b: [1.7, 49.21], c: [1.98, 49.17], d: [2.25, 49.16], e: [2.48, 49.15], f: [2.59, 49.08], g: [2.76, 49.06], h: [3.08, 49.11], i: [3.17, 49.01], j: [3.31, 48.91], k: [3.49, 48.85], l: [3.4, 48.76], m: [3.56, 48.62], n: [3.41, 48.42], o: [3.05, 48.36], q: [2.94, 48.16], r: [2.7, 48.13], s: [2.51, 48.14], t: [2.42, 48.3],
  u: [2.08, 48.29], v: [1.96, 48.3], w: [1.93, 48.44], x: [1.78, 48.46], y: [1.6, 48.57], z: [1.58, 48.79], A: [1.45, 48.94], B: [1.5, 49.05],
  C: [1.87, 49.05], D: [2.0, 49.0], E: [2.14, 48.98], F: [2.2, 48.93], G: [2.15, 48.88], H: [2.16, 48.81], I: [2.23, 48.765], J: [2.13, 48.74], K: [2.04, 48.7], N: [2.1, 48.65], O: [2.0, 48.57],
  Q: [2.33, 48.95], S: [2.45, 48.985], T: [2.57, 49.01], U: [2.6, 48.93], V: [2.59, 48.83], W: [2.62, 48.76], X: [2.59, 48.7], Y: [2.48, 48.735], Za: [2.32, 48.745], Zb: [2.55, 48.63], Zc: [2.47, 48.48],
  P1: [2.32, 48.9], P2: [2.4, 48.9], P3: [2.415, 48.86], P4: [2.41, 48.83], P5: [2.335, 48.815], P6: [2.25, 48.84], P7: [2.27, 48.875], Ma: [2.49, 48.855],
};
export const contours: Record<string, [string, number, number]> = {
  "77": ["f g h i j k l m n o q r s t Zc Zb X W V U T", 3.0, 48.64],
  "78": ["a C D E F G H I J K N O w x y z A B", 1.82, 48.78],
  "91": ["I Za Y X Zb Zc t u v w O N K J", 2.28, 48.51],
  "95": ["a b c d e f T S Q F E D C", 2.15, 49.08],
  "92": ["F Q P1 P7 P6 P5 Za I H G", 2.203, 48.858],
  "93": ["Q S T U V Ma P3 P2 P1", 2.5, 48.925],
  "94": ["P3 Ma V W X Y Za P5 P4", 2.49, 48.785],
  "75": ["P1 P2 P3 P4 P5 P6 P7", 2.333, 48.858],
};
export const ex = (lon: number) => ((lon - 1.42) * 206).toFixed(1);
export const ey = (lat: number) => ((49.23 - lat) * 312).toFixed(1);

const numero = (chemin: string) => chemin.match(/-(\d\d)\/$/)?.[1] ?? "75";

/** Où nous travaillons, dit pour le sujet de la page, avec la carte et un lien par département. */
export default function Region({ chemin }: { chemin: string }) {
  const r = regions[chemin];
  if (!r) throw new Error(`Texte régional manquant : ${chemin}`);
  const zones = enfants("/zones-intervention/");
  return (
    <section className="region" id="ile-de-france">
      <div className="region-texte">
        <h2><Titre>{r.titre}</Titre></h2>
        <p>{r.texte}</p>
        <ul>{zones.map((z) => <li key={z.chemin} data-d={numero(z.chemin)}><Link href={z.chemin}>{z.nom}</Link></li>)}</ul>
      </div>
      <svg viewBox="-6 -6 454 357" aria-hidden="true">
        {Object.entries(contours).map(([n, [points, lon, lat]], i) => (
          <g key={n} data-d={n} style={{ "--o": i } as React.CSSProperties}>
            <polygon points={points.split(" ").map((c) => `${ex(p[c][0])},${ey(p[c][1])}`).join(" ")} />
            <text x={ex(lon)} y={ey(lat)} dy="0.35em">{n}</text>
          </g>
        ))}
      </svg>
    </section>
  );
}
