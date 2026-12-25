import "@/styles/metiers.css";
import "@/styles/voiles-plomberie.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import TestCompteur from "@/components/outils/TestCompteur";
import { fuite as f } from "@/content/fiches/plomberie";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<TestCompteur />} decor={<svg className="voile v-ondes" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><mask id="onde"><rect width="100" height="100" fill="#fff" /><circle cx="50" cy="52" r="95" fill="#000" /></mask><rect width="100" height="100" fill="#2b5f86" mask="url(#onde)" /><g className="ronds">{[0, 1, 2].map((i) => <circle key={i} cx="50" cy="52" r="95" style={{ "--i": i } as React.CSSProperties} />)}</g><path className="goutte" d="M50 44Q45 51 50 54Q55 51 50 44Z" /></svg>} />;
}
