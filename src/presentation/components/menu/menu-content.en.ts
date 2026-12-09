/**
 * How menu is organized and displayed on the page: sections, text, and photos per item.
 * Items and prices do NOT live here: they come from the `getPublicMenu` use case.
 * Any category not in `menuSections` displays the same way, as a simple list.
 */
import type { StaticImageData } from "next/image";

import barbacoaPlate from "@brand/fotos/barbacoa-plate.webp";
import carneGuisada from "@brand/fotos/carne-guisada.webp";
import quesadilla from "@brand/fotos/chicken-fajita-quesadillas.webp";
import elJefe from "@brand/fotos/el-jefe.webp";
import enchiladaPlate from "@brand/fotos/enchilada-plate.webp";
import fajitaTaco from "@brand/fotos/fajita-taco.webp";
import mamasMigas from "@brand/fotos/mamas-migas.webp";
import migasPlate from "@brand/fotos/migas-plate.webp";
import mindfulTaco from "@brand/fotos/mindful-taco.webp";
import ranchero from "@brand/fotos/ranchero-plate.webp";

import iconoDesayuno from "@brand/iconos/icono-desayuno.svg";
import iconoPlato from "@brand/iconos/icono-plato.svg";

/** Page metadata (title with "· Sunrise Taquitos" template, and description). */
export const menuMeta = {
  title: "Menu",
  description:
    "Tex-Mex breakfast and lunch made at home. Build your tacos, shareable boxes, coffee, and drinks. Home of the breakfast taco.",
};

/** Menu page header. */
export const menuPage = {
  title: "Menu",
  tagline: "Home of the breakfast taco.",
};

export type SectionLayout = "builder" | "boxes" | "cards" | "lists" | "coffee" | "drinks";

export interface MenuSection {
  readonly id: string;
  /** Short text for navigation chip. */
  readonly label: string;
  readonly title: string;
  readonly intro?: string;
  readonly layout: SectionLayout;
  /** Ids of menu categories shown by this section, in order. */
  readonly categories: readonly string[];
  /** Icon for cards without photo. */
  readonly icon?: StaticImageData;
}

export const menuSections: readonly MenuSection[] = [
  {
    id: "arma-tu-taco",
    label: "Build your own",
    title: "Build your own tacos",
    intro: "Pick your base, fillings, and toppings. Price updates as you build.",
    layout: "builder",
    categories: ["build-your-own"],
  },
  {
    id: "boxes",
    label: "Boxes",
    title: "Taco & fajita boxes",
    intro: "To share at home, in the office, or at your event.",
    layout: "boxes",
    categories: ["boxes"],
  },
  { id: "breakfast", label: "Breakfast", title: "Breakfast specials", layout: "cards", categories: ["breakfast-specials"], icon: iconoDesayuno },
  { id: "lunch", label: "Lunch", title: "Lunch specials", layout: "cards", categories: ["lunch-specials"], icon: iconoPlato },
  { id: "sides", label: "Sides", title: "Side orders", layout: "lists", categories: ["sides-pint", "sides-single", "weekends"] },
  { id: "coffee", label: "Coffee", title: "Sunrise coffee bar", layout: "coffee", categories: ["coffee", "coffee-extras"] },
  { id: "bebidas", label: "Drinks", title: "Sunrise bebidas", layout: "drinks", categories: ["drinks"] },
];

export interface MenuPhoto {
  readonly src: StaticImageData;
  readonly alt: string;
}

/** Photo per item id. Items not listed here use their section icon. */
export const itemPhotos: Readonly<Record<string, MenuPhoto>> = {
  "mamas-migas-taco": { src: mamasMigas, alt: "Mamas Migas Taco" },
  "el-jefe-taco": { src: elJefe, alt: "El Jefe Taco" },
  "mindful-taco": { src: mindfulTaco, alt: "Mindful Taco" },
  "ranchero-plate": { src: ranchero, alt: "Ranchero Plate" },
  "barbacoa-plate": { src: barbacoaPlate, alt: "Barbacoa Plate" },
  "migas-plate": { src: migasPlate, alt: "Migas Plate" },
  "casita-taco": { src: fajitaTaco, alt: "Casita Taco" },
  "enchilada-plate": { src: enchiladaPlate, alt: "Enchilada Plate" },
  "carne-guisada-plate": { src: carneGuisada, alt: "Carne Guisada Plate" },
  quesadilla: { src: quesadilla, alt: "Quesadilla de fajita" },
};

export const menuCopy = {
  nav: "Menu sections",
  kidBox: "Kid Box",
  unavailable: "Unavailable",
  builder: {
    pick: "Pick what to build",
    from: "from",
    summary: "Your taco",
    total: "Total",
    base: "Base",
    extras: "Extras",
    none: "None selected",
    reset: "Start over",
    note: "This is a guide to build your taco, not an online order.",
    included: (picked: number, included: number) => `${Math.min(picked, included)} of ${included} included`,
    extra: (count: number, price: string) => `${count} extra${count === 1 ? "" : "s"} (+${price} ea)`,
    free: "No charge",
  },
  boxes: { size: "Size", cta: "Order for catering" },
  weekends: "Weekends only",
  columns: "Prices by size",
};
