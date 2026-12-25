import "@/styles/metiers.css";
import "@/styles/voiles-menuiserie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import NicheMesure from "@/components/outils/NicheMesure";
import { menuiserie as f } from "@/content/fiches/menuiserie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="menuisier" outil={<NicheMesure />} decor={<svg className="voile v-peigne" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g><path className="ga" fill="#c9924e" d={`M0 0H40${[0, 1, 2, 3, 4].map((i) => `V${i * 20 + 5}H60V${i * 20 + 15}H40`).join("")}V100H0Z`} /><path className="dr" fill="#9a6a32" d={`M100 0H40${[0, 1, 2, 3, 4].map((i) => `V${i * 20 + 5}H60V${i * 20 + 15}H40`).join("")}V100H100Z`} />{[2, 9, 18, 24, 33, 46, 52, 61, 73, 79, 88, 95].map((y, i) => <path key={y} className={`veine ${i % 2 ? "ga" : "dr"}`} d={i % 2 ? `M0 ${y}q20 ${(i % 3) - 1} 39 0` : `M61 ${y}q20 ${1 - (i % 3)} 39 0`} />)}</g></svg>} />;
}
