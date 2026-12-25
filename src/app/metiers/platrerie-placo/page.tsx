import "@/styles/metiers.css";
import "@/styles/voiles-platrerie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import PlaquePiece from "@/components/outils/PlaquePiece";
import { platrerie as f } from "@/content/fiches/platrerie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<PlaquePiece />} decor={<div className="voile v-plaques" aria-hidden="true">{["#e8e6df", "#a6c8b9", "#dfddd5", "#e8e6df", "#e2e0d8", "#e8e6df", "#dfa69a", "#a6bbd8"].map((c, i) => <i key={i} style={{ "--c": c, "--i": [2, 0, 4, 1, 5, 3, 7, 6][i], "--vers": `translate(${[-120, 0, 0, 120][i % 4]}%, ${[0, -125, -125, 0, 0, 135, 135, 0][i]}%) rotate(${[-7, 5, -4, 8][i % 4]}deg)` } as React.CSSProperties} />)}</div>} />;
}
