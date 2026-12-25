import "@/styles/metiers.css";
import "@/styles/voiles-zones.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import CarteIdf from "@/components/CarteIdf";
import { VoileRegion } from "@/components/VoileCarte";
import { zonesIdf as f } from "@/content/fiches/zhubs";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<CarteIdf />} decor={<VoileRegion d="75" />} />;
}
