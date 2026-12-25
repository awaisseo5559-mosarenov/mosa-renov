import "@/styles/metiers.css";
import "@/styles/voiles-maconnerie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import HauteurMezz from "@/components/outils/HauteurMezz";
import { mezzanine as f } from "@/content/fiches/maconnerie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<HauteurMezz />} decor={<div className="voile v-etages" aria-hidden="true"><i /><i /><b /></div>} />;
}
