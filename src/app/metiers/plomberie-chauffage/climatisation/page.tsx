import "@/styles/metiers.css";
import "@/styles/voiles-plomberie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import GroupeExterieur from "@/components/outils/GroupeExterieur";
import { climatisation as f } from "@/content/fiches/plomberie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<GroupeExterieur />} decor={<svg className="voile v-air" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{Array.from({ length: 7 }, (_, i) => { const y = i * 14.6 - 2; return <path key={i} d={`M-16 ${y}Q10 ${y - 5} 34 ${y}T84 ${y}T118 ${y}V${y + 23}Q94 ${y + 18} 68 ${y + 23}T18 ${y + 23}T-16 ${y + 23}Z`} style={{ "--i": i } as React.CSSProperties} />; })}</svg>} />;
}
