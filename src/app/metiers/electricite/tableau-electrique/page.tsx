import "@/styles/metiers.css";
import "@/styles/voiles-electricite.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import TableauComposer from "@/components/outils/TableauComposer";
import { tableau as f } from "@/content/fiches/electricite";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<TableauComposer />} decor={<div className="voile v-modules" aria-hidden="true">{Array.from({ length: 36 }, (_, i) => <i key={i} style={{ "--i": (i % 9) + Math.floor(i / 9) * 5 } as React.CSSProperties} />)}</div>} />;
}
