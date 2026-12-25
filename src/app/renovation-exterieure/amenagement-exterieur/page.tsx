import "@/styles/metiers.css";
import "@/styles/voiles-exterieur.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import AlleeCouches from "@/components/outils/AlleeCouches";
import { amenagement as f } from "@/content/fiches/toit";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<AlleeCouches />} decor={<div className="voile v-paves" aria-hidden="true">{Array.from({ length: 40 }, (_, i) => <i key={i} style={{ "--i": (i % 8) + Math.floor(i / 8) } as React.CSSProperties} />)}</div>} />;
}
