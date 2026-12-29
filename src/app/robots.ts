import type { MetadataRoute } from "next";
import { absolu, site } from "@/content/site";

/** Les robots des moteurs et des assistants IA sont les bienvenus sauf si NEXT_PUBLIC_INDEXATION vaut « non ». */
export default function robots(): MetadataRoute.Robots {
  if (!site.indexable) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: absolu("/sitemap.xml") };
}
