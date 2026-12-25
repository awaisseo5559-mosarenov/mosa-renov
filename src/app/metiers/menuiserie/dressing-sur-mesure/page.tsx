import "@/styles/metiers.css";
import "@/styles/voiles-menuiserie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import Dressing from "@/components/outils/Dressing";
import { dressing as f } from "@/content/fiches/menuiserie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<Dressing />} decor={<div className="voile v-coulisse" aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} style={{ ["--i" as string]: i }} />)}</div>} />;
}
