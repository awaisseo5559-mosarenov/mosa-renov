import "@/styles/metiers.css";
import "@/styles/voiles-extension.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import SurfaceBois from "@/components/outils/SurfaceBois";
import { extensionBois as f } from "@/content/fiches/extension";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<SurfaceBois />} decor={<div className="voile v-montants" aria-hidden="true"><b />{Array.from({ length: 9 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>} />;
}
