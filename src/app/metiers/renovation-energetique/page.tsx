import "@/styles/metiers.css";
import "@/styles/voiles-menuiserie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import PertesMaison from "@/components/outils/PertesMaison";
import { energie as f } from "@/content/fiches/energie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<PertesMaison />} decor={<div className="voile v-thermique" aria-hidden="true"><i /><b /></div>} />;
}
