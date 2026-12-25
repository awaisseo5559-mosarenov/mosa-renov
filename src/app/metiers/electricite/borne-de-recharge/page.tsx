import "@/styles/metiers.css";
import "@/styles/voiles-electricite.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import NuitDeCharge from "@/components/outils/NuitDeCharge";
import { borne as f } from "@/content/fiches/electricite";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<NuitDeCharge />} decor={<div className="voile v-charge" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>} />;
}
