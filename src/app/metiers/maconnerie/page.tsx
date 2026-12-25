import "@/styles/metiers.css";
import "@/styles/voiles-maconnerie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import IndicesPorteur from "@/components/outils/IndicesPorteur";
import { maconnerie as f } from "@/content/fiches/maconnerie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<IndicesPorteur />} decor={<svg className="voile v-briques" viewBox="0 0 120 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{Array.from({ length: 10 }, (_, r) => Array.from({ length: 7 }, (_, c) => <rect key={`${r}${c}`} x={c * 21 - (r % 2 ? 18 : 8)} y={r * 10.1 - 0.3} width="21" height="10.1" fill={["#a9593b", "#b5654a", "#9c5034", "#be7152", "#a45a41"][(r * 3 + c * 2) % 5]} style={{ "--i": (r / 8.5 + ((c * 3 + r) % 7) / 34).toFixed(2), "--x": `${((c * 7 + r * 5) % 9) - 4}px` } as React.CSSProperties} />))}</svg>} />;
}
