import "@/styles/metiers.css";
import "@/styles/voiles-peinture.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import ToileSupport from "@/components/outils/ToileSupport";
import { toile as f } from "@/content/fiches/peinture";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<ToileSupport />} decor={<div className="voile v-toile" aria-hidden="true"><b /></div>} />;
}
