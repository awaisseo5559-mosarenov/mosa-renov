import Link from "next/link";
import Ariane from "@/components/Ariane";
import { DevisComplet, PhotoOuverture, Presentation } from "@/components/Blocs";
import DevisRapide from "@/components/DevisRapide";
import JsonLd from "@/components/JsonLd";
import Questions from "@/components/Questions";
import { Outil } from "@/components/Service";
import Sources from "@/components/Sources";
import Titre from "@/components/Titre";
import Voisines from "@/components/Voisines";
import { page } from "@/content/arborescence";
import { dateLisible, type ArticleConseil } from "@/content/conseils";
import { grapheArticle } from "@/lib/schema";
import "@/styles/metiers.css";
import "@/styles/banc.css";
import "@/styles/voiles-conseils.css";
import "@/styles/conseils.css";

/** Un paragraphe où les liens s'écrivent [texte](/adresse/). Une adresse inconnue arrête la construction du site. */
export function Texte({ children }: { children: string }) {
  return <>{children.split(/(\[[^\]]+\]\([^)]+\))/).map((m, i) => { const l = m.match(/^\[([^\]]+)\]\(([^)]+)\)$/); return l ? <Link key={i} href={page(l[2]).chemin}>{l[1]}</Link> : m; })}</>;
}

/** Le gabarit des conseils : réponse courte, outil, puis l'article avec son sommaire. */
export default function Article({ a, outil }: { a: ArticleConseil; outil: React.ReactNode }) {
  return (
    <>
      <JsonLd data={grapheArticle(page(a.chemin), { titre: a.h1, description: a.meta[1], image: `/images/${a.photo[0]}.webp`, date: a.date, faq: a.faq })} />
      <section className="ouverture">
        <div className="ouverture-texte">
          <Ariane chemin={a.chemin} nom={a.court} />
          <h1 className="h1-long"><Titre>{a.h1}</Titre></h1>
          <p>{a.intro}</p>
          <p className="article-date">Vérifié le <time dateTime={a.date}>{dateLisible(a.date)}</time></p>
        </div>
        <PhotoOuverture nom={a.photo[0]} alt={a.photo[1]}><div className="voile v-page" aria-hidden="true"><i /></div></PhotoOuverture>
        <DevisRapide travail={a.travail} />
      </section>
      <Presentation bref={{ texte: a.bref, reperes: a.reperes }} />
      <Outil o={{ titre: a.outil[0], texte: a.outil[1], note: a.outil[2] }} id="outil" craie>{outil}</Outil>
      <div className="article">
        <nav className="article-sommaire" aria-label="Dans cet article">
          <p>Dans cet article</p>
          <ol>{a.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.titre}</a></li>)}</ol>
        </nav>
        <article className="article-corps">
          {a.sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2>{s.titre}</h2>
              {s.p.map((t) => <p key={t}><Texte>{t}</Texte></p>)}
              {s.liste && <dl>{s.liste.map(([n, t]) => <div key={n}><dt>{n}</dt><dd><Texte>{t}</Texte></dd></div>)}</dl>}
              {s.lettre && <blockquote className="article-lettre">{s.lettre.map((t) => <p key={t}>{t}</p>)}</blockquote>}
              {s.fin && <p><Texte>{s.fin}</Texte></p>}
            </section>
          ))}
          {a.sources && <p className="mention article-sources">Sources : <Sources liste={a.sources} />.</p>}
        </article>
      </div>
      <Questions titre="Questions fréquentes" liste={a.faq} />
      <Voisines titre="À lire ensuite" texte="Les pages qui prolongent celle-ci." chemins={a.suite} />
      <DevisComplet travail={a.travail} />
    </>
  );
}
