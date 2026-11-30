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
  const host = (request.headers.get("host") ?? "").toLowerCase().replace(/:\d+$/, "");

  if (host.endsWith(".vercel.app")) {
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex");
    return response;
  }

  if (OWN_HOSTS.has(host) && process.env.COMING_SOON === "true") {
    return NextResponse.rewrite(new URL(COMING_SOON_PATH, request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Fuera: todo `_next/` (JS, CSS, imágenes optimizadas) y cualquier archivo con extensión
  // (svg, webp, ico, fuentes, robots.txt…), para que el Coming Soon cargue sus estilos e imágenes.
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
