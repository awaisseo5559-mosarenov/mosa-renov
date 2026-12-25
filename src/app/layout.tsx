import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import { site } from "@/content/site";
import Entete from "@/components/Entete";
import PiedDePage from "@/components/PiedDePage";
import Defilement from "@/components/Defilement";
import { scriptAnim } from "@/lib/anim";
import "./globals.css";

// Newsreader (licence OFL), coupe de titrage, limitée au latin : 22 Ko.
const titrage = localFont({ src: "../polices/newsreader-titre.woff2", weight: "400", variable: "--police-titre", display: "swap" });
const texte = Instrument_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--police-texte", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.nom,
  robots: site.indexable
    ? { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } }
    : { index: false, follow: false },
  openGraph: { siteName: site.nom, locale: "fr_FR", type: "website" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
  // Code fourni par Google Search Console, à renseigner au lancement. Absent : aucune balise.
  ...(process.env.GOOGLE_SITE_VERIFICATION && { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }),
};

export const viewport: Viewport = { themeColor: "#eef1f2", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${titrage.variable} ${texte.variable}`}>
      <body>
        {/* Dans body et pas dans head : un hébergeur qui ajoute une ligne dans head (Netlify) ferait échouer l’hydratation et couperait les animations. */}
        <script dangerouslySetInnerHTML={{ __html: scriptAnim }} />
        <a className="evitement" href="#contenu">Aller au contenu</a>
        <Entete />
        <main id="contenu">{children}</main>
        <PiedDePage />
        <Defilement />
      </body>
    </html>
  );
}
