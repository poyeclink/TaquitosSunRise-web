import { DEFAULT_LOCALE, type Locale } from "@/core/domain/shared/locale";

/** Sin prefijo de idioma: anclas, `tel:`, `mailto:` y URLs absolutas. */
const EXTERNAL = /^(#|[a-z][a-z0-9+.-]*:)/i;

/**
 * Convierte un enlace interno al idioma pedido. El inglés (por defecto) no lleva prefijo;
 * el español lleva `/es`. Seguro para Client Components (sin imports de servidor).
 */
export function localizeHref(locale: Locale, href: string): string {
  if (locale === DEFAULT_LOCALE || EXTERNAL.test(href) || !href.startsWith("/")) return href;
  // "/" y "/#ancla" no dejan una barra suelta: "/es" y "/es#ancla".
  return `/es${href.replace(/^\/(?=[#?]|$)/, "")}`;
}

/**
 * Quita un `/en` inicial. El inglés se reescribe internamente a `/en/...` (ver `src/proxy.ts`):
 * al prerenderizar, `usePathname()` puede devolver esa ruta interna en vez de la URL pública.
 */
export function publicPathname(pathname: string): string {
  return pathname === "/en" ? "/" : pathname.startsWith("/en/") ? pathname.slice(3) : pathname;
}

/** Misma página en otro idioma: quita el prefijo `/es` si lo hay y aplica el del idioma destino. */
export function switchLocaleHref(pathname: string, target: Locale): string {
  const path = publicPathname(pathname);
  const bare = path === "/es" ? "/" : path.startsWith("/es/") ? path.slice(3) : path;
  return localizeHref(target, bare);
}
