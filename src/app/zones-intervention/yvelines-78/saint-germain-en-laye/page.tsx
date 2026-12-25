import "@/styles/metiers.css";
import "@/styles/voiles-zones.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import VotreImmeuble from "@/components/outils/VotreImmeuble";
import { VoileRegion } from "@/components/VoileCarte";
import { saintGermain as f } from "@/content/fiches/zvilles";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<VotreImmeuble {...f.outil} />} decor={<VoileRegion d="78" ville={[2.093, 48.898]} />} />;
}
