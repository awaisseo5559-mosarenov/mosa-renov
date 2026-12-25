import "@/styles/metiers.css";
import "@/styles/voiles-extension.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import PostesPrix from "@/components/outils/PostesPrix";
import { prixSurelevation as f } from "@/content/fiches/prixext";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<PostesPrix sorte="surelevation" />} decor={<div className="voile v-ruban" aria-hidden="true"><b>+2,8</b></div>} />;
}
