import "@/styles/metiers.css";
import "@/styles/voiles-conseils.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import LignesDevis from "@/components/outils/LignesDevis";
import { modelePeinture } from "@/content/devis-modeles";
import { devisPeinture as f } from "@/content/fiches/devis2";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<LignesDevis m={modelePeinture} />} decor={
    <div className="voile v-nuancier" aria-hidden="true">{["#1c3f94", "#3f8f6b", "#c9924e", "#e3cfae", "#c2452d", "#6db2d8", "#f3efe6"].map((c, i) => <i key={c} style={{ "--i": i, "--c": c } as React.CSSProperties} />)}</div>} />;
}
