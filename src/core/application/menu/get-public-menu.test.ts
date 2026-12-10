import { describe, expect, it } from "vitest";
import { GetPublicMenu } from "@/core/application/menu/get-public-menu";
import type { MenuRepository } from "@/core/application/menu/menu-repository";
import type { MenuTranslationRepository } from "@/core/application/menu/menu-translation-repository";
import { createMoney } from "@/core/domain/shared/money";

// Datos de prueba ficticios.
const repo: MenuRepository = {
  getMenu: async () => ({
    categories: [
      {
        id: "c1",
        name: "Tacos",
        sortOrder: 0,
        items: [
          { id: "a", name: "A", description: "Base text", price: createMoney(100), isAvailable: true, sortOrder: 0 },
          { id: "b", name: "B", price: createMoney(100), isAvailable: false, sortOrder: 1 },
        ],
      },
    ],
  }),
};

const translations: MenuTranslationRepository = {
  getTranslation: async (locale) => (locale === "es" ? { items: { a: { description: "Texto traducido" } } } : null),
};

describe("GetPublicMenu", () => {
  it("aplica las reglas públicas sobre lo que entrega el repositorio", async () => {
    const menu = await new GetPublicMenu(repo, translations).execute("en");
    expect(menu.categories[0].items.map((item) => item.id)).toEqual(["a"]);
  });

  it("en el idioma por defecto muestra el texto base", async () => {
    const menu = await new GetPublicMenu(repo, translations).execute("en");
    expect(menu.categories[0].items[0].description).toBe("Base text");
  });

  it("en otro idioma aplica su traducción", async () => {
    const menu = await new GetPublicMenu(repo, translations).execute("es");
    expect(menu.categories[0].items[0].description).toBe("Texto traducido");
  });
});
