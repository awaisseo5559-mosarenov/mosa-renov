import "@/styles/metiers.css";
import "@/styles/voiles-plomberie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import EpaisseurSol from "@/components/outils/EpaisseurSol";
import { plancher as f } from "@/content/fiches/plomberie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<EpaisseurSol />} decor={<svg className="voile v-serpentin" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><mask id="serp"><rect width="100" height="100" fill="#fff" /><path d="M-6 10H88Q94 10 94 16V20Q94 26 88 26H12Q6 26 6 32V36Q6 42 12 42H88Q94 42 94 48V52Q94 58 88 58H12Q6 58 6 64V68Q6 74 12 74H88Q94 74 94 80V84Q94 90 88 90H-6" strokeWidth="24" /></mask><rect width="100" height="100" mask="url(#serp)" /><path className="tube" pathLength="100" d="M-6 10H88Q94 10 94 16V20Q94 26 88 26H12Q6 26 6 32V36Q6 42 12 42H88Q94 42 94 48V52Q94 58 88 58H12Q6 58 6 64V68Q6 74 12 74H88Q94 74 94 80V84Q94 90 88 90H-6" /></svg>} />;
}
