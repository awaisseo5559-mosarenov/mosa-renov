import "@/styles/metiers.css";
import "@/styles/voiles-exterieur.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import TeinteFacade from "@/components/outils/TeinteFacade";
import { peintureFacade as f } from "@/content/fiches/facade";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<TeinteFacade />} decor={<div className="voile v-bandes" aria-hidden="true">{["#e9e1d3", "#d8cdb9", "#c9bba3", "#e2ddd4", "#bfb39e"].map((c, i) => <i key={i} style={{ "--i": i, "--c": c } as React.CSSProperties} />)}</div>} />;
}
