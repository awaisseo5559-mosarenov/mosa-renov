import "@/styles/metiers.css";
import "@/styles/voiles-plomberie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import TailleBallon from "@/components/outils/TailleBallon";
import { chauffeEau as f } from "@/content/fiches/plomberie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<TailleBallon />} decor={<div className="voile v-chaude" aria-hidden="true"><b /></div>} />;
}
