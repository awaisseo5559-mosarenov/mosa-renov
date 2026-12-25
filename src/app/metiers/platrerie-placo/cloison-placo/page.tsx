import "@/styles/metiers.css";
import "@/styles/voiles-platrerie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import PoseCloison from "@/components/outils/PoseCloison";
import { cloison as f } from "@/content/fiches/platrerie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<PoseCloison />} decor={<svg className="voile v-montants" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <rect key={i} className="montant" x={i * 12.5 - 0.7} y="-2" width="1.4" height="104" style={{ "--i": i } as React.CSSProperties} />)}{Array.from({ length: 8 }, (_, i) => <rect key={`p${i}`} className="panneau" x={i * 12.5 - 0.05} y="-1" width="12.6" height="102" style={{ "--i": [3, 0, 5, 2, 7, 1, 6, 4][i] } as React.CSSProperties} />)}</svg>} />;
}
