import "@/styles/metiers.css";
import "@/styles/voiles-entreprise.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import MesAides from "@/components/outils/MesAides";
import { aides as f } from "@/content/fiches/entreprise";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<MesAides />} decor={<div className="voile v-pieces" aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>} />;
}
