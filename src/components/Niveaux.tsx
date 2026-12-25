import MonBudget from "@/components/MonBudget";
import { prix } from "@/content/accueil";
import { niveaux } from "@/content/appartement";

/** Les trois niveaux côte à côte : durée, contenu, et par où alléger la facture. */
export default function Niveaux() {
  return (
    <div className="niveaux-corps">
      <table className="niveaux-table">
        <thead>
          <tr>
            <td />
            {prix.niveaux.map((n) => <th key={n.id} scope="col">{n.nom}</th>)}
          </tr>
        </thead>
        <tbody>
          <tr className="niveaux-budget">
            <th scope="row">Durée des travaux</th>
            {prix.niveaux.map((n) => <td key={n.id} data-nom={n.nom}><strong>{n.duree}</strong></td>)}
          </tr>
          {niveaux.lignes.map((l) => (
            <tr key={l.nom}>
              <th scope="row">{l.nom}</th>
              {l.v.map((v, i) => <td key={i} data-nom={prix.niveaux[i].nom}>{v}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="niveaux-pied">
        <p>{niveaux.note}</p>
        <MonBudget sujet="rénovation d’appartement" />
      </div>
    </div>
  );
}
