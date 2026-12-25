import "@/styles/metiers.css";
import "@/styles/voiles-exterieur.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import EcheanceRavalement from "@/components/outils/EcheanceRavalement";
import { ravalement as f } from "@/content/fiches/facade";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<EcheanceRavalement />} decor={<div className="voile v-bache" aria-hidden="true"><i /><b /><b /></div>} />;
}
