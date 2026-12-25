import "@/styles/metiers.css";
import "@/styles/voiles-sols.css";
import { metaPage } from "@/components/Blocs";
import Fiche from "@/components/Fiche";
import SupportBeton from "@/components/outils/SupportBeton";
import { beton as f } from "@/content/fiches/sols";

export const metadata = metaPage({ titre: f.meta[0], description: f.meta[1] }, f.chemin);

export default function Page() {
  return <Fiche f={f} classe="" outil={<SupportBeton />} decor={<svg className="voile v-taloche" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><mask id="taloche"><rect width="100" height="100" fill="#fff" />{["M-15 30Q30 -25 115 12", "M115 34Q60 12 -15 58", "M-15 84Q40 28 115 62", "M115 92Q60 60 -15 112"].map((d, i) => <path key={d} pathLength="100" d={d} style={{ "--i": i } as React.CSSProperties} />)}<path pathLength="100" d="M-10 98Q50 80 110 100M-10 2Q50 20 110 -4" style={{ "--i": 4 } as React.CSSProperties} /></mask></defs><g mask="url(#taloche)"><rect width="100" height="100" fill="#b3afa5" /><path d="M0 22Q40 4 100 30M0 48Q50 24 100 56M0 76Q50 52 100 82" fill="none" stroke="#a19d92" strokeWidth="5" opacity="0.6" /></g></svg>} />;
}
