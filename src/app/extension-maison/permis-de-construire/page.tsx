import "@/styles/metiers.css";
import "@/styles/voiles-extension.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import DemarcheSurface from "@/components/outils/DemarcheSurface";
import { permis as f } from "@/content/fiches/extension";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<DemarcheSurface sorte="permis" />} decor={<div className="voile v-tampon" aria-hidden="true"><svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice"><path pathLength="100" d="M60 40H340V200H60Z" /><path pathLength="100" d="M90 160H170V90L210 60L250 90V160H330" style={{ "--d": "0.15s" } as React.CSSProperties} /><path pathLength="100" d="M190 160V125H230V160M60 180H340" style={{ "--d": "0.3s" } as React.CSSProperties} /></svg><b>Accordé</b></div>} />;
}
