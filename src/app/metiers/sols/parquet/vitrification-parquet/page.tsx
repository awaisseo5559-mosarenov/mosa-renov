import "@/styles/metiers.css";
import "@/styles/voiles-sols.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import EclatVitrif from "@/components/outils/EclatVitrif";
import { vitrification as f } from "@/content/fiches/sols";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<EclatVitrif />} decor={<><div className="voile v-eclat" aria-hidden="true" /><div className="voile v-lueur" aria-hidden="true" /></>} />;
}
