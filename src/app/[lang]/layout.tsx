import type { Metadata } from "next";
import { League_Spartan } from "next/font/google";
import { LOCALES } from "@/core/domain/shared/locale";
import { homeContent } from "@/presentation/components/home/home-content";
import { getLocale } from "@/presentation/i18n/locale";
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
  return {
    metadataBase: new URL("https://thesunrisetaquitos.com"),
    title: {
      default: "Sunrise Taquitos · The homemade way",
      template: "%s · Sunrise Taquitos",
    },
    description: homeContent[locale].homeUi.metaDescription,
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();

  return (
    <html lang={locale} className={`${leagueSpartan.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
