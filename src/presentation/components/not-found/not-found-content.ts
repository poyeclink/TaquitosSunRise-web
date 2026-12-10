import type { Locale } from "@/core/domain/shared/locale";
import * as en from "./not-found-content.en";
import * as es from "./not-found-content.es";

/** Textos de la página 404 en cada idioma. */
export const notFoundContent = { en, es } satisfies Record<Locale, typeof es>;
