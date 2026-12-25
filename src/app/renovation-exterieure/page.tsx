import "@/styles/metiers.css";
import "@/styles/voiles-exterieur.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import ParOuCommencer from "@/components/outils/ParOuCommencer";
import { exterieur as f } from "@/content/fiches/facade";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<ParOuCommencer />} decor={<div className="voile v-maison" aria-hidden="true"><svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><mask id="mmaison"><rect width="160" height="100" fill="#fff" /><path className="trou" d="M68 70V55L80 45L92 55V70Z" fill="#000" /></mask><rect className="fond" width="160" height="100" fill="#eef1f2" mask="url(#mmaison)" /><path className="contour" pathLength="100" d="M68 70V55L80 45L92 55V70Z" /></svg></div>} />;
}
