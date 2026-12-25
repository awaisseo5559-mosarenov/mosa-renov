import "@/styles/metiers.css";
import "@/styles/voiles-maconnerie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import PoidsOuverture from "@/components/outils/PoidsOuverture";
import { ouverture as f } from "@/content/fiches/maconnerie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<PoidsOuverture />} decor={<svg className="voile v-poutre" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><mask id="trou-mur"><rect y="-50" width="100" height="160" fill="#fff" /><rect className="trou" x="0" y="20" width="100" height="84" fill="#000" /></mask></defs><g mask="url(#trou-mur)"><rect y="20" width="100" height="82" fill="#cfc6b4" /><path d="M0 34H100M0 48H100M0 62H100M0 76H100M0 90H100M14 20V34M44 20V34M76 20V34M28 34V48M60 34V48M90 34V48M12 48V62M46 48V62M74 48V62M30 62V76M58 62V76M88 62V76M14 76V90M44 76V90M76 76V90" stroke="#b5aa94" strokeWidth="0.35" /></g><rect className="reste" y="-2" width="100" height="22.5" fill="#cfc6b4" /><g className="ipn"><rect x="-2" y="13" width="104" height="8" fill="#51626e" /><rect x="-2" y="12.4" width="104" height="1.5" fill="#2f3f4a" /><rect x="-2" y="20" width="104" height="1.5" fill="#2f3f4a" /></g></svg>} />;
}
