import "@/styles/metiers.css";
import "@/styles/voiles-sols.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import Calepinage from "@/components/outils/Calepinage";
import { carrelage as f } from "@/content/fiches/sols";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<Calepinage />} decor={<div className="voile v-carreaux" aria-hidden="true">{Array.from({ length: 42 }, (_, i) => <i key={i} style={{ "--i": (i % 7) + Math.floor(i / 7) } as React.CSSProperties} />)}</div>} />;
}
