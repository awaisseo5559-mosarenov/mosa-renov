import "@/styles/metiers.css";
import "@/styles/voiles-exterieur.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import PenteToit from "@/components/outils/PenteToit";
import { toiture as f } from "@/content/fiches/toit";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<PenteToit />} decor={<div className="voile v-ardoises" aria-hidden="true">{Array.from({ length: 7 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>} />;
}
