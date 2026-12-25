export default function Sources({ liste }: { liste: { nom: string; url: string }[] }) {
  return <>{liste.map((s, i) => <span key={s.url}>{i > 0 && ", "}<a href={s.url} rel="noopener" target="_blank">{s.nom}</a></span>)}</>;
}
