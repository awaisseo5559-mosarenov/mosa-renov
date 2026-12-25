import type { Article, Choix } from "@/content/prix";

/** La feuille commune à l'ouverture et à l'outil : des lignes, des quantités, et un total qui appartient au client. */
export default function FeuilleDevis({ titre, articles, choix, children }: { titre: string; articles: Article[]; choix: Choix[]; children?: React.ReactNode }) {
  const lignes = articles.flatMap((a) => choix.filter((c) => c.id === a.id).map((c) => ({ ...a, quantite: c.quantite })));
  return (
    <div className="feuille">
      <p className="feuille-titre">{titre}</p>
      <table>
        <tbody>
          {lignes.map((l, i) => (
            <tr key={l.id} style={{ "--i": i } as React.CSSProperties}>
              <th scope="row">{l.nom}<span>{l.astuce}</span></th>
              <td key={l.quantite}>{l.unite ? `${l.quantite} ${l.unite}` : `× ${l.quantite}`}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {children ?? <p className="feuille-total" style={{ "--i": lignes.length } as React.CSSProperties}><span>Budget</span><strong>le vôtre</strong></p>}
    </div>
  );
}
