/** Idiomas del sitio. El inglés es el idioma por defecto; el español es opcional (prefijo `/es`). */
export const LOCALES = ["en", "es"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const isLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);
