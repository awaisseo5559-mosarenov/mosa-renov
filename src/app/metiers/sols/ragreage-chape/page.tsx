import "@/styles/metiers.css";
import "@/styles/voiles-sols.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import RegleDeuxMetres from "@/components/outils/RegleDeuxMetres";
import { ragreage as f } from "@/content/fiches/sols";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<RegleDeuxMetres />} decor={<svg className="voile v-flaque" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><mask id="flaque"><rect width="100" height="100" fill="#fff" />{[[14, 62, 46], [34, 48, 50], [52, 66, 52], [70, 44, 54], [88, 60, 58], [50, 18, 48], [12, 20, 44]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r="0" style={{ "--i": i, "--r": `${r}px` } as React.CSSProperties} />)}</mask></defs><g mask="url(#flaque)"><rect width="100" height="100" fill="#8d8a82" />{Array.from({ length: 60 }, (_, i) => <circle key={i} style={{ animation: "none" }} cx={(i * 37) % 100} cy={(i * 61) % 100} r={0.4 + (i % 5) * 0.35} fill={i % 2 ? "#7b786f" : "#a19e95"} />)}</g></svg>} />;
}
