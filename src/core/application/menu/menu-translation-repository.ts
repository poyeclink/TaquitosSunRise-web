import type { MenuTranslation } from "@/core/domain/menu/menu-translation";
import type { Locale } from "@/core/domain/shared/locale";

/**
 * Puerto: traducciones del menú a otros idiomas. Hoy las sirve un archivo estático;
 * después pueden venir de una base de datos que se edita desde el panel de administración.
 * `null` = no hay traducción para ese idioma y el menú se muestra en el idioma base.
 */
export interface MenuTranslationRepository {
  getTranslation(locale: Locale): Promise<MenuTranslation | null>;
}
