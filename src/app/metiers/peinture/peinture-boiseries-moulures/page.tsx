import "@/styles/metiers.css";
import "@/styles/voiles-peinture.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import CouleursBoiseries from "@/components/outils/CouleursBoiseries";
import { boiseries as f } from "@/content/fiches/peinture";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="boiseur" outil={<CouleursBoiseries />} decor={<svg className="voile v-boiseries" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g><rect className="fond" width="100" height="100" />{[[5, 6, 26, 56], [37, 6, 26, 56], [69, 6, 26, 56], [5, 70, 26, 24], [37, 70, 26, 24], [69, 70, 26, 24], [8, 10, 20, 48], [40, 10, 20, 48], [72, 10, 20, 48]].map(([x, y, l, h], i) => <rect key={i} className="cadre" pathLength="100" x={x} y={y} width={l} height={h} style={{ "--i": i } as React.CSSProperties} />)}</g></svg>} />;
}
