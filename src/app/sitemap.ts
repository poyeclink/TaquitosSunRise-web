import type { MetadataRoute } from "next";
import { INDEXED_PAGES, absoluteUrl, languageAlternates } from "@/presentation/seo/site";

/** Páginas públicas en inglés (canónico) con su versión en español como alternativa. */
export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXED_PAGES.map((path) => ({
    url: absoluteUrl("en", path),
    changeFrequency: path === "/menu" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/menu" || path === "/locations" ? 0.9 : 0.7,
    alternates: { languages: languageAlternates(path) },
  }));
}
