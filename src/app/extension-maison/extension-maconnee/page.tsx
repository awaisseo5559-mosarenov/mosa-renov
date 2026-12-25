import "@/styles/metiers.css";
import "@/styles/voiles-extension.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import FondationsSol from "@/components/outils/FondationsSol";
import { extensionMaconnee as f } from "@/content/fiches/extension";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<FondationsSol />} decor={<div className="voile v-blocs" aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>} />;
}
