import { toPublicMenu, type Menu } from "@/core/domain/menu/menu";
import { translateMenu } from "@/core/domain/menu/menu-translation";
import { DEFAULT_LOCALE, type Locale } from "@/core/domain/shared/locale";
import type { MenuRepository } from "@/core/application/menu/menu-repository";
import type { MenuTranslationRepository } from "@/core/application/menu/menu-translation-repository";

/**
 * Caso de uso: menú que ve el público en el sitio, en el idioma pedido.
 * El menú base está en el idioma por defecto; para otro idioma se aplica su traducción encima
 * (lo que falte se queda en el idioma base).
 */
export class GetPublicMenu {
  constructor(
    private readonly menus: MenuRepository,
    private readonly translations: MenuTranslationRepository,
  ) {}

  async execute(locale: Locale = DEFAULT_LOCALE): Promise<Menu> {
    const menu = await this.menus.getMenu();
    const translation = locale === DEFAULT_LOCALE ? null : await this.translations.getTranslation(locale);
    return toPublicMenu(translation ? translateMenu(menu, translation) : menu);
  }
}
