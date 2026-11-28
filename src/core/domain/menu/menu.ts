import type { Money } from "@/core/domain/shared/money";

/**
 * Modelo del menú independiente de Toast. La forma (menú → categorías → platillos)
 * se parece a la de Toast (menus → menuGroups → menuItems) para que el mapeo sea directo,
 * pero ningún tipo de Toast entra al dominio.
 */

/** Una elección dentro de un grupo. `price` es lo que suma al elegirla (extras con costo). */
export interface OptionChoice {
  readonly name: string;
  readonly price?: Money;
}

/**
 * Grupo de opciones para armar un platillo (base, rellenos, toppings, extras).
 * Equivale a un grupo de modificadores de Toast. Si hay `included`, el precio base cubre
 * esa cantidad de elecciones y cada una adicional cuesta `extraPrice`.
 */
export interface OptionGroup {
  readonly id: string;
  readonly name: string;
  readonly selection: "one" | "many";
  readonly included?: number;
  readonly extraPrice?: Money;
  readonly choices: readonly OptionChoice[];
}

/** Tamaño o presentación con su propio precio (20 / 50 / 100 tacos, Regular / Large…). */
export interface ItemVariant {
  readonly label: string;
  readonly price: Money;
}

export interface MenuItem {
  readonly id: string;
  readonly name: string;
  readonly description?: string;
  /** Precio base. Con `variants`, es el de la primera (la más barata). */
  readonly price: Money;
  readonly variants?: readonly ItemVariant[];
  /** Si existe, el platillo se arma eligiendo opciones. */
  readonly optionGroups?: readonly OptionGroup[];
  /** Aclaraciones cortas: "Incluye refill", "Rinde de 2 a 4 personas". */
  readonly notes?: string;
  readonly weekendsOnly?: boolean;
  readonly imageUrl?: string;
  readonly isAvailable: boolean;
  readonly sortOrder: number;
}

export interface MenuCategory {
  readonly id: string;
  readonly name: string;
  readonly description?: string;
  readonly sortOrder: number;
  readonly items: readonly MenuItem[];
}

export interface Menu {
  readonly categories: readonly MenuCategory[];
}

const bySortOrder = (a: { sortOrder: number }, b: { sortOrder: number }) =>
  a.sortOrder - b.sortOrder;

/**
 * Regla de negocio: el público solo ve platillos disponibles, en orden,
 * y nunca una categoría vacía.
 */
export function toPublicMenu(menu: Menu): Menu {
  const categories = menu.categories
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => item.isAvailable).sort(bySortOrder),
    }))
    .filter((category) => category.items.length > 0)
    .sort(bySortOrder);

  return { categories };
}
