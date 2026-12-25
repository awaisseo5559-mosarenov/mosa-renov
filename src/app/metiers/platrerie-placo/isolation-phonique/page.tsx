import "@/styles/metiers.css";
import "@/styles/voiles-platrerie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import BruitSolution from "@/components/outils/BruitSolution";
import { phonique as f } from "@/content/fiches/platrerie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="dormeur" outil={<BruitSolution />} decor={<div className="voile v-son" aria-hidden="true">{Array.from({ length: 48 }, (_, i) => <i key={i} style={{ "--i": Math.abs(i - 24), "--h": ((i * 37 + (i % 5) * 23) % 100) / 100 } as React.CSSProperties} />)}</div>} />;
}
