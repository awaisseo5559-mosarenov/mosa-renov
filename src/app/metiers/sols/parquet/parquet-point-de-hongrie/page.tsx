import "@/styles/metiers.css";
import "@/styles/voiles-sols.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import MotifParquet from "@/components/outils/MotifParquet";
import { hongrie as f } from "@/content/fiches/sols";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<MotifParquet />} decor={<svg className="voile v-chevron" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{Array.from({ length: 8 }, (_, j) => <g key={j} style={{ "--i": j, "--vers": `translateY(${j % 2 ? 125 : -125}px)` } as React.CSSProperties}>{Array.from({ length: 17 }, (_, i) => { const x = j * 12.5, y = i * 7.6 - 16, a = j % 2 ? 0 : 15, b = j % 2 ? 15 : 0; return <path key={i} d={`M${x} ${y + a}L${x + 12.55} ${y + b}v7.7L${x} ${y + a + 7.7}Z`} fill={["#d3ad7c", "#c79d68", "#dab88b", "#bf945e", "#cfa671"][(i * 3 + j * 2) % 5]} />; })}</g>)}</svg>} />;
}
