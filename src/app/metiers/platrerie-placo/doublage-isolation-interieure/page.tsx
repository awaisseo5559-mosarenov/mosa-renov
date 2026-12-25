import "@/styles/metiers.css";
import "@/styles/voiles-platrerie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import DoublageR from "@/components/outils/DoublageR";
import { doublage as f } from "@/content/fiches/platrerie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<DoublageR />} decor={<div className="voile v-couches" aria-hidden="true"><i style={{ "--i": 2 } as React.CSSProperties} /><i style={{ "--i": 1 } as React.CSSProperties} /><i style={{ "--i": 0 } as React.CSSProperties} /></div>} />;
}
