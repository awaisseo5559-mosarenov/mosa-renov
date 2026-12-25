import "@/styles/metiers.css";
import "@/styles/voiles-exterieur.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import GardeCorps from "@/components/outils/GardeCorps";
import { balcons as f } from "@/content/fiches/toit";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<GardeCorps />} decor={<div className="voile v-fer" aria-hidden="true"><svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice"><line pathLength="100" x1="0" y1="20" x2="400" y2="20" /><line pathLength="100" x1="0" y1="150" x2="400" y2="150" style={{ "--d": "0.1s" } as React.CSSProperties} />{Array.from({ length: 21 }, (_, i) => <line key={i} pathLength="100" x1={i * 20} y1="20" x2={i * 20} y2="150" style={{ "--d": `${0.15 + i * 0.02}s` } as React.CSSProperties} />)}{Array.from({ length: 10 }, (_, i) => <path key={`s${i}`} pathLength="100" d={`M${i * 40 + 20} 85c-12 0 -14 -18 -4 -22c8 -3 12 6 6 10M${i * 40 + 20} 85c12 0 14 18 4 22c-8 3 -12 -6 -6 -10`} style={{ "--d": `${0.45 + i * 0.04}s` } as React.CSSProperties} />)}</svg></div>} />;
}
