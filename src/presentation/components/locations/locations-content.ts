/**
 * Textos y fotos de "Ubicaciones". Los textos viven en `locations-content.es.ts` y
 * `locations-content.en.ts` (mismas claves); aquí, las fotos de cada sucursal.
 */
import type { Locale } from "@/core/domain/shared/locale";
import { photos, type Photo } from "@/presentation/media/photos";
import * as en from "./locations-content.en";
import * as es from "./locations-content.es";

export const locationsContent = { en, es } satisfies Record<Locale, typeof es>;

export interface BranchPhotos {
  readonly cover: Photo;
  readonly gallery: readonly Photo[];
  /** `false` cuando todavía no hay fotos del local y se muestran fotos de la cocina. */
  readonly ofThisBranch: boolean;
}

/**
 * Fotos por sucursal (con el `alt` en el idioma pedido). La sesión de fotos es del local de
 * Copperfield: en las tomas se ven el número 8552, la suite 400 y MOD Pizza al lado
 * (ver docs/brand/05-pendientes.md). Mientras no haya fotos del local, la sucursal se
 * presenta con lo que sale de la cocina.
 */
/** Orden de las portadas de cocina: el índice de la sucursal elige con qué platillo abre. */
const KITCHEN_COVER = ["spring", "westheimer"];

export function branchPhotos(id: string, locale: Locale): BranchPhotos {
  const p = photos[locale];
  if (id === "copperfield") {
    return {
      cover: p.storefront,
      gallery: [p.storefront, p.aerial, p.sunrise, p.interior, p.counter, p.dining],
      ofThisBranch: true,
    };
  }
  // Mientras no haya fotos del local, cada sucursal abre con un platillo distinto para no repetir portada.
  const kitchen = [p.breakfast, p.tacos, p.tortillas, p.barbacoaTaco, p.dough, p.rancheroPlate];
  const start = Math.max(KITCHEN_COVER.indexOf(id), 0);
  const gallery = [...kitchen.slice(start), ...kitchen.slice(0, start)];
  return { cover: gallery[0], gallery, ofThisBranch: false };
}
