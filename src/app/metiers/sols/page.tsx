import "@/styles/metiers.css";
import "@/styles/voiles-sols.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import SolPiece from "@/components/outils/SolPiece";
import { sols as f } from "@/content/fiches/sols";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<SolPiece />} decor={<svg className="voile v-rangs" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <g key={i} style={{ "--i": i, "--vers": `translateX(${i % 2 ? 108 : -108}px)` } as React.CSSProperties}>{[-20, 24, 68].map((x, j) => <rect key={j} x={x + (i * 17) % 40 - 18} y={i * 11.2 - 0.1} width="44.2" height="11.4" fill={["#cda36d", "#c4965c", "#d6ae79", "#bd8d54"][(i * 2 + j) % 4]} />)}<rect x="-40" y={i * 11.2 - 0.1} width={22 + (i * 17) % 40} height="11.4" fill="#c99d65" /></g>)}</svg>} />;
}
