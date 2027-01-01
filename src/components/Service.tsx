import Image from "next/image";
import Link from "next/link";
import Ariane from "@/components/Ariane";
import { DevisComplet, ListeLiens, PhotoOuverture, Presentation, TableAccords, Tete, type Accord, type Bref, type LienListe } from "@/components/Blocs";
import VuSurChantier from "@/components/Chantier";
import DevisRapide from "@/components/DevisRapide";
import JsonLd from "@/components/JsonLd";
import Questions, { type Question } from "@/components/Questions";
import Region from "@/components/Region";
import Sources from "@/components/Sources";
import Titre from "@/components/Titre";
import Voisines from "@/components/Voisines";
import { page } from "@/content/arborescence";
import type { biens, travaux } from "@/content/demande";
import { grapheService } from "@/lib/schema";
import "@/styles/region.css";

type Source = { nom: string; url: string };
/** Ce que chaque fichier de contenu doit exporter pour devenir une page. */
export type Contenu = {
  chemin: string;
  meta: { titre: string; description: string };
  entree: { court: string; titre: string; texte: string; ancre: string; lien: string; photo: string; alt: string };
  bref: Bref;
  faq: { titre: string; liste: Question[] };
  suite: { titre: string; texte: string };
  cheminsVoisins: string[];
};

type Props = { c: Contenu; decor?: React.ReactNode; classe?: string; ouverture?: string; visuel?: React.ReactNode; travail?: (typeof travaux)[number]; bien?: (typeof biens)[number]; children: React.ReactNode };

/** Le cadre commun : ouverture, barre de devis, réponse courte, questions, pages voisines, formulaire. Le milieu appartient à chaque page. */
export default function Service({ c, decor, classe, ouverture = "", visuel, travail, bien, children }: Props) {
  const { entree } = c;
  return (
    <>
      <JsonLd data={grapheService(page(c.chemin), { titre: c.meta.titre, description: c.meta.description, image: `/images/${entree.photo}.webp`, faq: c.faq.liste, sousServices: c.cheminsVoisins.slice(0, 5).map(page) })} />
      <section className={`ouverture ${ouverture}`}>
        <div className="ouverture-texte">
          <Ariane chemin={c.chemin} nom={entree.court} />
          <h1 className={entree.titre.length > 38 ? "h1-long" : undefined}><Titre>{entree.titre}</Titre></h1>
          <p>{entree.texte}</p>
          <a className="lien" href={entree.ancre}>{entree.lien}</a>
        </div>
        {visuel ?? <PhotoOuverture nom={entree.photo} alt={entree.alt} className={classe}>{decor}</PhotoOuverture>}
        <DevisRapide travail={travail} />
      </section>
      <Presentation bref={c.bref} />
      <VuSurChantier chemin={c.chemin} />
      {children}
      <Region chemin={c.chemin} />
      <Questions titre={c.faq.titre} liste={c.faq.liste} />
      <Voisines titre={c.suite.titre} texte={c.suite.texte} chemins={c.cheminsVoisins} />
      <DevisComplet travail={travail} bien={bien} />
    </>
  );
}

export type Entete = { titre: string; texte: string; note?: string; sources?: Source[] };
/** Un outil interactif, son titre et ses sources. */
export function Outil({ o, id, craie, children }: { o: Entete; id: string; craie?: boolean; children: React.ReactNode }) {
  return (
    <section className={`outil ${craie ? "outil--craie" : ""}`} id={id}>
      <Tete titre={o.titre} texte={o.texte} />
      {children}
      {(o.note || o.sources) && <p className="mention outil-note">{o.note} {o.sources && <>Sources : <Sources liste={o.sources} />.</>}</p>}
    </section>
  );
}

export type Illustre = { titre: string; texte: string; photo: string; alt: string; liste: LienListe[] };
/** Grande photo et conseils, avec leurs liens. */
export function Conseils({ p, inverse = true, cadrage }: { p: Illustre; inverse?: boolean; cadrage?: string }) {
  return (
    <section className={`paris ${inverse ? "paris--inverse" : ""}`}>
      <figure><Image src={`/images/${p.photo}.webp`} alt={p.alt} width={2000} height={1333} sizes="(min-width: 900px) 80vw, 130vw" loading="lazy" quality={75} style={cadrage ? { objectPosition: cadrage } : undefined} /></figure>
      <div className="paris-texte">
        <h2>{p.titre}</h2>
        <p className="garder-intro">{p.texte}</p>
        <ListeLiens liste={p.liste} />
      </div>
    </section>
  );
}

export type Reperes = Entete & { liste: { nom: string; valeur: string; texte: string; chemin?: string; lien?: string }[] };
/** Titre fixe à gauche, points à retenir à droite. */
export function Points({ p, id }: { p: Reperes; id: string }) {
  return (
    <section className="ecarts ecarts--clair" id={id}>
      <div><h2>{p.titre}</h2><p>{p.texte}</p>{p.sources && <p className="mention">Sources : <Sources liste={p.sources} />. Vérifié en décembre 2026.</p>}</div>
      <dl>{p.liste.map((l) => <div key={l.nom}><dt>{l.nom} <strong>{l.valeur}</strong></dt><dd>{l.texte} {l.chemin && <Link href={l.chemin}>{l.lien}</Link>}</dd></div>)}</dl>
    </section>
  );
}

export type Deroule = { titre: string; texte: string; etapes: { nom: string; duree: string; texte: string; chemin?: string; lien?: string }[] };
/** Le chantier dans l'ordre : le temps de chaque étape est dit, la ligne relie les étapes. */
export function Etapes({ d, id = "deroulement" }: { d: Deroule; id?: string }) {
  return (
    <section className="deroule" id={id}>
      <Tete titre={d.titre} texte={d.texte} />
      <ol>{d.etapes.map((e) => <li key={e.nom}><p className="deroule-duree">{e.duree}</p><h3>{e.nom}</h3><p>{e.texte} {e.chemin && <Link href={e.chemin}>{e.lien}</Link>}</p></li>)}</ol>
    </section>
  );
}

export type Autorisations = Entete & { lignes: Accord[] };
export function Accords({ a, id = "autorisations" }: { a: Autorisations; id?: string }) {
  return (
    <section className="accords" id={id}>
      <Tete titre={a.titre} texte={a.texte} />
      <TableAccords lignes={a.lignes} legende={a.titre} />
      <div className="accords-pied">{a.note && <p>{a.note}</p>}{a.sources && <p className="mention">Sources : <Sources liste={a.sources} />. Vérifié en décembre 2026.</p>}</div>
    </section>
  );
}

export type Tableau = Entete & { colonnes: [string, string, string]; lignes: { nom: string; a: string; b: string; chemin?: string }[] };
/** Comparaison en trois colonnes : avant et après, ou deux solutions. */
export function Comparatif({ t, id }: { t: Tableau; id: string }) {
  return (
    <section className="passage" id={id}>
      <Tete titre={t.titre} texte={t.texte} />
      <table>
        <caption className="sr">{t.titre}</caption>
        <thead><tr>{t.colonnes.map((x) => <th key={x} scope="col">{x}</th>)}</tr></thead>
        <tbody>{t.lignes.map((l) => <tr key={l.nom}><th scope="row">{l.chemin ? <Link href={l.chemin}>{l.nom}</Link> : l.nom}</th><td data-nom={t.colonnes[1]}>{l.a}</td><td data-nom={t.colonnes[2]}>{l.b}</td></tr>)}</tbody>
      </table>
      {(t.note || t.sources) && <p className="mention">{t.note} {t.sources && <>Sources : <Sources liste={t.sources} />.</>}</p>}
    </section>
  );
}
