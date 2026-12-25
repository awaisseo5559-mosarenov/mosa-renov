import "@/styles/metiers.css";
import "@/styles/voiles-menuiserie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import FlecheEtagere from "@/components/outils/FlecheEtagere";
import { livres } from "@/components/livres";
import { bibliotheque as f } from "@/content/fiches/menuiserie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<FlecheEtagere />} decor={<svg className="voile v-livres" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{[0, 1, 2].map((r) => <g key={r} className="rang" style={{ ["--r" as string]: r }}><rect y={r * 33.4} width="100" height="33.5" fill="#e9dfcc" /><rect y={r * 33.4 + 31.4} width="100" height="2" fill="#8d6738" /></g>)}{livres.map((l, n) => <rect key={n} className="dos" x={l.x} y={l.y} width="3" height={l.h} fill={l.c} style={{ ["--i" as string]: l.i }} />)}</svg>} />;
}
