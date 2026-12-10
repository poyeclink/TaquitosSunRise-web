import type { Metadata } from "next";
import { LOCALES, type Locale } from "@/core/domain/shared/locale";
import { siteContent } from "@/presentation/components/site-content";
import { OG_LOCALE, SHARE_IMAGE, absoluteUrl, languageAlternates } from "@/presentation/seo/site";

/**
 * Metadata de una página: título, descripción, canonical, alternativas de idioma (hreflang)
 * y la tarjeta para compartir en redes (Open Graph / X).
 * `path` va sin prefijo ("/", "/about"…). El inglés es el canónico y el `x-default`.
 * Sin `title`, la página usa el título por defecto del layout.
 */
export function pageMetadata(
  locale: Locale,
  path: string,
  { title, description }: { title?: string | { absolute: string }; description?: string },
): Metadata {
  const url = absoluteUrl(locale, path);
  const shareTitle = typeof title === "string" ? `${title} · Sunrise Taquitos` : title?.absolute;
  const image = { ...SHARE_IMAGE, alt: siteContent[locale].shareImageAlt };

  return {
    // Sin claves `undefined`: un `title: undefined` borraba el título por defecto del layout.
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: "Sunrise Taquitos",
      url,
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((other) => other !== locale).map((other) => OG_LOCALE[other]),
      ...(shareTitle ? { title: shareTitle } : {}),
      ...(description ? { description } : {}),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      ...(shareTitle ? { title: shareTitle } : {}),
      ...(description ? { description } : {}),
      images: [image],
    },
  };
}
