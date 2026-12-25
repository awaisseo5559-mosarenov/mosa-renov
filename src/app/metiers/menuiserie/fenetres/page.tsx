import "@/styles/metiers.css";
import "@/styles/voiles-menuiserie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import VitreTemp from "@/components/outils/VitreTemp";
import { fenetres as f } from "@/content/fiches/menuiserie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<VitreTemp />} decor={<div className="voile v-battants" aria-hidden="true"><i /><i /></div>} />;
}
