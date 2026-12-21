import { LOCALES, type Locale } from "@/core/domain/shared/locale";
import { localizeHref } from "@/presentation/i18n/href";

/** Dominio público del sitio: base de canonical, hreflang, sitemap y datos estructurados. */
export const SITE_URL = "https://thesunrisetaquitos.com";

/**
 * El menú se está terminando: mientras sea `true`, `/menu` muestra "Coming soon", no se indexa
 * y no se anuncia en los datos estructurados. Apágalo para publicar el menú.
 */
export const MENU_COMING_SOON = true;

/** Páginas públicas que se indexan (sin prefijo de idioma). El Coming Soon y el 404 quedan fuera. */
export const INDEXED_PAGES = (["/", "/menu", "/locations", "/about", "/contact"] as const).filter(
  (path) => !(MENU_COMING_SOON && path === "/menu"),
);

/** URL absoluta de una página en un idioma: `absoluteUrl("es", "/menu")` → `https://…/es/menu`. */
export function absoluteUrl(locale: Locale, path: string): string {
  const href = localizeHref(locale, path);
  return href === "/" ? SITE_URL : `${SITE_URL}${href}`;
}

/** La misma página en cada idioma, para hreflang (`x-default` = inglés). */
export function languageAlternates(path: string): Record<Locale | "x-default", string> {
  const entries = LOCALES.map((locale) => [locale, absoluteUrl(locale, path)] as const);
  return { ...Object.fromEntries(entries), "x-default": absoluteUrl("en", path) } as Record<Locale | "x-default", string>;
}

/** Imagen para compartir en redes (`public/og/`), 1200 × 630: logo y el taco del hero. */
export const SHARE_IMAGE = { url: `${SITE_URL}/og/sunrise-taquitos.jpg`, width: 1200, height: 630 } as const;

/** Locale de Open Graph (`og:locale`): el sitio sirve a clientes en Texas. */
export const OG_LOCALE: Record<Locale, string> = { en: "en_US", es: "es_US" };
