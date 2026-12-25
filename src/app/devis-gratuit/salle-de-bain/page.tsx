import "@/styles/metiers.css";
import "@/styles/voiles-conseils.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import LignesDevis from "@/components/outils/LignesDevis";
import { modeleBain } from "@/content/devis-modeles";
import { devisBain as f } from "@/content/fiches/devis2";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<LignesDevis m={modeleBain} />} decor={
    <svg className="voile v-releve" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect className="fond" x="-300" y="-200" width="1200" height="800" />{["M170 90H430V310H260M210 310H170V90", "M170 90H270V190H170", "M190 230H236V290H190Z", "M330 100H420V150H330Z", "M400 210a24 30 0 1 0 .1 0", "M170 60H430M170 52V68M430 52V68", "M460 90V310M452 90H468M452 310H468"].map((d, i) => <path key={d} d={d} pathLength="100" style={{ "--i": i } as React.CSSProperties} />)}</svg>} />;
}
