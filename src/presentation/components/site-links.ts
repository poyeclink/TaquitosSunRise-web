import type { Locale } from "@/core/domain/shared/locale";
import { localizeHref } from "@/presentation/i18n/href";

/** Aplica el prefijo de idioma a una lista de enlaces (los textos salen de `site-content`). */
export const localizeLinks = <T extends { readonly href: string }>(locale: Locale, links: readonly T[]) =>
  links.map((link) => ({ ...link, href: localizeHref(locale, link.href) }));

/**
 * ¿El enlace (ya localizado) corresponde a la página actual? `pathname` es la URL del navegador,
 * así que sirve igual en inglés y en `/es`. Los enlaces con ancla (#) nunca se marcan.
 */
export const isCurrent = (pathname: string, href: string) => !href.includes("#") && pathname === href;
