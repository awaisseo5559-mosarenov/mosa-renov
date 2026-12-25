import "@/styles/metiers.css";
import "@/styles/voiles-sols.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import Upec from "@/components/outils/Upec";
import { souples as f } from "@/content/fiches/sols";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<Upec />} decor={<div className="voile v-rouleau" aria-hidden="true"><b /><i /></div>} />;
}
