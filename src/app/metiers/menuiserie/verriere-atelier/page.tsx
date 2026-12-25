import "@/styles/metiers.css";
import "@/styles/voiles-menuiserie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import VerriereDessin from "@/components/outils/VerriereDessin";
import { verriere as f } from "@/content/fiches/menuiserie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<VerriereDessin />} decor={<div className="voile v-givre" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ ["--i" as string]: ((i * 7) % 18) / 18 }} />)}</div>} />;
}
