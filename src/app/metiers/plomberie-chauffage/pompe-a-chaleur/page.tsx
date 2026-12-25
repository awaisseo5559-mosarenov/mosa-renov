import "@/styles/metiers.css";
import "@/styles/voiles-plomberie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import RendementPac from "@/components/outils/RendementPac";
import { pac as f } from "@/content/fiches/plomberie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<RendementPac />} decor={<svg className="voile v-pales" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g>{Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4, p = (t: number, r: number) => `${(50 + Math.cos(t) * r).toFixed(1)} ${(50 + Math.sin(t) * r).toFixed(1)}`; return <path key={i} d={`M50 50L${p(a - 0.02, 150)}L${p(a + Math.PI / 4 + 0.02, 150)}Z`} fill={i % 2 ? "#3d5168" : "#344759"} style={{ "--x": (Math.cos(a + 1.1) * 135).toFixed(0), "--y": (Math.sin(a + 1.1) * 135).toFixed(0) } as React.CSSProperties} />; })}</g></svg>} />;
}
