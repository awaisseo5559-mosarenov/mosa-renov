import "@/styles/metiers.css";
import "@/styles/voiles-entreprise.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import QuelleGarantie from "@/components/outils/QuelleGarantie";
import { garanties as f } from "@/content/fiches/entreprise";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

const durees = [["1 an", 0.1, "#3f8f6b"], ["2 ans", 0.2, "#c9924e"], ["10 ans", 1, "#1c3f94"]] as const;

export default function Page() {
  return <Fiche f={f} classe="" outil={<QuelleGarantie />} decor={<div className="voile v-frise" aria-hidden="true">{durees.map(([t, w, c], i) => <i key={t} style={{ "--i": i, "--w": w, "--c": c } as React.CSSProperties}><b>{t}</b></i>)}</div>} />;
}
