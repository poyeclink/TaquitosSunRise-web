import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE } from "@/core/domain/shared/locale";

/** Dominio propio: muestra el Coming Soon mientras `COMING_SOON=true`. */
const OWN_HOSTS = new Set(["thesunrisetaquitos.com", "www.thesunrisetaquitos.com"]);
const COMING_SOON_PATH = "/coming-soon";

/** ¿La ruta empieza con ese prefijo de idioma (`/es`, `/es/…`, pero no `/espresso`)? */
const hasPrefix = (pathname: string, locale: string) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`);

/**
 * Decide qué ve cada petición (ver docs/arquitectura.md, "Idiomas (i18n)" y "Dominios y Coming Soon"):
 * - `/en…`: redirección 308 a la URL sin prefijo (el inglés canónico no lleva prefijo).
 * - Dominio propio con `COMING_SOON=true`: cualquier ruta se reescribe (no redirige) al Coming Soon.
 * - `/es…`: pasa tal cual.
 * - Cualquier otra ruta: se reescribe a `/en…` (el inglés es el idioma por defecto; la URL no cambia).
 * - `*.vercel.app` (producción y previews): lo anterior, más `X-Robots-Tag: noindex` en cualquier respuesta.
 */
export function proxy(request: NextRequest) {
  const host = requestHost(request);
  const own = OWN_HOSTS.has(host);
  const comingSoon = own && isComingSoonOn();

  const response = route(request, comingSoon);

  if (host.endsWith(".vercel.app")) response.headers.set("X-Robots-Tag", "noindex");
  // Diagnóstico: permite confirmar con `curl -I` si el deploy está leyendo la variable.
  if (own) response.headers.set("X-Coming-Soon", comingSoon ? "on" : "off");
  return response;
}

function route(request: NextRequest, comingSoon: boolean) {
  const { pathname, search } = request.nextUrl;

  if (hasPrefix(pathname, DEFAULT_LOCALE)) {
    const bare = pathname.slice(DEFAULT_LOCALE.length + 1) || "/";
    return NextResponse.redirect(new URL(bare + search, request.url), 308);
  }

  const spanish = hasPrefix(pathname, "es");
  if (comingSoon) {
    return NextResponse.rewrite(new URL(`/${spanish ? "es" : DEFAULT_LOCALE}${COMING_SOON_PATH}`, request.url));
  }
  if (spanish) return NextResponse.next();

  return NextResponse.rewrite(new URL(`/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}${search}`, request.url));
}

/** Vercel manda el dominio original en `x-forwarded-host`; `host` queda de respaldo. */
function requestHost(request: NextRequest) {
  const raw = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
  return raw.split(",")[0].trim().toLowerCase().replace(/:\d+$/, "");
}

/** Acepta `true`, `TRUE`, `"true"`, ` true ` o `1`: un typo en el panel de Vercel no debe apagarlo. */
function isComingSoonOn() {
  const value = (process.env.COMING_SOON ?? "").trim().replace(/^["']|["']$/g, "").toLowerCase();
  return value === "true" || value === "1";
}

export const config = {
  // Fuera: todo `_next/` (JS, CSS, imágenes optimizadas) y cualquier archivo con extensión
  // (svg, webp, ico, fuentes, robots.txt…), para que el Coming Soon cargue sus estilos e imágenes.
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
