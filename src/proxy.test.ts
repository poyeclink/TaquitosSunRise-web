import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { config, proxy } from "./proxy";

describe("matcher del proxy", () => {
  const matches = (url: string) => unstable_doesMiddlewareMatch({ config, url });

  it.each(["/", "/menu", "/about", "/contact", "/es/about", "/ruta-que-no-existe"])("intercepta %s", (url) => {
    expect(matches(url)).toBe(true);
  });

  it.each([
    "/_next/static/chunks/main.js",
    "/_next/static/css/app.css",
    "/_next/image?url=%2Ffoto.webp&w=640&q=75",
    "/coming-soon-cover.svg",
    "/secuencias/huevo/0001.webp",
    "/favicon.ico",
    "/icon.svg",
    "/apple-icon.png",
  ])("deja pasar el asset %s", (url) => {
    expect(matches(url)).toBe(false);
  });
});

const visit = (host: string, path = "/menu") =>
  proxy(new NextRequest(`https://${host}${path}`, { headers: { host } }));

const rewriteOf = (response: Response) => response.headers.get("x-middleware-rewrite");
const redirectOf = (response: Response) => response.headers.get("location");
/** `next()` no reescribe ni redirige. */
const passesThrough = (response: Response) => rewriteOf(response) === null && redirectOf(response) === null;

describe("proxy por dominio", () => {
  afterEach(() => vi.unstubAllEnvs());

  it.each(["thesunrisetaquitos.com", "www.thesunrisetaquitos.com", "WWW.TheSunriseTaquitos.com:443"])(
    "%s muestra el Coming Soon en cualquier ruta si COMING_SOON=true",
    (host) => {
      vi.stubEnv("COMING_SOON", "true");
      const response = visit(host, "/about");
      expect(rewriteOf(response)).toMatch(/\/en\/coming-soon$/);
      expect(response.headers.get("x-robots-tag")).toBeNull();
    },
  );

  it("el Coming Soon sale en español bajo /es", () => {
    vi.stubEnv("COMING_SOON", "true");
    expect(rewriteOf(visit("thesunrisetaquitos.com", "/es/about"))).toMatch(/\/es\/coming-soon$/);
    expect(rewriteOf(visit("thesunrisetaquitos.com", "/es"))).toMatch(/\/es\/coming-soon$/);
    expect(rewriteOf(visit("thesunrisetaquitos.com", "/espresso"))).toMatch(/\/en\/coming-soon$/);
  });

  it.each(["TRUE", " true ", '"true"', "1"])("tolera COMING_SOON=%j", (value) => {
    vi.stubEnv("COMING_SOON", value);
    const response = visit("thesunrisetaquitos.com");
    expect(rewriteOf(response)).toMatch(/\/en\/coming-soon$/);
    expect(response.headers.get("x-coming-soon")).toBe("on");
  });

  it("usa x-forwarded-host cuando viene (así llega el dominio en Vercel)", () => {
    vi.stubEnv("COMING_SOON", "true");
    const response = proxy(
      new NextRequest("https://internal/menu", {
        headers: { host: "internal", "x-forwarded-host": "thesunrisetaquitos.com" },
      }),
    );
    expect(rewriteOf(response)).toMatch(/\/en\/coming-soon$/);
  });

  it.each(["false", ""])("el dominio propio muestra el sitio si COMING_SOON=%j", (value) => {
    vi.stubEnv("COMING_SOON", value);
    const response = visit("thesunrisetaquitos.com");
    expect(rewriteOf(response)).toMatch(/\/en\/menu$/);
    expect(response.headers.get("x-coming-soon")).toBe("off");
  });

  it.each(["taquitos-sun-rise-web.vercel.app", "taquitos-sun-rise-web-git-feat-x.vercel.app"])(
    "%s muestra el sitio completo con noindex",
    (host) => {
      vi.stubEnv("COMING_SOON", "true");
      const response = visit(host);
      expect(rewriteOf(response)).toMatch(/\/en\/menu$/);
      expect(response.headers.get("x-robots-tag")).toBe("noindex");
    },
  );
});

describe("proxy por idioma", () => {
  const host = "taquitos-sun-rise-web.vercel.app";

  it("/en y /en/... redirigen (308) a la URL sin prefijo, conservando la query", () => {
    const home = visit(host, "/en");
    expect(home.status).toBe(308);
    expect(new URL(redirectOf(home)!).pathname).toBe("/");

    const page = visit(host, "/en/menu?x=1");
    expect(page.status).toBe(308);
    const target = new URL(redirectOf(page)!);
    expect(target.pathname + target.search).toBe("/menu?x=1");
  });

  it("/es y /es/... pasan tal cual", () => {
    expect(passesThrough(visit(host, "/es"))).toBe(true);
    expect(passesThrough(visit(host, "/es/about"))).toBe(true);
  });

  it("lo demás se reescribe a /en, conservando la query", () => {
    expect(rewriteOf(visit(host, "/"))).toMatch(/\/en$/);
    expect(rewriteOf(visit(host, "/about"))).toMatch(/\/en\/about$/);
    expect(rewriteOf(visit(host, "/menu?x=1"))).toMatch(/\/en\/menu\?x=1$/);
    // Un segmento que solo empieza con "en" no es el prefijo de idioma.
    expect(rewriteOf(visit(host, "/english"))).toMatch(/\/en\/english$/);
  });

  it("el noindex va en cualquier respuesta de *.vercel.app (rewrite, redirect y next)", () => {
    for (const path of ["/about", "/en/about", "/es/about"]) {
      expect(visit(host, path).headers.get("x-robots-tag")).toBe("noindex");
    }
  });

  it("fuera de *.vercel.app no hay noindex", () => {
    expect(visit("localhost:3000", "/about").headers.get("x-robots-tag")).toBeNull();
  });
});
