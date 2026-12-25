import "@/styles/metiers.css";
import "@/styles/voiles-platrerie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import HauteurPlafond from "@/components/outils/HauteurPlafond";
import { plafond as f } from "@/content/fiches/platrerie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<HauteurPlafond />} decor={<div className="voile v-dalle" aria-hidden="true"><b /></div>} />;
}
