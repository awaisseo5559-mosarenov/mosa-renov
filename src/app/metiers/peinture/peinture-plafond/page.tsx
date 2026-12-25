import "@/styles/metiers.css";
import "@/styles/voiles-peinture.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import PlafondTeinte from "@/components/outils/PlafondTeinte";
import { plafond as f } from "@/content/fiches/peinture";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="plafonnier" outil={<PlafondTeinte />} decor={<svg className="voile v-plafond" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><mask id="rl"><rect width="100" height="100" style={{ fill: "#fff" }} /><path pathLength="100" d="M-5 8H105V26H-5V44H105V62H-5V80H105V98H-5" /></mask><rect width="100" height="100" mask="url(#rl)" /></svg>} />;
}
