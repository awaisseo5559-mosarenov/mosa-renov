import "@/styles/metiers.css";
import "@/styles/voiles-maconnerie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import CauseTache from "@/components/outils/CauseTache";
import { humidite as f } from "@/content/fiches/maconnerie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<CauseTache />} decor={<svg className="voile v-sechage" viewBox="0 0 120 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{Array.from({ length: 70 }, (_, k) => { const r = k % 7, c = Math.floor(k / 7); return <circle key={k} cx={c * 13.6 - 1 + ((k * 7) % 5)} cy={r * 17 - 1 + ((k * 3) % 5)} r={14 + (k % 4)} fill={["#8f7f62", "#998a6d", "#86775b", "#a09275"][(k * 5) % 4]} style={{ "--i": (r / 8 + ((k * 11) % 9) / 40).toFixed(2) } as React.CSSProperties} />; })}</svg>} />;
}
