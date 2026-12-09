import type { Metadata } from "next";
import { getPublicMenu } from "@/di/container";
import { MenuView } from "@/presentation/components/menu-view";
import { menuContent } from "@/presentation/components/menu/menu-content";
import { pageMetadata } from "@/presentation/i18n/metadata";
import { getLocale } from "@/presentation/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata(locale, "/menu", menuContent[locale].menuMeta);
}

export default async function MenuPage() {
  const { menuPage } = menuContent[await getLocale()];
  // El menú (platillos y precios) está en un solo idioma: ver docs/arquitectura.md, "Idiomas (i18n)".
  const menu = await getPublicMenu.execute();

  return (
    <div className="mx-auto max-w-5xl px-4 pt-16">
      <h1 className="text-crimson">{menuPage.title}</h1>
      <p className="mt-3 mb-8 text-xl">{menuPage.tagline}</p>
      <MenuView menu={menu} />
    </div>
  );
}
