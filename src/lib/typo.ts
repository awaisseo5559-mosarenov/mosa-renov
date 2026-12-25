/** Espaces insécables de la typographie française, appliquées à tout un bloc de contenu. */
const regler = (s: string) =>
  s
    .replace(/ ([:;?!»€%])/g, " $1")
    .replace(/« /g, "« ")
    .replace(/(\d) (\d{3})\b/g, "$1 $2")
    .replace(/(\d) (m²|semaines?|mois|ans?|jours?)/g, "$1 $2");

export function typo<T>(v: T): T {
  if (typeof v === "string") {
    return (v.startsWith("/") || v.startsWith("http") ? v : regler(v)) as T;
  }
  if (Array.isArray(v)) return v.map(typo) as T;
  if (v && typeof v === "object") {
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, typo(x)])) as T;
  }
  return v;
}
