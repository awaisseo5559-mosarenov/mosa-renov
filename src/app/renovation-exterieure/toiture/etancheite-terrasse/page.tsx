import "@/styles/metiers.css";
import "@/styles/voiles-exterieur.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import CouchesTerrasse from "@/components/outils/CouchesTerrasse";
import { etancheite as f } from "@/content/fiches/toit";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<CouchesTerrasse />} decor={<div className="voile v-membrane" aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>} />;
}
