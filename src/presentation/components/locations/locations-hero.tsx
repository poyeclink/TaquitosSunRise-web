import Image from "next/image";
import type { CSSProperties } from "react";
import type { Location } from "@/core/domain/restaurant/location";
import contactStyles from "@/presentation/components/contact/contact.module.css";
import homeStyles from "@/presentation/components/home/home.module.css";
import type { Locale } from "@/core/domain/shared/locale";
import { locationsContent } from "@/presentation/components/locations/locations-content";
import motion from "@/presentation/components/motion/motion.module.css";
import { PointerField, Tilt } from "@/presentation/components/motion/pointer-fx";

const order = (i: number) => ({ "--i": i }) as CSSProperties;
const names = (locations: readonly Location[], locale: Locale) =>
  new Intl.ListFormat(locale, { type: "conjunction" }).format(locations.map(({ name }) => name));

/**
 * Hero de "Ubicaciones": la vista aérea del local con el velo carmesí del sitio y, a la derecha,
 * una tarjeta por sucursal que lleva a su lugar en el mapa (`#id`).
 */
export function LocationsHero({ locations, locale }: { locations: readonly Location[]; locale: Locale }) {
  const copy = locationsContent[locale].locationsHero;
  return (
    <section aria-labelledby="locations-title" className="relative isolate overflow-hidden bg-crimson text-white">
      <div aria-hidden className={`${motion.heroParallax} absolute -inset-y-[10%] inset-x-0 -z-20`}>
        <Image
          src={copy.photo.src}
          alt=""
          fill
          sizes="100vw"
          quality={90}
          preload
          className={`${motion.heroPhoto} object-cover object-[60%_center]`}
        />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-crimson mix-blend-multiply md:hidden" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-crimson from-45% via-crimson/90 to-crimson/60 md:bg-linear-to-r md:from-crimson md:from-35% md:via-crimson/85 md:via-55% md:to-crimson/25"
      />

      <PointerField className="relative">
        <div aria-hidden className={contactStyles.spotlight} />
        <div
          className={`${motion.heroExit} mx-auto grid max-w-6xl items-center gap-12 px-4 pb-28 pt-14 sm:pt-20 md:grid-cols-[1.15fr_0.85fr] md:gap-10 md:pb-36`}
        >
          <div className="flex flex-col items-start gap-6">
            <p
              className={`${motion.rise} rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] backdrop-blur-sm sm:text-sm`}
              style={order(0)}
            >
              {copy.eyebrow}
            </p>
            <h1 id="locations-title" className="text-balance text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
              {copy.title.map((line, index) => (
                <span key={line} className={`${motion.rise} block`} style={order(index + 1)}>
                  {line}
                  {index === copy.title.length - 1 && (
                    <span aria-hidden className="ml-3 inline-block h-2 w-14 rounded-full bg-white/80 align-middle sm:w-20" />
                  )}
                </span>
              ))}
            </h1>
            <p className={`${motion.rise} max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl`} style={order(3)}>
              {copy.lead(names(locations, locale))}
            </p>
          </div>

          <nav aria-label={copy.cardsLabel} className="relative">
            {copy.floaters.map((floater, index) => (
              <span
                key={floater.src.src}
                aria-hidden
                className={`${homeStyles.parallax} absolute z-10 hidden sm:block ${floater.position}`}
                style={{ "--depth": floater.depth } as CSSProperties}
              >
                <span
                  className={`${motion.float} grid size-14 place-items-center rounded-full bg-white shadow-xl shadow-charcoal/40`}
                  style={{ "--delay": `${index * -2}s` } as CSSProperties}
                >
                  <Image src={floater.src} alt="" className="h-auto w-3/5" />
                </span>
              </span>
            ))}
            <ul className="flex flex-col gap-3">
              {locations.map((location, index) => (
                <li key={location.id} className={motion.rise} style={order(4 + index)}>
                  <Tilt max={5} className="rounded-[1.5rem]">
                    <a
                      href={`#${location.id}`}
                      className="group flex items-center gap-4 rounded-[1.5rem] bg-crimson/80 p-4 shadow-xl shadow-charcoal/30 ring-1 ring-white/30 backdrop-blur-md transition hover:bg-white hover:text-crimson sm:p-5"
                    >
                      <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
                        <Image src={copy.icons[index % copy.icons.length]} alt="" className="h-auto w-8" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-2xl font-bold leading-tight">{location.name}</span>
                        <span className="block truncate text-sm opacity-90">
                          {location.address.city}, {location.address.state} {location.address.zip}
                        </span>
                      </span>
                      <span
                        aria-hidden
                        className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-crimson transition group-hover:translate-y-0.5 group-hover:bg-crimson group-hover:text-white"
                      >
                        ↓
                      </span>
                    </a>
                  </Tilt>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </PointerField>

      <svg aria-hidden viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-10 w-full fill-white sm:h-16">
        <path d="M0 90C360 10 1080 10 1440 90Z" />
      </svg>
    </section>
  );
}
