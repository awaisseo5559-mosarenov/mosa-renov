import "@/styles/metiers.css";
import "@/styles/voiles-exterieur.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import MethodeNettoyage from "@/components/outils/MethodeNettoyage";
import { nettoyageFacade as f } from "@/content/fiches/facade";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<MethodeNettoyage />} decor={<div className="voile v-lavage" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>} />;
}
