import "@/styles/metiers.css";
import "@/styles/voiles-sols.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import GrainsPoncage from "@/components/outils/GrainsPoncage";
import { poncage as f } from "@/content/fiches/sols";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<GrainsPoncage />} decor={<svg className="voile v-bandes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><mask id="bandes"><rect width="100" height="100" fill="#fff" /><path pathLength="100" d="M-12 10H112V30H-12V50H112V70H-12V90H112" /></mask></defs><g mask="url(#bandes)"><rect width="100" height="100" fill="#6f4a27" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M0 ${i * 12.5}H100M${(i * 37) % 90 + 4} ${i * 12.5}v12.5`} stroke="#54361a" strokeWidth="0.3" />)}</g><g className="machine"><rect x="-4" y="-10.5" width="8" height="21" rx="1" fill="#1c3f94" /><rect x="-2.6" y="-8" width="1.4" height="16" fill="#8fb0e0" /></g></svg>} />;
}
