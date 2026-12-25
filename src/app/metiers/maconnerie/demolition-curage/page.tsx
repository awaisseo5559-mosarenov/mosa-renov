import "@/styles/metiers.css";
import "@/styles/voiles-maconnerie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import { eclats } from "@/components/eclats";
import SacsGravats from "@/components/outils/SacsGravats";
import { demolition as f } from "@/content/fiches/maconnerie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<SacsGravats />} decor={<svg className="voile v-eclats" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{eclats.map(([d, i, a]) => <path key={d} d={d} style={{ "--i": i, "--a": `${a}deg` } as React.CSSProperties} />)}</svg>} />;
}
