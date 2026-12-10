import type { MetadataRoute } from "next";
import { SITE_URL } from "@/presentation/seo/site";

/** Todo el sitio público es indexable; el Coming Soon lleva su propio `noindex`. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
