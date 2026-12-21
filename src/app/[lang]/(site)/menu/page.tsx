import type { Metadata } from "next";
import { getPublicMenu } from "@/di/container";
import { menuContent } from "@/presentation/components/menu/menu-content";
import { MenuClosing } from "@/presentation/components/menu/menu-closing";
import { MenuHero } from "@/presentation/components/menu/menu-hero";
import { JsonLd } from "@/presentation/components/json-ld";
import { MenuView } from "@/presentation/components/menu-view";
import { ReadProgress } from "@/presentation/components/motion/read-progress";
import { pageMetadata } from "@/presentation/i18n/metadata";
import { getLocale } from "@/presentation/i18n/locale";
import { MENU_COMING_SOON } from "@/presentation/seo/site";
import { menuGraph } from "@/presentation/seo/structured-data";
import { MenuComingSoon } from "@/presentation/components/menu/menu-coming-soon";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  if (MENU_COMING_SOON) {
    return { ...pageMetadata(locale, "/menu", menuContent[locale].menuComingSoon.meta), robots: { index: false, follow: true } };
  }
  return pageMetadata(locale, "/menu", menuContent[locale].menuMeta);
}

export default async function MenuPage() {
  const locale = await getLocale();
  if (MENU_COMING_SOON) return <MenuComingSoon locale={locale} />;
  // Platillos y precios en el idioma de la página: el inglés es la base y el español se aplica encima.
  const menu = await getPublicMenu.execute(locale);

  return (
    <>
      <ReadProgress />
      <MenuHero menu={menu} locale={locale} />
      <MenuView menu={menu} locale={locale} />
      <MenuClosing locale={locale} />
      {/* Platillos y precios como datos estructurados (schema.org/Menu). */}
      <JsonLd data={menuGraph(menu, locale, menuContent[locale].menuMeta.title)} />
    </>
  );
}
