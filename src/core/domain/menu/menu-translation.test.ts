import { describe, expect, it } from "vitest";
import type { Menu } from "@/core/domain/menu/menu";
import { translateMenu } from "@/core/domain/menu/menu-translation";
import { createMoney } from "@/core/domain/shared/money";

// Datos de prueba ficticios: solo validan la regla, no son el menú real.
const menu: Menu = {
  categories: [
    {
      id: "tacos",
      name: "Tacos",
      sortOrder: 0,
      items: [
        {
          id: "build",
          name: "Build Your Own",
          description: "Pick two fillings.",
          price: createMoney(355),
          optionGroups: [{ id: "fillings", name: "Fillings", selection: "many", choices: [{ name: "Egg" }, { name: "Bacon" }] }],
          isAvailable: true,
          sortOrder: 0,
        },
        {
          id: "new-item",
          name: "New Item",
          description: "Not translated yet.",
          price: createMoney(500),
          variants: [
            { label: "Regular", price: createMoney(500) },
            { label: "Large", price: createMoney(600) },
          ],
          isAvailable: false,
          sortOrder: 1,
        },
      ],
    },
  ],
};

describe("translateMenu", () => {
  const translated = translateMenu(menu, {
    categories: { tacos: { description: "Hechos al momento." } },
    items: { build: { description: "Elige dos rellenos." } },
    optionGroups: { fillings: "Rellenos" },
    choices: { Egg: "Huevo" },
    variants: { Large: "Grande" },
  });
  const [build, newItem] = translated.categories[0].items;

  it("traduce textos por id y conserva lo que no tiene traducción", () => {
    expect(translated.categories[0]).toMatchObject({ name: "Tacos", description: "Hechos al momento." });
    expect(build).toMatchObject({ name: "Build Your Own", description: "Elige dos rellenos." });
    expect(newItem.description).toBe("Not translated yet.");
  });

  it("traduce grupos, elecciones y tamaños sin tocar precios", () => {
    expect(build.optionGroups?.[0]).toMatchObject({ name: "Rellenos", choices: [{ name: "Huevo" }, { name: "Bacon" }] });
    expect(newItem.variants).toEqual([
      { label: "Regular", price: createMoney(500) },
      { label: "Grande", price: createMoney(600) },
    ]);
  });

  it("no cambia ids, orden ni disponibilidad", () => {
    expect(translated.categories[0].items.map(({ id, sortOrder, isAvailable }) => ({ id, sortOrder, isAvailable }))).toEqual([
      { id: "build", sortOrder: 0, isAvailable: true },
      { id: "new-item", sortOrder: 1, isAvailable: false },
    ]);
  });

  it("una traducción con un campo vacío no borra el texto base", () => {
    const result = translateMenu(menu, { items: { build: { description: undefined } } });
    expect(result.categories[0].items[0].description).toBe("Pick two fillings.");
  });
});
