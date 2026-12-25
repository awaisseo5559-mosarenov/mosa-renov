import "@/styles/metiers.css";
import "@/styles/voiles-exterieur.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import CoucheEnduit from "@/components/outils/CoucheEnduit";
import { enduitFacade as f } from "@/content/fiches/facade";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<CoucheEnduit />} decor={<div className="voile v-taloche" aria-hidden="true"><i /><b /></div>} />;
}
