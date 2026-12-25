import Link from "next/link";
import { page } from "@/content/arborescence";
import { typo } from "@/lib/typo";

/** Les pages proches, en fin de page. */
export default function Voisines({ titre, texte, chemins }: { titre: string; texte?: string; chemins: string[] }) {
  return (
    <section className="voisines">
      <div><h2>{typo(titre)}</h2>{texte && <p>{typo(texte)}</p>}</div>
      <ul>{chemins.map((c) => <li key={c}><Link href={c}>{page(c).nom}</Link></li>)}</ul>
    </section>
  );
}
