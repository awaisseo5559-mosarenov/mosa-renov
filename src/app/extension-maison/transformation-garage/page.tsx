import "@/styles/metiers.css";
import "@/styles/voiles-extension.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import DemarcheSurface from "@/components/outils/DemarcheSurface";
import { garage as f } from "@/content/fiches/extension";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<DemarcheSurface sorte="garage" />} decor={<div className="voile v-porte" aria-hidden="true"><i /></div>} />;
}
