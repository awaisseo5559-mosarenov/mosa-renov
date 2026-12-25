import "@/styles/metiers.css";
import "@/styles/voiles-sols.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import CoupeLame from "@/components/outils/CoupeLame";
import { parquet as f } from "@/content/fiches/sols";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<CoupeLame />} decor={<div className="voile v-leve" aria-hidden="true">{["#8f6238", "#7d5430", "#9a6c40", "#86592f", "#a0733f", "#7a5029", "#936638", "#845a32", "#9b6d3c"].map((c, i) => <i key={i} style={{ "--i": i, "--c": c } as React.CSSProperties} />)}</div>} />;
}
