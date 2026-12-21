import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/core/domain/shared/locale";
import { menuContent } from "@/presentation/components/menu/menu-content";
import { localizeHref } from "@/presentation/i18n/href";

/**
 * Página del menú mientras se termina: los botones "Ver el menú" del sitio llegan aquí.
 * Para mostrar el menú real, apagar `MENU_COMING_SOON` en `presentation/seo/site.ts`.
 */
export function MenuComingSoon({ locale }: { locale: Locale }) {
  const copy = menuContent[locale].menuComingSoon;

  return (
    <section
      aria-labelledby="menu-soon-title"
      className="relative isolate grid min-h-[min(70svh,42rem)] place-items-center overflow-hidden bg-crimson px-4 py-20 text-center text-white sm:py-28"
    >
      <Image src={copy.texture} alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
        <div aria-hidden className="flex justify-center gap-3">
          {copy.icons.map((icon) => (
            <span key={icon.src} className="grid size-14 place-items-center rounded-full bg-white shadow-xl shadow-charcoal/30">
              <Image src={icon} alt="" className="h-auto w-8" />
            </span>
          ))}
        </div>
        <p className="rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] sm:text-sm">
          {copy.eyebrow}
        </p>
        <h1 id="menu-soon-title" className="text-balance text-5xl font-bold sm:text-6xl">
          {copy.title}
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">{copy.lead}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href={localizeHref(locale, copy.primary.href)}
            className="inline-flex items-center rounded-full bg-white px-7 py-3.5 text-xl font-bold text-crimson shadow-lg shadow-charcoal/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-white"
          >
            {copy.primary.label}
          </Link>
          <Link
            href={localizeHref(locale, copy.secondary.href)}
            className="inline-flex items-center rounded-full border-2 border-white/70 px-7 py-3.5 text-xl font-bold transition hover:bg-white/10 focus-visible:outline-white"
          >
            {copy.secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
