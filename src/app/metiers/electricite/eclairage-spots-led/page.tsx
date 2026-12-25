import "@/styles/metiers.css";
import "@/styles/voiles-electricite.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import PlanSpots from "@/components/outils/PlanSpots";
import { eclairage as f } from "@/content/fiches/electricite";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="spoteur" outil={<PlanSpots />} decor={<svg className="voile v-spots" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><radialGradient id="rond"><stop offset="0.25" stopColor="#000" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient><mask id="nuit"><rect width="100" height="100" fill="#fff" />{[[12, 22], [38, 16], [64, 20], [88, 16], [26, 62], [72, 62]].map(([x, y], i) => <ellipse key={x} cx={x} cy={y + 14} rx="26" ry="40" fill="url(#rond)" style={{ "--i": i } as React.CSSProperties} />)}</mask></defs><rect width="100" height="100" fill="#0b1220" mask="url(#nuit)" /></svg>} />;
}
