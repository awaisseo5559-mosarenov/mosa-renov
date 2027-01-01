import type { MetadataRoute } from "next";
import { pages } from "@/content/arborescence";
import { articles } from "@/content/conseils";
import { photos as chantiers } from "@/content/chantiers";
import { fiches } from "@/content/fiches";
import { absolu, mentionsPretes } from "@/content/site";

const photos = new Map<string, string>([...fiches.map((f) => [f.chemin, f.photo[0]] as const), ...articles.map((a) => [a.chemin, a.photo[0]] as const)]);
const dates = new Map(articles.map((a) => [a.chemin, a.date]));

/** Seules les pages dont le contenu est terminé (`pret: true`) sont déclarées. La date n'est donnée que là où elle est vraie : les conseils. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absolu("/"), images: [absolu("/images/salle-a-manger-haussmannienne.webp")] },
    ...pages.filter((p) => p.pret && (mentionsPretes || p.chemin !== "/mentions-legales/")).map(({ chemin: c }) => ({
      url: absolu(c),
      ...(photos.has(c) && { images: [absolu(`/images/${photos.get(c)}.webp`)] }),
      ...(c === "/realisations/" && { images: Object.keys(chantiers).map((n) => absolu(`/images/chantiers/${n}.webp`)) }),
      ...(dates.has(c) && { lastModified: dates.get(c) }),
    })),
  ];
}
