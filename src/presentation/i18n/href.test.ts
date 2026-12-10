import { describe, expect, it } from "vitest";
import { localizeHref, publicPathname, switchLocaleHref } from "./href";

describe("localizeHref", () => {
  it.each([
    ["/", "/es"],
    ["/menu", "/es/menu"],
    ["/menu#taco", "/es/menu#taco"],
    ["/#story", "/es#story"],
  ])("es: %s → %s", (href, expected) => {
    expect(localizeHref("es", href)).toBe(expected);
  });

  it.each(["/", "/menu", "/contact#form"])("en deja %s igual", (href) => {
    expect(localizeHref("en", href)).toBe(href);
  });

  it.each(["#story", "tel:+15551234567", "mailto:hola@example.com", "https://example.com/x"])(
    "no toca %s",
    (href) => {
      expect(localizeHref("es", href)).toBe(href);
    },
  );
});

describe("publicPathname", () => {
  it.each([
    ["/en", "/"],
    ["/en/menu", "/menu"],
    ["/menu", "/menu"],
    ["/english", "/english"],
    ["/es/menu", "/es/menu"],
  ])("%s → %s", (pathname, expected) => {
    expect(publicPathname(pathname)).toBe(expected);
  });
});

describe("switchLocaleHref", () => {
  it.each([
    ["/", "es", "/es"],
    ["/about", "es", "/es/about"],
    ["/es", "en", "/"],
    ["/es/menu", "en", "/menu"],
    ["/es/menu", "es", "/es/menu"],
    ["/menu", "en", "/menu"],
    // Ruta interna del prerender (reescritura a /en).
    ["/en/about", "es", "/es/about"],
    ["/en", "es", "/es"],
  ] as const)("%s → %s = %s", (pathname, target, expected) => {
    expect(switchLocaleHref(pathname, target)).toBe(expected);
  });
});
