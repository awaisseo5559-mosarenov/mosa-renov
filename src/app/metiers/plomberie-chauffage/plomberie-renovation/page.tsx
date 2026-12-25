import "@/styles/metiers.css";
import "@/styles/voiles-plomberie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import DebitEau from "@/components/outils/DebitEau";
import { renovation as f } from "@/content/fiches/plomberie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<DebitEau />} decor={<div className="voile v-niveau" aria-hidden="true"><div><svg viewBox="0 0 200 10" preserveAspectRatio="none"><path d="M0 5Q12.5 0 25 5T50 5T75 5T100 5T125 5T150 5T175 5T200 5V10H0Z" /></svg><b /></div></div>} />;
}
