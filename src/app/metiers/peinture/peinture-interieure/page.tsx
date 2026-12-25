import "@/styles/metiers.css";
import "@/styles/voiles-peinture.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import LitresPeinture from "@/components/outils/LitresPeinture";
import { interieure as f } from "@/content/fiches/peinture";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<LitresPeinture />} decor={<div className="voile v-interieur" aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>} />;
}
