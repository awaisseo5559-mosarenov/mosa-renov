import "@/styles/metiers.css";
import "@/styles/voiles-electricite.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import PassageCables from "@/components/outils/PassageCables";
import { renovation as f } from "@/content/fiches/electricite";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<PassageCables />} decor={<svg className="voile v-gaines" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{[0, 1, 2].map((i) => <rect key={i} x="0" y={i * 33.2} width="100" height="33.8" style={{ "--i": i, "--vers": i % 2 ? "translateX(101%)" : "translateX(-101%)" } as React.CSSProperties} />)}<g>{[["M12 0V38H58V100", "#d9722e"], ["M17 0V32H63V100", "#1c3f94"], ["M22 0V26H100", "#2f7d5b"], ["M0 62H38V100", "#2f7d5b"], ["M100 58H74V82H0", "#d9722e"]].map(([d, c], i) => <path key={d} pathLength="100" d={d} style={{ "--i": i, "--c": c } as React.CSSProperties} />)}</g></svg>} />;
}
