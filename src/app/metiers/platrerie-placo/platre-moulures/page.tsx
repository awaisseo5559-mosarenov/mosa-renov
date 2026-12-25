import "@/styles/metiers.css";
import "@/styles/voiles-platrerie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import ProfilCorniche from "@/components/outils/ProfilCorniche";
import { moulures as f } from "@/content/fiches/platrerie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<ProfilCorniche />} decor={<svg className="voile v-cadres" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><mask id="cadre"><rect width="100" height="100" fill="#fff" /><rect className="ouvre" width="100" height="100" fill="#000" /></mask></defs><g mask="url(#cadre)"><rect width="100" height="100" fill="#ece8dd" />{[4, 7, 14, 23, 26, 33, 41].map((i) => <g key={i}><rect className="bord" x={i} y={i} width={100 - i * 2} height={100 - i * 2} /><rect className="bord clair" x={i + 0.9} y={i + 0.9} width={98.2 - i * 2} height={98.2 - i * 2} /></g>)}</g><g className="ouvre"><rect className="arete" width="100" height="100" /><rect className="arete" width="100" height="100" /></g></svg>} />;
}
