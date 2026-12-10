import type { Metadata } from "next";
import Image from "next/image";
import { siteContent } from "@/presentation/components/site-content";
import { pageMetadata } from "@/presentation/i18n/metadata";
import { getLocale } from "@/presentation/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    ...pageMetadata(locale, "/coming-soon", { title: { absolute: siteContent[locale].comingSoon.title } }),
    robots: { index: false, follow: false },
  };
}

/**
 * Portada "Coming Soon". Vive fuera de `(site)` para no mostrar header ni footer.
 * No se enlaza desde ningún lado: `src/proxy.ts` reescribe aquí todas las rutas del dominio propio
 * mientras `COMING_SOON=true`. En `*.vercel.app` el sitio completo sigue visible.
 */
export default async function ComingSoonPage() {
  const { comingSoon } = siteContent[await getLocale()];

  return (
    <main className="grid min-h-dvh flex-1 place-items-center bg-crimson">
      <Image
        src="/coming-soon-cover.svg"
        alt={comingSoon.alt}
        width={1600}
        height={900}
        priority
        className="h-auto max-h-dvh w-full object-contain"
      />
    </main>
  );
}
