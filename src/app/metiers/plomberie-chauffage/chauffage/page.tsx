import "@/styles/metiers.css";
import "@/styles/voiles-plomberie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import PuissanceRadiateur from "@/components/outils/PuissanceRadiateur";
import { chauffage as f } from "@/content/fiches/plomberie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<PuissanceRadiateur />} decor={<div className="voile v-elements" aria-hidden="true">{Array.from({ length: 11 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>} />;
}
