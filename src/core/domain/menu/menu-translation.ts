import type { ItemVariant, Menu, MenuCategory, MenuItem, OptionGroup } from "@/core/domain/menu/menu";

/**
 * Traducción del menú a otro idioma. El menú base llega en el idioma por defecto (inglés,
 * como en el tablero y en Toast POS); la traducción se guarda aparte y se aplica encima.
 *
 * Todo es opcional y se busca por id (o por el texto original en elecciones y tamaños):
 * lo que no esté traducido se queda en el idioma base. Así un platillo nuevo (agregado en
 * Toast o en el panel) se muestra en cuanto existe, aunque nadie lo haya traducido todavía.
 */
export interface ItemTranslation {
  readonly name?: string;
  readonly description?: string;
  readonly notes?: string;
}

export interface CategoryTranslation {
  readonly name?: string;
  readonly description?: string;
}

export interface MenuTranslation {
  /** Por id de categoría. */
  readonly categories?: Readonly<Record<string, CategoryTranslation>>;
  /** Por id de platillo. */
  readonly items?: Readonly<Record<string, ItemTranslation>>;
  /** Nombre de cada grupo de opciones, por id del grupo ("fillings" → "Rellenos"). */
  readonly optionGroups?: Readonly<Record<string, string>>;
  /** Elecciones por su nombre original ("Egg" → "Huevo"): se repiten entre platillos. */
  readonly choices?: Readonly<Record<string, string>>;
  /** Tamaños por su etiqueta original ("Large" → "Grande"). */
  readonly variants?: Readonly<Record<string, string>>;
}

/** Copia sin las claves `undefined`, para que una traducción vacía no borre el texto base. */
const defined = <T extends object>(value: T): Partial<T> =>
  Object.fromEntries(Object.entries(value).filter(([, v]) => v !== undefined)) as Partial<T>;

const translateGroup = (group: OptionGroup, t: MenuTranslation): OptionGroup => ({
  ...group,
  name: t.optionGroups?.[group.id] ?? group.name,
  choices: group.choices.map((choice) => ({ ...choice, name: t.choices?.[choice.name] ?? choice.name })),
});

const translateVariant = (variant: ItemVariant, t: MenuTranslation): ItemVariant => ({
  ...variant,
  label: t.variants?.[variant.label] ?? variant.label,
});

const translateItem = (item: MenuItem, t: MenuTranslation): MenuItem => ({
  ...item,
  ...defined(t.items?.[item.id] ?? {}),
  ...(item.variants && { variants: item.variants.map((variant) => translateVariant(variant, t)) }),
  ...(item.optionGroups && { optionGroups: item.optionGroups.map((group) => translateGroup(group, t)) }),
});

const translateCategory = (category: MenuCategory, t: MenuTranslation): MenuCategory => ({
  ...category,
  ...defined(t.categories?.[category.id] ?? {}),
  items: category.items.map((item) => translateItem(item, t)),
});

/** Aplica una traducción sobre el menú base. No cambia ids, precios, orden ni disponibilidad. */
export function translateMenu(menu: Menu, translation: MenuTranslation): Menu {
  return { categories: menu.categories.map((category) => translateCategory(category, translation)) };
}
