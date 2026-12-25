import "@/styles/metiers.css";
import "@/styles/voiles-exterieur.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import EpaisseurIte from "@/components/outils/EpaisseurIte";
import { ite as f } from "@/content/fiches/facade";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<EpaisseurIte />} decor={<div className="voile v-panneaux" aria-hidden="true">{Array.from({ length: 20 }, (_, i) => <i key={i} style={{ "--i": (i * 7) % 20, "--r": `${((i % 5) - 2) * 9}deg` } as React.CSSProperties} />)}</div>} />;
}
