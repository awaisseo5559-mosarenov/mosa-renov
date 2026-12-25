import "@/styles/metiers.css";
import { Depense, metaPage } from "@/components/Blocs";
import LumiereRasante from "@/components/LumiereRasante";
import Service, { Comparatif, Conseils, Etapes, Outil, Points } from "@/components/Service";
import * as c from "@/content/peinture";

export const metadata = metaPage(c.meta, c.chemin);
const teintes = ["#5b7263", "#c9924e", "#1c3f94", "#e6c596", "#8a5a44"];

export default function Peinture() {
  return (
    <Service c={c} travail="les peintures et les sols" ouverture="ouverture--droite" classe="peintre" decor={<div className="rouleaux" aria-hidden="true">{teintes.map((t, i) => <i key={t} style={{ "--i": i, "--c": t } as React.CSSProperties} />)}</div>}>
      <Outil o={c.lumiere} id="lumiere" craie><LumiereRasante /></Outil>
      <Comparatif t={c.finitions} id="finitions" />
      <Points p={c.prestations} id="prestations" />
      <Conseils p={c.conseils} cadrage="40% 50%" />
      <Etapes d={c.deroule} />
      <Depense budget={c.budget} sujet="peinture" />
    </Service>
  );
}
