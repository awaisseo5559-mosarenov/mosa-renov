import "@/styles/metiers.css";
import "@/styles/voiles-peinture.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import PassesEnduit from "@/components/outils/PassesEnduit";
import { enduit as f } from "@/content/fiches/peinture";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="enduiseur" outil={<PassesEnduit />} decor={<svg className="voile v-enduit" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><mask id="ct"><rect width="100" height="100" fill="#fff" />{["M-20 95C20 60 60 20 120 5", "M-20 130C30 90 80 55 120 45", "M-30 60C10 30 40 0 70 -20", "M10 130C50 110 90 90 130 85"].map((d, i) => <path key={d} pathLength="100" d={d} style={{ "--i": i * 0.7 } as React.CSSProperties} />)}</mask><rect width="100" height="100" fill="#d9d2c2" mask="url(#ct)" /></svg>} />;
}
