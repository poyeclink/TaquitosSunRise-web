/**
 * Cómo se organiza y se ve el menú en la página: secciones, íconos y fotos por platillo.
 * Los platillos y precios NO viven aquí: salen del caso de uso `getPublicMenu`, ya en el idioma
 * de la página. Los textos de la interfaz viven en `menu-content.es.ts` y `menu-content.en.ts`
 * (mismas claves). Una categoría que no esté en una sección se muestra igual, como lista simple.
 */
import type { StaticImageData } from "next/image";
import type { Locale } from "@/core/domain/shared/locale";
import * as en from "./menu-content.en";
import * as es from "./menu-content.es";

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

/** Textos de la interfaz del menú en cada idioma. */
export const menuContent = { en, es } satisfies Record<Locale, typeof es>;

export type SectionLayout = "builder" | "boxes" | "cards" | "lists" | "coffee" | "drinks";

/** Fondo de la banda de cada sección: alternar tonos marca el ritmo de la página. */
export type SectionTone = "white" | "tint" | "crimson" | "charcoal";

/** Texto de una sección en un idioma (`sections` en `menu-content.*.ts`). */
export interface SectionText {
  /** Texto corto del chip de navegación. */
  readonly label: string;
  readonly title: string;
  readonly intro?: string;
}

interface SectionSpec {
  /** Ancla de la sección (#breakfast). Igual en ambos idiomas, así los enlaces no cambian. */
  readonly id: string;
  readonly layout: SectionLayout;
  /** Ids de las categorías del menú que muestra esta sección, en orden. */
  readonly categories: readonly string[];
  /** Ícono de la sección (navegación, encabezado y platillos sin foto). */
  readonly icon?: StaticImageData;
  readonly tone?: SectionTone;
}

export type MenuSection = SectionSpec & SectionText;

const SECTIONS = [
  { id: "arma-tu-taco", layout: "builder", categories: ["build-your-own"], icon: iconoTaco, tone: "tint" },
  { id: "boxes", layout: "boxes", categories: ["boxes"], icon: iconoCaja, tone: "crimson" },
  { id: "breakfast", layout: "cards", categories: ["breakfast-specials"], icon: iconoDesayuno },
  { id: "lunch", layout: "cards", categories: ["lunch-specials"], icon: iconoPlato, tone: "tint" },
  { id: "sides", layout: "lists", categories: ["sides-pint", "sides-single", "weekends"], icon: iconoEnvase },
  { id: "coffee", layout: "coffee", categories: ["coffee", "coffee-extras"], icon: iconoCafe, tone: "charcoal" },
  { id: "bebidas", layout: "drinks", categories: ["drinks"], icon: iconoBebida },
] as const satisfies readonly SectionSpec[];

export type SectionId = (typeof SECTIONS)[number]["id"];

/** Secciones del menú con sus textos en el idioma pedido. */
export const menuSections = (locale: Locale): readonly MenuSection[] =>
  SECTIONS.map((section) => ({ ...section, ...menuContent[locale].sections[section.id] }));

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
const PHOTOS = {
  "mamas-migas-taco": mamasMigas,
  "el-jefe-taco": elJefe,
  "mindful-taco": mindfulTaco,
  "ranchero-plate": ranchero,
  "barbacoa-plate": barbacoaPlate,
  "migas-plate": migasPlate,
  "casita-taco": fajitaTaco,
  "enchilada-plate": enchiladaPlate,
  "carne-guisada-plate": carneGuisada,
  quesadilla,
  horchalatte,
  "tres-leches-latte": tresLechesLatte,
} satisfies Record<string, StaticImageData>;

export type PhotoId = keyof typeof PHOTOS;

/** Fotos de los platillos con su texto alternativo en el idioma pedido. */
export const itemPhotos = (locale: Locale): Readonly<Record<string, MenuPhoto>> =>
  Object.fromEntries(
    (Object.keys(PHOTOS) as PhotoId[]).map((id) => [id, { src: PHOTOS[id], alt: menuContent[locale].photoAlt[id] }]),
  );

/** Platillos con foto que se muestran en el collage del hero (en este orden). */
export const featuredItems: readonly PhotoId[] = ["mamas-migas-taco", "barbacoa-plate", "el-jefe-taco"];
