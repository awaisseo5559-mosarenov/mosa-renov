import Link from "next/link";
import { metaPage } from "@/components/Blocs";
import Legal from "@/components/Legal";
import { page } from "@/content/arborescence";
import { themes } from "@/content/faq";
import { absolu } from "@/content/site";
import { graphePage } from "@/lib/schema";

const C = "/faq/";
export const metadata = metaPage({ titre: "Questions fréquentes sur la rénovation | Mosa Renov", description: "Rénovation à Paris et en Île-de-France : devis, prix, durée du chantier, copropriété, autorisations, garanties et aides. Les réponses aux questions fréquentes." }, C);

const schema = (() => {
  const base = graphePage(page(C)) as Record<string, unknown>;
  const { "@context": ctx, ...ariane } = base;
  return { "@context": ctx, "@graph": [ariane, { "@type": "FAQPage", "@id": `${absolu(C)}#questions`, mainEntity: themes.flatMap((t) => t.liste).map(({ q, r }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) }] };
})();

export default function Page() {
  return (
    <Legal chemin={C} classe="legal--faq" schema={schema} titre="Vos questions sur la rénovation" chapo="Les questions qu’on nous pose le plus, du premier devis à la fin des garanties. Chaque réponse mène à la page qui va plus loin.">
      <nav className="faq-themes" aria-label="Les thèmes">
        <ul>{themes.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.titre}</a></li>)}</ul>
      </nav>
      {themes.map((t) => (
        <section key={t.id} id={t.id} className="faq">
          <h2>{t.titre}</h2>
          <div>
            {t.liste.map((x) => (
              <details key={x.q} name={t.id}>
                <summary><h3>{x.q}</h3></summary>
                <p>{x.r} {x.chemin && <Link href={x.chemin}>{x.lien}</Link>}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
      <section>
        <h2>Votre question n’est pas ici ?</h2>
        <p>Posez-la dans la barre ci-dessous ou passez par la <Link href="/contact/">page contact</Link> : nous vous répondons en vous rappelant. Pour préparer un chantier, lisez aussi <Link href="/conseils/">nos conseils</Link>. Pour un projet précis, le plus simple reste la <Link href="/devis-gratuit/">visite et le devis gratuits</Link>.</p>
      </section>
    </Legal>
  );
}
