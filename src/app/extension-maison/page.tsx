import "@/styles/metiers.css";
import "@/styles/voiles-extension.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import QuelleExtension from "@/components/outils/QuelleExtension";
import { extension as f } from "@/content/fiches/extension";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<QuelleExtension />} decor={<div className="voile v-plan" aria-hidden="true"><svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice"><path pathLength="100" d="M170 60H330V190H170Z" /><path pathLength="100" d="M250 60V130H330M170 130H220" style={{ "--d": "0.2s" } as React.CSSProperties} /><path pathLength="100" d="M200 190V170M280 60V80" style={{ "--d": "0.35s" } as React.CSSProperties} /><path className="neuve" d="M80 110H170V190H80Z" /></svg></div>} />;
}
