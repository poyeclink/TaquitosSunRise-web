import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/core/domain/shared/locale";
import { locationsContent } from "@/presentation/components/locations/locations-content";
import motion from "@/presentation/components/motion/motion.module.css";
import { Magnetic } from "@/presentation/components/motion/pointer-fx";
import { localizeHref } from "@/presentation/i18n/href";

/** Cierre de "Ubicaciones": menú y catering, con el lettering "From our cocina". */
export function LocationsClosing({ locale }: { locale: Locale }) {
  const copy = locationsContent[locale].locationsClosing;
  return (
    <section aria-labelledby="locations-closing" className="bg-white px-4 py-20 sm:py-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <Image src={copy.lettering.src} alt={copy.lettering.alt} className={`${motion.stamp} h-auto w-56 max-w-full sm:w-72`} />
        <h2 id="locations-closing" className="text-balance text-4xl sm:text-5xl">
          {copy.title}
        </h2>
        <p className="max-w-xl text-lg leading-relaxed text-charcoal/85">{copy.lead}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Magnetic>
            <Link
              href={localizeHref(locale, copy.primary.href)}
              className="group inline-flex items-center gap-2 rounded-full bg-crimson px-7 py-3.5 text-lg font-bold text-white shadow-lg shadow-crimson/30 transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              {copy.primary.label}
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </Magnetic>
          <Link
            href={localizeHref(locale, copy.secondary.href)}
            className="inline-flex items-center rounded-full border-2 border-crimson px-7 py-3.5 text-lg font-bold text-crimson transition hover:bg-crimson hover:text-white"
          >
            {copy.secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
