import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import contactStyles from "@/presentation/components/contact/contact.module.css";
import homeStyles from "@/presentation/components/home/home.module.css";
import motion from "@/presentation/components/motion/motion.module.css";
import { Magnetic, PointerField, Tilt } from "@/presentation/components/motion/pointer-fx";
import type { Locale } from "@/core/domain/shared/locale";
import { notFoundContent } from "@/presentation/components/not-found/not-found-content";
import { localizeHref } from "@/presentation/i18n/href";

const order = (i: number) => ({ "--i": i }) as CSSProperties;
const depth = (value: number) => ({ "--depth": value }) as CSSProperties;

/**
 * Página 404: el hero carmesí del sitio con un "404" donde el cero es el sol de la marca
 * (rayos que giran, texto en círculo y el personaje), íconos que siguen al cursor y,
 * debajo, accesos a las páginas principales.
 */
export function NotFoundView({ locale }: { locale: Locale }) {
  const { notFoundHero } = notFoundContent[locale];
  return (
    <>
      <section aria-labelledby="not-found-title" className="relative isolate overflow-hidden bg-crimson text-white">
        <Image src={notFoundHero.texture} alt="" fill sizes="100vw" className="-z-10 object-cover" />

        <PointerField className="relative">
          <div aria-hidden className={contactStyles.spotlight} />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-28 pt-14 sm:pt-20 md:grid-cols-[1.1fr_0.9fr] md:gap-8 md:pb-36 lg:min-h-[min(calc(100svh-6.5rem),46rem)]">
            <div className="flex flex-col items-center gap-6 text-center md:items-start md:text-left">
              <p
                className={`${motion.rise} rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] sm:text-sm`}
                style={order(0)}
              >
                {notFoundHero.eyebrow}
              </p>
              <h1 id="not-found-title" className="text-balance text-[2.5rem] leading-[1.05] min-[400px]:text-5xl sm:text-6xl lg:text-7xl">
                {notFoundHero.title.map((line, index) => (
                  <span key={line} className={`${motion.rise} block`} style={order(index + 1)}>
                    {line}
                    {index === notFoundHero.title.length - 1 && (
                      <span aria-hidden className="ml-3 inline-block h-2 w-14 rounded-full bg-white/80 align-middle sm:w-20" />
                    )}
                  </span>
                ))}
              </h1>
              <p className={`${motion.rise} max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl`} style={order(3)}>
                {notFoundHero.lead}
              </p>

              <div className={`${motion.rise} flex flex-wrap justify-center gap-3 md:justify-start`} style={order(4)}>
                <Magnetic>
                  <Link
                    href={localizeHref(locale, notFoundHero.primary.href)}
                    className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-lg font-bold text-crimson shadow-lg shadow-charcoal/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-white"
                  >
                    <span aria-hidden className="transition-transform group-hover:-translate-x-1">
                      ←
                    </span>
                    {notFoundHero.primary.label}
                  </Link>
                </Magnetic>
                <Link
                  href={localizeHref(locale, notFoundHero.secondary.href)}
                  className="inline-flex items-center rounded-full border-2 border-white/70 px-7 py-3.5 text-lg font-bold transition hover:bg-white/10 focus-visible:outline-white"
                >
                  {notFoundHero.secondary.label}
                </Link>
              </div>

              <p className={`${motion.rise} text-white/90`} style={order(5)}>
                {notFoundHero.help.prefix}{" "}
                <Link
                  href={localizeHref(locale, notFoundHero.help.href)}
                  className="group inline-flex items-center gap-1 font-bold underline decoration-white/50 underline-offset-4 transition hover:decoration-white"
                >
                  {notFoundHero.help.label}
                  <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
              </p>
            </div>

            <FourOhFour locale={locale} />
          </div>
        </PointerField>

        {/* Horizonte del home. */}
        <svg
          aria-hidden
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="absolute inset-x-0 -bottom-px h-10 w-full fill-white sm:h-16"
        >
          <path d="M0 90C360 10 1080 10 1440 90Z" />
        </svg>
      </section>

      <Suggestions locale={locale} />
    </>
  );
}

/** "4 ☀ 4": decorativo (el h1 y el eyebrow ya dicen que es un 404). */
function FourOhFour({ locale }: { locale: Locale }) {
  const { notFoundHero } = notFoundContent[locale];
  const digit = "block text-[5.5rem] font-bold min-[400px]:text-[7rem] leading-none drop-shadow-[0_0.5rem_1.5rem_rgb(0_0_0/0.18)] sm:text-[9rem] lg:text-[11rem]";

  return (
    <div aria-hidden className={`${motion.rise} order-first flex justify-center md:order-none`} style={order(2)}>
      <div className="relative flex items-center gap-1 sm:gap-3">
        <span className={homeStyles.parallax} style={depth(-10)}>
          <span className={digit}>4</span>
        </span>

        {/* El cero: sol de la marca con rayos que giran y el personaje al centro. */}
        <span className="relative grid size-44 shrink-0 place-items-center sm:size-52 lg:size-64">
          <span className={homeStyles.rays} />
          <span className={homeStyles.raysAccent} />
          <svg viewBox="0 0 200 200" className={`${motion.spin} absolute inset-[8%] fill-white`}>
            <defs>
              <path id="not-found-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            {/* `textLength` = perímetro del círculo (2π·78): el texto cierra justo, sin encimarse. */}
            <text className="text-[12px] font-bold uppercase tracking-[0.2em]">
              <textPath href="#not-found-ring" textLength={490} lengthAdjust="spacing">
                {notFoundHero.ring.repeat(2)}
              </textPath>
            </text>
          </svg>
          <span
            className={`${homeStyles.parallax} grid size-[52%] place-items-center rounded-full bg-crimson shadow-2xl shadow-charcoal/50 ring-8 ring-white/20`}
            style={depth(8)}
          >
            {/* w-[4.75rem] = 76 px: por encima del mínimo de 75.6 px del logo. */}
            <Image src={notFoundHero.isotipo} alt="" className="h-auto w-[4.75rem] lg:w-24" />
          </span>
        </span>

        <span className={homeStyles.parallax} style={depth(10)}>
          <span className={digit}>4</span>
        </span>

        {notFoundHero.floaters.map((floater, index) => (
          <span
            key={floater.src.src}
            className={`${homeStyles.parallax} absolute hidden sm:block ${floater.position}`}
            style={depth(floater.depth)}
          >
            <span
              className={`${motion.float} grid ${floater.size} place-items-center rounded-full bg-white shadow-xl shadow-charcoal/40`}
              style={{ "--delay": `${index * -1.5}s` } as CSSProperties}
            >
              <Image src={floater.src} alt="" className="h-auto w-3/5" />
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Accesos a las páginas principales, con el cierre "Tu casa always". */
function Suggestions({ locale }: { locale: Locale }) {
  const { notFoundSuggestions } = notFoundContent[locale];
  return (
    <section aria-labelledby="sugerencias-title" className="bg-white px-4 pb-20 pt-14 sm:pb-28 sm:pt-16">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 text-center sm:mb-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-crimson">{notFoundSuggestions.eyebrow}</p>
          <h2 id="sugerencias-title" className="text-4xl sm:text-5xl">
            {notFoundSuggestions.title}
          </h2>
        </header>

        <ul className="grid gap-4 sm:gap-5 md:grid-cols-3">
          {notFoundSuggestions.links.map((link, index) => (
            <li key={link.href} className={motion.rise} style={order(6 + index)}>
              <Tilt
                max={5}
                className="group h-full rounded-[1.75rem] bg-white text-charcoal shadow-[0_1.5rem_3rem_-1.5rem] shadow-charcoal/40 ring-1 ring-charcoal/10 transition hover:ring-crimson/30"
              >
                <Link href={localizeHref(locale, link.href)} className="flex h-full flex-col gap-4 rounded-[inherit] p-6 sm:p-7">
                  <span className="grid size-14 place-items-center rounded-full bg-crimson/[0.08] transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
                    <Image src={link.icon} alt="" className="h-auto w-9" />
                  </span>
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-2xl font-bold">{link.title}</span>
                    <span
                      aria-hidden
                      className="grid size-10 shrink-0 place-items-center rounded-full bg-crimson text-white transition group-hover:translate-x-1 group-hover:shadow-lg group-hover:shadow-crimson/30"
                    >
                      →
                    </span>
                  </span>
                  <span className="leading-relaxed text-charcoal/85">{link.text}</span>
                </Link>
              </Tilt>
            </li>
          ))}
        </ul>

        <div className="mt-14 flex justify-center">
          <Image
            src={notFoundSuggestions.lettering.src}
            alt={notFoundSuggestions.lettering.alt}
            className={`${motion.stamp} h-auto w-56 sm:w-64`}
          />
        </div>
      </div>
    </section>
  );
}
