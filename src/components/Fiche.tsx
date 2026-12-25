import { Depense } from "@/components/Blocs";
import Service, { Accords, Comparatif, Conseils, Etapes, Outil, Points } from "@/components/Service";
import { budgetDe, enContenu, type Bloc, type FicheMetier } from "@/lib/fiche";
import "@/styles/banc.css";

function UnBloc({ x, outil }: { x: Bloc; outil: React.ReactNode }) {
  switch (x.b) {
    case "outil": return <Outil o={x} id={x.id} craie={x.craie}>{outil}</Outil>;
    case "tableau": return <Comparatif id={x.id} t={{ ...x, lignes: x.liste.map(([nom, a, b, chemin]) => ({ nom, a, b, chemin })) }} />;
    case "points": return <Points id={x.id} p={{ ...x, liste: x.liste.map(([nom, valeur, texte, chemin, lien]) => ({ nom, valeur, texte, chemin, lien })) }} />;
    case "etapes": return <Etapes d={{ ...x, etapes: x.liste.map(([nom, duree, texte, chemin, lien]) => ({ nom, duree, texte, chemin, lien })) }} />;
    case "accords": return <Accords a={{ ...x, lignes: x.liste.map(([travaux, accord, note, chemin]) => ({ travaux, accord, note, chemin })) }} />;
    case "conseils": return <Conseils p={{ ...x, liste: x.liste.map(([nom, texte, chemin, lien]) => ({ nom, texte, chemin, lien })) }} inverse={!x.droite} cadrage={x.cadrage} />;
  }
}

/** Une page de métier : le contenu vient de la fiche, l'ouverture et l'outil sont propres à la page. */
export default function Fiche({ f, decor, classe, outil }: { f: FicheMetier; decor: React.ReactNode; classe?: string; outil: React.ReactNode }) {
  return (
    <Service c={enContenu(f)} travail={f.travail} classe={classe} decor={decor}>
      {f.blocs.map((x) => <UnBloc key={x.titre} x={x} outil={outil} />)}
      <Depense budget={budgetDe(f)} sujet={f.sujet} />
    </Service>
  );
}
