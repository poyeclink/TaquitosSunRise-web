import { describe, expect, it } from "vitest";
import type { Menu } from "@/core/domain/menu/menu";
import type { Location } from "@/core/domain/restaurant/location";
import type { RestaurantProfile } from "@/core/domain/restaurant/restaurant";
import { createMoney } from "@/core/domain/shared/money";
import { absoluteUrl, languageAlternates } from "@/presentation/seo/site";
import { menuGraph, restaurantGraph, serializeJsonLd } from "@/presentation/seo/structured-data";

const day = (opens: string, closes: string) => ({ opens, closes });

const spring: Location = {
  id: "spring",
  name: "Spring",
  address: { street: "1 Main St", city: "Spring", state: "TX", zip: "77388" },
  phone: "(281) 528-2181",
  hours: {
    mon: day("06:00", "14:00"),
    tue: day("06:00", "14:00"),
    wed: day("06:00", "14:00"),
    thu: day("06:00", "14:00"),
    fri: day("06:00", "14:00"),
    sat: day("07:00", "14:00"),
    sun: null,
  },
  coordinates: { lat: 30, lng: -95 },
};

const pending: Location = { ...spring, id: "new", name: "New", phone: null, hours: null };

const profile: RestaurantProfile = {
  name: "Sunrise Taquitos",
  tagline: "The homemade way",
  foundedYear: 1988,
  mission: "",
  vision: "",
  pillars: [],
  locations: [spring, pending],
  email: "hola@sunrise.test",
  socials: [{ network: "facebook", handle: "@sunrise", url: "https://facebook.com/sunrise" }],
};

type Node = Record<string, unknown>;
const graphOf = (data: Record<string, unknown>) => data["@graph"] as Node[];

describe("absoluteUrl / languageAlternates", () => {
  it("arma URLs absolutas sin barra final en el inicio", () => {
    expect(absoluteUrl("en", "/")).toBe("https://thesunrisetaquitos.com");
    expect(absoluteUrl("es", "/")).toBe("https://thesunrisetaquitos.com/es");
    expect(absoluteUrl("es", "/menu")).toBe("https://thesunrisetaquitos.com/es/menu");
  });

  it("incluye cada idioma y el x-default en inglés", () => {
    expect(languageAlternates("/about")).toEqual({
      en: "https://thesunrisetaquitos.com/about",
      es: "https://thesunrisetaquitos.com/es/about",
      "x-default": "https://thesunrisetaquitos.com/about",
    });
  });
});

describe("restaurantGraph", () => {
  const [brand, springNode, pendingNode] = graphOf(restaurantGraph(profile, "en", "Good taquitos"));

  it("describe la marca con sus redes y año de fundación", () => {
    expect(brand).toMatchObject({ "@type": "Organization", name: "Sunrise Taquitos", foundingDate: "1988" });
    expect(brand.sameAs).toEqual(["https://facebook.com/sunrise"]);
    expect(brand.email).toBe("hola@sunrise.test");
  });

  it("agrupa los días con el mismo horario y omite los cerrados", () => {
    expect(springNode).toMatchObject({ "@type": "Restaurant", name: "Sunrise Taquitos Spring", telephone: "+12815282181" });
    expect(springNode.openingHoursSpecification).toEqual([
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "06:00",
        closes: "14:00",
      },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday"], opens: "07:00", closes: "14:00" },
    ]);
  });

  it("no inventa teléfono ni horario si la sucursal aún no los tiene", () => {
    expect(pendingNode).not.toHaveProperty("telephone");
    expect(pendingNode).not.toHaveProperty("openingHoursSpecification");
  });
});

describe("menuGraph", () => {
  const menu: Menu = {
    categories: [
      {
        id: "coffee",
        name: "Coffee",
        sortOrder: 1,
        items: [
          {
            id: "latte",
            name: "Latte",
            price: createMoney(449),
            variants: [
              { label: "Regular", price: createMoney(449) },
              { label: "Large", price: createMoney(499) },
            ],
            isAvailable: true,
            sortOrder: 1,
          },
          { id: "taco", name: "Taco", description: "Egg", price: createMoney(355), isAvailable: true, sortOrder: 2 },
        ],
      },
    ],
  };

  it("lleva cada platillo con su precio (y uno por tamaño)", () => {
    const section = (menuGraph(menu, "es", "Menú").hasMenuSection as Node[])[0];
    const [latte, taco] = section.hasMenuItem as Node[];
    expect(latte.offers).toEqual([
      { "@type": "Offer", name: "Regular", price: "4.49", priceCurrency: "USD" },
      { "@type": "Offer", name: "Large", price: "4.99", priceCurrency: "USD" },
    ]);
    expect(taco).toMatchObject({ name: "Taco", description: "Egg", offers: { price: "3.55", priceCurrency: "USD" } });
  });
});

describe("serializeJsonLd", () => {
  it("escapa < para que el texto no pueda cerrar el <script>", () => {
    expect(serializeJsonLd({ name: "</script><script>" })).not.toContain("<");
  });
});
