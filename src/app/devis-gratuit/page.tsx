import "@/styles/metiers.css";
import "@/styles/voiles-entreprise.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import LireDevis from "@/components/outils/LireDevis";
import { devis as f } from "@/content/fiches/entreprise";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

const lignes = ["55%", "80%", "68%", "86%", "60%", "74%", "40%"];

export default function Page() {
  return <Fiche f={f} classe="" outil={<LireDevis />} decor={
    <div className="voile v-feuille" aria-hidden="true">
      <div>
        {lignes.map((w, i) => <i key={i} style={{ "--i": i, "--w": w } as React.CSSProperties} />)}
        <svg viewBox="0 0 120 40"><path pathLength="100" d="M4 30C14 8 22 6 20 22S30 36 38 18 50 6 52 24 62 30 70 16 84 14 86 26 100 20 116 12" /></svg>
      </div>
    </div>} />;
}
