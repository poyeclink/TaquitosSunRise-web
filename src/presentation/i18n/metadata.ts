import type { Metadata } from "next";
import type { Locale } from "@/core/domain/shared/locale";
import { localizeHref } from "./href";

/**
 * Metadata de una página con sus alternativas de idioma (hreflang).
 * `path` va sin prefijo ("/", "/about"…). El inglés es el canónico y el `x-default`.
 * Sin `title`, la página usa el título por defecto del layout.
 */
export function pageMetadata(
  locale: Locale,
  path: string,
  { title, description }: { title?: string | { absolute: string }; description?: string },
): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: localizeHref(locale, path),
      languages: {
        en: localizeHref("en", path),
        es: localizeHref("es", path),
        "x-default": localizeHref("en", path),
      },
    },
  };
}
