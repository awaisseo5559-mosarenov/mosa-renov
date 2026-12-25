import "@/styles/metiers.css";
import "@/styles/voiles-extension.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import PostesPrix from "@/components/outils/PostesPrix";
import { prixVeranda as f } from "@/content/fiches/prixext";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<PostesPrix sorte="veranda" />} decor={<div className="voile v-reflet" aria-hidden="true"><b /><i /></div>} />;
}
