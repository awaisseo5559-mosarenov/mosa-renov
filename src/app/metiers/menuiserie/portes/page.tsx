import "@/styles/metiers.css";
import "@/styles/voiles-menuiserie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import SensPorte from "@/components/outils/SensPorte";
import { portes as f } from "@/content/fiches/menuiserie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<SensPorte />} decor={<div className="voile v-porte" aria-hidden="true"><em /><i><b /></i></div>} />;
}
