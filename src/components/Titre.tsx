/** Garde « Île-de-France » d'un seul tenant dans les grands titres. */
export default function Titre({ children }: { children: string }) {
  const [avant, ...suite] = children.split("Île-de-France");
  return <>{avant}{suite.map((s, i) => <span key={i}><span className="insecable">Île-de-France</span>{s}</span>)}</>;
}
