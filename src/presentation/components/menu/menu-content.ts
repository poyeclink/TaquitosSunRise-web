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
import horchalatte from "@brand/fotos/orcha-latte.webp";
import ranchero from "@brand/fotos/ranchero-plate.webp";
import tresLechesLatte from "@brand/fotos/tres-leches-latte.webp";

import fraseHomeOfTheBreakfastTaco from "@brand/frases/frase-home-of-the-breakfast-taco-blanco.svg";
import iconoBebida from "@brand/iconos/icono-bebida.svg";
import iconoCafe from "@brand/iconos/icono-cafe.svg";
import iconoCaja from "@brand/iconos/icono-caja.svg";
import iconoCuchara from "@brand/iconos/icono-cuchara.svg";
import iconoDesayuno from "@brand/iconos/icono-desayuno.svg";
import iconoEnvase from "@brand/iconos/icono-envase.svg";
import iconoHuevo from "@brand/iconos/icono-huevo.svg";
import iconoPlato from "@brand/iconos/icono-plato.svg";
import iconoSol from "@brand/iconos/icono-sol.svg";
import iconoVaso from "@brand/iconos/icono-vaso.svg";
import iconoTaco from "@brand/iconos/icono-taco.svg";
import texturaCrimson from "@brand/texturas/textura-crimson.svg";

export type SectionLayout = "builder" | "boxes" | "cards" | "lists" | "coffee" | "drinks";

/** Fondo de la banda de cada sección: alternar tonos marca el ritmo de la página. */
export type SectionTone = "white" | "tint" | "crimson" | "charcoal";

export interface MenuSection {
  readonly id: string;
  /** Texto corto del chip de navegación. */
  readonly label: string;
  readonly title: string;
  readonly intro?: string;
  readonly layout: SectionLayout;
  /** Ids de las categorías del menú que muestra esta sección, en orden. */
  readonly categories: readonly string[];
  /** Ícono de la sección (navegación, encabezado y platillos sin foto). */
  readonly icon?: StaticImageData;
  readonly tone?: SectionTone;
}

export const menuSections: readonly MenuSection[] = [
  {
    id: "arma-tu-taco",
    label: "Build your own",
    title: "Build your own tacos",
    intro: "Elige tu base, tus rellenos y tus toppings. El precio se actualiza mientras armas.",
    layout: "builder",
    categories: ["build-your-own"],
    icon: iconoTaco,
    tone: "tint",
  },
  {
    id: "boxes",
    label: "Boxes",
    title: "Taco & fajita boxes",
    intro: "Para compartir en casa, en la oficina o en la reunión.",
    layout: "boxes",
    categories: ["boxes"],
    icon: iconoCaja,
    tone: "crimson",
  },
  {
    id: "breakfast",
    label: "Breakfast",
    title: "Breakfast specials",
    intro: "Huevos, tortillas y salsa para empezar bien el día.",
    layout: "cards",
    categories: ["breakfast-specials"],
    icon: iconoDesayuno,
  },
  {
    id: "lunch",
    label: "Lunch",
    title: "Lunch specials",
    intro: "Platos completos y tacos bien servidos, como los de casa.",
    layout: "cards",
    categories: ["lunch-specials"],
    icon: iconoPlato,
    tone: "tint",
  },
  { id: "sides", label: "Sides", title: "Side orders", layout: "lists", categories: ["sides-pint", "sides-single", "weekends"], icon: iconoEnvase },
  {
    id: "coffee",
    label: "Coffee",
    title: "Sunrise coffee bar",
    intro: "Calientito o con hielo, para acompañar el taco de la mañana.",
    layout: "coffee",
    categories: ["coffee", "coffee-extras"],
    icon: iconoCafe,
    tone: "charcoal",
  },
  {
    id: "bebidas",
    label: "Drinks",
    title: "Sunrise bebidas",
    intro: "Agua fresca del día, té de la casa y refrescos bien fríos, también por medio galón.",
    layout: "drinks",
    categories: ["drinks"],
    icon: iconoBebida,
  },
];

/** Ícono por categoría, para las tarjetas de precios (sides, extras) y los Kid Box. */
export const categoryIcons: Readonly<Record<string, StaticImageData>> = {
  "build-your-own": iconoHuevo,
  "sides-pint": iconoEnvase,
  "sides-single": iconoCuchara,
  weekends: iconoSol,
  "coffee-extras": iconoCafe,
  drinks: iconoVaso,
};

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
  horchalatte: { src: horchalatte, alt: "Horchalatte con hielo y canela en un vaso de vidrio" },
  "tres-leches-latte": { src: tresLechesLatte, alt: "Tres Leches Latte con crema batida y canela" },
};

/** Hero del menú. Los precios de los platillos destacados salen del menú, no de aquí. */
export const menuHero = {
  eyebrow: "Menú",
  title: ["Hecho en casa,", "servido con cariño."],
  lead: "Breakfast tacos, platos de la casa, boxes para compartir y café de la casa. Elige tu favorito o ármalo a tu manera.",
  lettering: { src: fraseHomeOfTheBreakfastTaco, alt: "Home of the breakfast taco" },
  texture: texturaCrimson,
  primary: { href: "#arma-tu-taco", label: "Arma tu taco" },
  secondary: { href: "#boxes", label: "Boxes para compartir" },
  /** Platillos con foto que se muestran en el collage del hero (en este orden). */
  featured: ["mamas-migas-taco", "barbacoa-plate", "el-jefe-taco"],
  stats: {
    items: "platillos y bebidas",
    taco: "tu taco, a tu manera",
    coffee: "café de la casa",
    from: "desde",
  },
};

export const menuClosing = {
  title: "¿Lo quieres para tu evento?",
  lead: "Boxes de tacos y fajitas para la oficina, la familia o la fiesta. Cuéntanos cuántos son y te ayudamos a armarlo.",
  primary: { href: "/contacto#catering", label: "Pedir catering" },
  secondary: { href: "/ubicaciones", label: "Encuentra tu sucursal" },
  icons: [iconoHuevo, iconoTaco, iconoCafe],
};

export const menuCopy = {
  nav: "Secciones del menú",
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
  boxes: { size: "Tamaño", cta: "Pedir para catering", serves: "Para compartir" },
  weekends: "Weekends only",
  columns: "Precios por tamaño",
  more: "Más de la cocina",
  favorite: "Favorito de la casa",
  extras: "Extras",
} as const;
