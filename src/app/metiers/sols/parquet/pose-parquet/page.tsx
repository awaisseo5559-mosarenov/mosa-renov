import "@/styles/metiers.css";
import "@/styles/voiles-sols.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import SensLames from "@/components/outils/SensLames";
import { pose as f } from "@/content/fiches/sols";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<SensLames />} decor={<div className="voile v-poser" aria-hidden="true">{Array.from({ length: 8 }, (_, r) => <span key={r}>{[[34, 40, 26], [18, 44, 38], [46, 34, 20], [26, 42, 32]][r % 4].map((w, j) => <i key={j} style={{ width: `${w}%`, "--i": r * 3 + j } as React.CSSProperties} />)}</span>)}</div>} />;
}
