import Link from "next/link";
import { page } from "@/content/arborescence";
import { parPage, photos, type NomPhoto } from "@/content/chantiers";
import "@/styles/chantiers.css";

/** Une vraie photo de chantier, en deux tailles. */
export function PhotoChantier({ nom, sizes, vite }: { nom: NomPhoto; sizes: string; vite?: boolean }) {
  const p = photos[nom], src = `/images/chantiers/${nom}`, large = "large" in p;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`${src}-s.webp`} srcSet={`${src}-s.webp ${large ? 900 : 600}w, ${src}.webp 1200w`} sizes={sizes} width={1200} height={large ? 800 : 1600} alt={p.alt} loading={vite ? "eager" : "lazy"} decoding="async" />
  );
}

/** Trois photos du sujet de la page. Rien ne s'affiche là où nous n'en avons pas. */
export default function VuSurChantier({ chemin }: { chemin: string }) {
  const c = parPage[chemin];
  if (!c) return null;
  return (
    <section className="vu">
      <div className="vu-texte">
        <h2>{c.titre}</h2>
        <p>Des photos prises sur place, au téléphone, pendant les travaux ou juste après.</p>
        <Link className="lien" href="/realisations/">{page("/realisations/").nom}</Link>
      </div>
      <ul>
        {c.photos.map((n, i) => (
          <li key={n} style={{ "--o": i } as React.CSSProperties}>
            <figure><div><PhotoChantier nom={n} sizes="(max-width: 699px) 72vw, (max-width: 1099px) 32vw, 24vw" /></div><figcaption>{photos[n].legende}</figcaption></figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
