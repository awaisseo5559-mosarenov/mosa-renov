import Link from "next/link";

export type Question = { q: string; r: string; chemin?: string; lien?: string };

export default function Questions({ titre, liste }: { titre: string; liste: Question[] }) {
  return (
    <section className="faq" id="questions">
      <h2>{titre}</h2>
      <div>
        {liste.map((f, i) => (
          <details key={f.q} name="questions" open={i === 0}>
            <summary><h3>{f.q}</h3></summary>
            <p>{f.r} {f.chemin && <Link href={f.chemin}>{f.lien}</Link>}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
