import "@/styles/metiers.css";
import "@/styles/voiles-electricite.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import ControleElec from "@/components/outils/ControleElec";
import { normes as f } from "@/content/fiches/electricite";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<ControleElec />} decor={<div className="voile v-scan" aria-hidden="true"><b /><i /></div>} />;
}
