import type { OptionGroup } from "@/core/domain/menu/menu";
import { createMoney, type Money } from "@/core/domain/shared/money";

/** Elecciones por grupo: id del grupo → nombres elegidos. */
export type Selection = Readonly<Record<string, readonly string[]>>;

/**
 * Precio de un platillo armado: base + extras con costo + elecciones por encima de las incluidas.
 * Los nombres que no existen en el grupo se ignoran.
 */
export function priceSelection(base: Money, groups: readonly OptionGroup[], selection: Selection): Money {
  let cents = base.amountInCents;
  for (const group of groups) {
    const picked = (selection[group.id] ?? []).flatMap((name) => group.choices.find((c) => c.name === name) ?? []);
    cents += picked.reduce((sum, choice) => sum + (choice.price?.amountInCents ?? 0), 0);
    if (group.included !== undefined && group.extraPrice) {
      cents += Math.max(0, picked.length - group.included) * group.extraPrice.amountInCents;
    }
  }
  return createMoney(cents, base.currency);
}
