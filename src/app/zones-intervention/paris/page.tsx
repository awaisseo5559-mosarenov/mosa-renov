import "@/styles/metiers.css";
import "@/styles/voiles-zones.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import Carte from "@/components/Carte";
import { VoileRegion } from "@/components/VoileCarte";
import { zones } from "@/content/accueil";
import { zonesParis as f } from "@/content/fiches/zhubs";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<Carte notes={zones.notes} />} decor={<VoileRegion d="75" />} />;
}
