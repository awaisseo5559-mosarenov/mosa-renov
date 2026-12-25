import "@/styles/metiers.css";
import "@/styles/voiles-extension.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import CombleHauteur from "@/components/outils/CombleHauteur";
import { combles as f } from "@/content/fiches/extension";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<CombleHauteur />} decor={<div className="voile v-pans" aria-hidden="true"><i /><b /><i /></div>} />;
}
