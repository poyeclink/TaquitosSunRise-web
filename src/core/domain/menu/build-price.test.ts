import { describe, expect, it } from "vitest";
import { priceSelection } from "@/core/domain/menu/build-price";
import type { OptionGroup } from "@/core/domain/menu/menu";
import { createMoney } from "@/core/domain/shared/money";

// Datos de prueba ficticios: solo validan la regla de precio.
const groups: OptionGroup[] = [
  {
    id: "fillings",
    name: "Fillings",
    selection: "many",
    included: 2,
    extraPrice: createMoney(75),
    choices: [{ name: "A" }, { name: "B" }, { name: "C" }],
  },
  { id: "addons", name: "Add-ons", selection: "many", choices: [{ name: "X", price: createMoney(75) }] },
];
const base = createMoney(355);

describe("priceSelection", () => {
  it("no cobra extra hasta superar los incluidos", () => {
    expect(priceSelection(base, groups, { fillings: ["A", "B"] }).amountInCents).toBe(355);
  });

  it("cobra cada relleno adicional y los extras con costo", () => {
    expect(priceSelection(base, groups, { fillings: ["A", "B", "C"], addons: ["X"] }).amountInCents).toBe(505);
  });

  it("ignora nombres desconocidos", () => {
    expect(priceSelection(base, groups, { fillings: ["Z"], addons: ["?"] }).amountInCents).toBe(355);
  });
});
