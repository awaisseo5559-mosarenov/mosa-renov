import "@/styles/metiers.css";
import "@/styles/voiles-extension.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import HauteurSurelevation from "@/components/outils/HauteurSurelevation";
import { surelevation as f } from "@/content/fiches/extension";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<HauteurSurelevation />} decor={<div className="voile v-etage" aria-hidden="true"><i /><b /></div>} />;
}
