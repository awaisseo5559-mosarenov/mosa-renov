import "@/styles/metiers.css";
import "@/styles/voiles-sols.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import HauteurFaience from "@/components/outils/HauteurFaience";
import { faience as f } from "@/content/fiches/sols";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<HauteurFaience />} decor={<svg className="voile v-metro" viewBox="0 0 120 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{Array.from({ length: 13 }, (_, r) => Array.from({ length: 9 }, (_, c) => <rect key={`${r}${c}`} x={c * 16 - (r % 2 ? 16 : 8)} y={r * 8} width="15.6" height="7.6" style={{ "--i": ((12 - r) / 13 + ((c * 5 + r * 3) % 7) / 20).toFixed(2) } as React.CSSProperties} />))}</svg>} />;
}
