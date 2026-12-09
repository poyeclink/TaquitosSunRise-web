/**
 * Cómo se organiza y se ve el menú en la página: secciones, textos y fotos por platillo.
 * Los platillos y precios NO viven aquí: salen del caso de uso `getPublicMenu`.
 * Una categoría que no esté en `menuSections` se muestra igual, como lista simple.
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

/** Metadata de la página (título, con la plantilla "· Sunrise Taquitos", y descripción). */
export const menuMeta = {
  title: "Menú",
  description:
    "Desayunos y almuerzos Tex-Mex hechos en casa. Arma tu taco, boxes para compartir, café y bebidas. Home of the breakfast taco.",
};

/** Encabezado de la página del menú. */
export const menuPage = {
  title: "Menú",
  tagline: "Home of the breakfast taco.",
};

export type SectionLayout = "builder" | "boxes" | "cards" | "lists" | "coffee" | "drinks";

export interface MenuSection {
  readonly id: string;
  /** Texto corto del chip de navegación. */
  readonly label: string;
  readonly title: string;
  readonly intro?: string;
  readonly layout: SectionLayout;
  /** Ids de las categorías del menú que muestra esta sección, en orden. */
  readonly categories: readonly string[];
  /** Ícono de las tarjetas que no tienen foto. */
  readonly icon?: StaticImageData;
}

export const menuSections: readonly MenuSection[] = [
  {
    id: "arma-tu-taco",
    label: "Build your own",
    title: "Build your own tacos",
    intro: "Elige tu base, tus rellenos y tus toppings. El precio se actualiza mientras armas.",
    layout: "builder",
    categories: ["build-your-own"],
  },
  {
    id: "boxes",
    label: "Boxes",
    title: "Taco & fajita boxes",
    intro: "Para compartir en casa, en la oficina o en la reunión.",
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

/** Foto por id de platillo. Los que no aparecen aquí usan el ícono de su sección. */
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
  nav: "Secciones del menú",
  kidBox: "Kid Box",
  unavailable: "No disponible",
  builder: {
    pick: "Elige qué armar",
    from: "desde",
    summary: "Tu taco",
    total: "Total",
    base: "Base",
    extras: "Extras",
    none: "Sin elegir",
    reset: "Empezar de nuevo",
    note: "Es una guía para armar tu taco, no un pedido en línea.",
    included: (picked: number, included: number) => `${Math.min(picked, included)} de ${included} incluidos`,
    extra: (count: number, price: string) => `${count} extra${count === 1 ? "" : "s"} (+${price} c/u)`,
    free: "Sin costo",
  },
  boxes: { size: "Tamaño", cta: "Pedir para catering" },
  weekends: "Weekends only",
  columns: "Precios por tamaño",
};
