import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { config, proxy } from "./proxy";

describe("matcher del proxy", () => {
  const matches = (url: string) => unstable_doesMiddlewareMatch({ config, url });

  it.each(["/", "/menu", "/nosotros", "/contacto", "/ruta-que-no-existe"])("intercepta %s", (url) => {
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

describe("proxy por dominio", () => {
  afterEach(() => vi.unstubAllEnvs());

  it.each(["thesunrisetaquitos.com", "www.thesunrisetaquitos.com", "WWW.TheSunriseTaquitos.com:443"])(
    "%s muestra el Coming Soon en cualquier ruta si COMING_SOON=true",
    (host) => {
      vi.stubEnv("COMING_SOON", "true");
      const response = visit(host, "/nosotros");
      expect(rewriteOf(response)).toMatch(/\/coming-soon$/);
      expect(response.headers.get("x-robots-tag")).toBeNull();
    },
  );

  it.each(["TRUE", " true ", '"true"', "1"])("tolera COMING_SOON=%j", (value) => {
    vi.stubEnv("COMING_SOON", value);
    const response = visit("thesunrisetaquitos.com");
    expect(rewriteOf(response)).toMatch(/\/coming-soon$/);
    expect(response.headers.get("x-coming-soon")).toBe("on");
  });

  it("usa x-forwarded-host cuando viene (así llega el dominio en Vercel)", () => {
    vi.stubEnv("COMING_SOON", "true");
    const response = proxy(
      new NextRequest("https://internal/menu", {
        headers: { host: "internal", "x-forwarded-host": "thesunrisetaquitos.com" },
      }),
    );
    expect(rewriteOf(response)).toMatch(/\/coming-soon$/);
  });

  it.each(["false", ""])("el dominio propio muestra el sitio si COMING_SOON=%j", (value) => {
    vi.stubEnv("COMING_SOON", value);
    const response = visit("thesunrisetaquitos.com");
    expect(rewriteOf(response)).toBeNull();
    expect(response.headers.get("x-coming-soon")).toBe("off");
  });

  it.each(["taquitos-sun-rise-web.vercel.app", "taquitos-sun-rise-web-git-feat-x.vercel.app"])(
    "%s muestra el sitio completo con noindex",
    (host) => {
      vi.stubEnv("COMING_SOON", "true");
      const response = visit(host);
      expect(rewriteOf(response)).toBeNull();
      expect(response.headers.get("x-robots-tag")).toBe("noindex");
    },
  );
});
