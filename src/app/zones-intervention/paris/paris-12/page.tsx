import "@/styles/metiers.css";
import "@/styles/voiles-zones.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import VotreImmeuble from "@/components/outils/VotreImmeuble";
import { VoileParis } from "@/components/VoileCarte";
import { paris12 as f } from "@/content/fiches/zparis2";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<VotreImmeuble {...f.outil} />} decor={<VoileParis n={12} />} />;
}
