import type { MenuTranslationRepository } from "@/core/application/menu/menu-translation-repository";
import type { MenuTranslation } from "@/core/domain/menu/menu-translation";
import type { Locale } from "@/core/domain/shared/locale";
import { sunriseMenuTranslations } from "@/infrastructure/menu/sunrise-menu-translations";

/**
 * Traducciones del menú desde un archivo (`sunrise-menu-translations.ts`). Cuando exista
 * el panel de administración, otro adaptador las leerá de la base de datos; se cambia en
 * `src/di/container.ts` y el resto del sitio no se entera.
 */
export class StaticMenuTranslationRepository implements MenuTranslationRepository {
  constructor(private readonly translations: Partial<Record<Locale, MenuTranslation>> = sunriseMenuTranslations) {}

  async getTranslation(locale: Locale): Promise<MenuTranslation | null> {
    return this.translations[locale] ?? null;
  }
}
