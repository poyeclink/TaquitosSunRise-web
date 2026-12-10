import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Locale } from "@/core/domain/shared/locale";
import { menuContent } from "@/presentation/components/menu/menu-content";
import motion from "@/presentation/components/motion/motion.module.css";
import { Magnetic } from "@/presentation/components/motion/pointer-fx";
import { localizeHref } from "@/presentation/i18n/href";

/** Cierre del menú: invitación al catering y a encontrar la sucursal más cercana. */
export function MenuClosing({ locale }: { locale: Locale }) {
  const copy = menuContent[locale].menuClosing;
  return (
    <section aria-labelledby="menu-cierre" className="bg-white px-4 py-16 sm:py-24">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-crimson px-6 py-14 text-center text-white shadow-[0_2.5rem_5rem_-3rem] shadow-crimson sm:px-12 sm:py-16">
        <div aria-hidden className="mb-6 flex justify-center gap-3">
          {copy.icons.map((icon, index) => (
            <span
              key={icon.src}
              className={`${motion.float} grid size-14 place-items-center rounded-full bg-white shadow-xl shadow-charcoal/30`}
              style={{ "--delay": `${index * -1.6}s` } as CSSProperties}
            >
              <Image src={icon} alt="" className="h-auto w-8" />
            </span>
          ))}
        </div>
        <h2 id="menu-cierre" className="text-balance text-4xl font-bold sm:text-5xl">
          {copy.title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/90">{copy.lead}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Magnetic>
            <Link
              href={localizeHref(locale, copy.primary.href)}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-lg font-bold text-crimson shadow-lg shadow-charcoal/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-white"
            >
              {copy.primary.label}
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </Magnetic>
          <Link
            href={localizeHref(locale, copy.secondary.href)}
            className="inline-flex items-center rounded-full border-2 border-white/70 px-7 py-3.5 text-lg font-bold transition hover:bg-white hover:text-crimson focus-visible:outline-white"
          >
            {copy.secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
