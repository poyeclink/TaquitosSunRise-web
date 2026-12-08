import { NextResponse, type NextRequest } from "next/server";

/** Dominio propio: muestra el Coming Soon mientras `COMING_SOON=true`. */
const OWN_HOSTS = new Set(["thesunrisetaquitos.com", "www.thesunrisetaquitos.com"]);
const COMING_SOON_PATH = "/coming-soon";

/**
 * Decide qué ve cada dominio (ver docs/arquitectura.md, "Dominios y Coming Soon"):
 * - `*.vercel.app` (producción y previews): sitio completo, con `X-Robots-Tag: noindex`.
 * - Dominio propio con `COMING_SOON=true`: cualquier ruta se reescribe (no redirige) al Coming Soon.
 * - Cualquier otro caso: sitio completo.
 */
export function proxy(request: NextRequest) {
  const host = requestHost(request);

  if (host.endsWith(".vercel.app")) {
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex");
    return response;
  }

  if (!OWN_HOSTS.has(host)) return NextResponse.next();

  const comingSoon = isComingSoonOn();
  const response = comingSoon
    ? NextResponse.rewrite(new URL(COMING_SOON_PATH, request.url))
    : NextResponse.next();
  // Diagnóstico: permite confirmar con `curl -I` si el deploy está leyendo la variable.
  response.headers.set("X-Coming-Soon", comingSoon ? "on" : "off");
  return response;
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
