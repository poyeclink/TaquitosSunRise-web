import type { Metadata, Viewport } from "next";
import tokens from "@brand/tokens/tokens.json";
import { League_Spartan } from "next/font/google";
import { LOCALES } from "@/core/domain/shared/locale";
import { homeContent } from "@/presentation/components/home/home-content";
import { getLocale } from "@/presentation/i18n/locale";
import { pageMetadata } from "@/presentation/i18n/metadata";
import { SITE_URL } from "@/presentation/seo/site";
import "../globals.css";

const leagueSpartan = League_Spartan({
  variable: "--font-league-spartan",
  subsets: ["latin"],
  display: "swap",
});

// Con Cache Components, cada parámetro raíz necesita al menos un valor. `dynamicParams` no está
// disponible: un `lang` inválido llega a `getLocale()`, que responde 404.
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { metaTitle, metaDescription } = homeContent[locale].homeUi;
  return {
    // Tarjeta para compartir, canonical e idiomas por defecto; cada página los ajusta a su ruta.
    ...pageMetadata(locale, "/", { description: metaDescription }),
    metadataBase: new URL(SITE_URL),
    title: { default: metaTitle, template: "%s · Sunrise Taquitos" },
    applicationName: "Sunrise Taquitos",
    formatDetection: { telephone: false, address: false, email: false },
  };
}

/** Barra del navegador en móvil con el carmesí de la marca. */
export const viewport: Viewport = {
  themeColor: tokens.color.crimson.hex,
  colorScheme: "light",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();

  return (
    <html lang={locale} className={`${leagueSpartan.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
