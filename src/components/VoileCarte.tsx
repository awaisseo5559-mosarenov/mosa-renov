import paris from "@/content/paris.json";
import { contours, ex, ey, p } from "@/components/Region";

const css = (o: Record<string, string | number>) => o as React.CSSProperties;

/** Ouverture des pages d'arrondissement : Paris se dessine, l'arrondissement se colore, la carte plonge dessus. */
export function VoileParis({ n }: { n: number }) {
  const a = paris.a[n - 1];
  return (
    <div className="voile v-carte" aria-hidden="true">
      <svg viewBox={`-20 -20 ${paris.w + 40} ${paris.h + 40}`} preserveAspectRatio="xMidYMid meet">
        <g className="zoom" style={css({ transformOrigin: `${a.cx}px ${a.cy}px` })}>
          {paris.a.map((x, i) => <path key={x.n} d={x.d} pathLength="100" className={x.n === n ? "cible" : undefined} style={css({ "--d": `${(i * 0.025).toFixed(3)}s` })} />)}
          <text x={a.cx} y={a.cy} dy="0.35em">{n}</text>
        </g>
      </svg>
    </div>
  );
}

const pts = (code: string) => contours[code][0].split(" ").map((c) => `${ex(p[c][0])},${ey(p[c][1])}`).join(" ");

/** Ouverture des pages de département et de ville : l'Île-de-France se dessine, le département se colore, la carte plonge sur la ville. */
export function VoileRegion({ d, ville }: { d: string; ville?: [number, number] }) {
  const [, lon, lat] = contours[d];
  const [ox, oy] = ville ? [ex(ville[0]), ey(ville[1])] : [ex(lon), ey(lat)];
  return (
    <div className="voile v-carte v-carte--region" aria-hidden="true">
      <svg viewBox="-30 -20 500 390" preserveAspectRatio="xMidYMid meet">
        <g className="zoom" style={css({ transformOrigin: `${ox}px ${oy}px` })}>
          {Object.keys(contours).map((k, i) => <polygon key={k} points={pts(k)} pathLength="100" className={k === d ? "cible" : undefined} style={css({ "--d": `${(i * 0.06).toFixed(2)}s` })} />)}
          {!ville && <text x={ex(lon)} y={ey(lat)} dy="0.35em">{d}</text>}
          {ville && <><circle className="onde" cx={ox} cy={oy} r="9" /><circle className="point" cx={ox} cy={oy} r="4" /></>}
        </g>
      </svg>
    </div>
  );
}
