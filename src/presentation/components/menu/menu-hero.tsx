import Image from "next/image";
import type { CSSProperties } from "react";
import type { Menu, MenuItem } from "@/core/domain/menu/menu";
import type { Locale } from "@/core/domain/shared/locale";
import contactStyles from "@/presentation/components/contact/contact.module.css";
import homeStyles from "@/presentation/components/home/home.module.css";
import { featuredItems, itemPhotos, menuContent } from "@/presentation/components/menu/menu-content";
import motion from "@/presentation/components/motion/motion.module.css";
import { Magnetic, PointerField, Tilt } from "@/presentation/components/motion/pointer-fx";
import { formatMoney } from "@/presentation/format/money";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

/** Posición y giro de cada foto del collage: la grande a la izquierda y dos apiladas a la derecha, sin taparse. */
const COLLAGE = [
  { frame: "left-0 top-[22%] w-[56%] rotate-[-3deg] z-20", depth: 10 },
  { frame: "right-0 top-0 w-[42%] rotate-[4deg] z-10", depth: -14 },
  { frame: "bottom-0 right-[3%] w-[42%] rotate-[-2deg] z-10", depth: 18 },
];

const allItems = (menu: Menu) => menu.categories.flatMap((category) => category.items);
const cheapest = (items: readonly MenuItem[]) =>
  items.reduce<MenuItem | null>((min, item) => (!min || item.price.amountInCents < min.price.amountInCents ? item : min), null);

/**
 * Hero del menú: carmesí con la textura de la marca, el lettering "Home of the breakfast taco",
 * datos rápidos sacados del propio menú y un collage de platillos con su precio real.
 */
export function MenuHero({ menu, locale }: { menu: Menu; locale: Locale }) {
  const copy = menuContent[locale].menuHero;
  const photos = itemPhotos(locale);
  const items = allItems(menu);
  const featured = featuredItems.flatMap((id) => {
    const item = items.find((candidate) => candidate.id === id);
    const photo = photos[id];
    return item && photo ? [{ item, photo }] : [];
  });
  const byCategory = (id: string) => menu.categories.find((category) => category.id === id)?.items ?? [];
  const taco = cheapest(byCategory("build-your-own").filter((item) => item.optionGroups));
  const coffee = cheapest(byCategory("coffee"));

  const stats = [
    { value: String(items.length), label: copy.stats.items },
    taco && { value: `${copy.stats.from} ${formatMoney(taco.price)}`, label: copy.stats.taco },
    coffee && { value: `${copy.stats.from} ${formatMoney(coffee.price)}`, label: copy.stats.coffee },
  ].filter((stat) => !!stat);

  return (
    <section aria-labelledby="menu-title" className="relative isolate overflow-hidden bg-crimson text-white">
      <Image src={copy.texture} alt="" fill sizes="100vw" className="-z-10 object-cover" />

      <PointerField className="relative">
        <div aria-hidden className={contactStyles.spotlight} />
        <div
          className={`${motion.heroExit} mx-auto grid max-w-6xl items-center gap-12 px-4 pb-24 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-28`}
        >
          <div className="flex flex-col items-start gap-5">
            <Image
              src={copy.lettering.src}
              alt={copy.lettering.alt}
              className={`${motion.rise} h-auto w-36 sm:w-44`}
              style={order(0)}
            />
            <h1 id="menu-title" className="text-balance text-5xl leading-[1.02] sm:text-6xl">
              <span className="sr-only">{copy.eyebrow}: </span>
              {copy.title.map((line, index) => (
                <span key={line} className={`${motion.rise} block`} style={order(index + 1)}>
                  {line}
                </span>
              ))}
            </h1>
            <p className={`${motion.rise} max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl`} style={order(3)}>
              {copy.lead}
            </p>
            <div className={`${motion.rise} grid w-full gap-3 sm:flex sm:w-auto sm:flex-wrap`} style={order(4)}>
              <Magnetic>
                <a
                  href={copy.primary.href}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-lg font-bold text-crimson shadow-lg shadow-charcoal/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-white"
                >
                  {copy.primary.label}
                  <span aria-hidden className={homeStyles.nudge}>
                    ↓
                  </span>
                </a>
              </Magnetic>
              <a
                href={copy.secondary.href}
                className="inline-flex items-center justify-center rounded-full border-2 border-white/70 px-7 py-3.5 text-lg font-bold transition hover:bg-white hover:text-crimson focus-visible:outline-white"
              >
                {copy.secondary.label}
              </a>
            </div>

            <dl className={`${motion.rise} mt-2 grid w-full max-w-xl grid-cols-3 gap-2 sm:gap-3`} style={order(5)}>
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col rounded-2xl bg-white/10 px-3 py-3 ring-1 ring-white/20 backdrop-blur-sm sm:px-4">
                  <dt className="text-xs leading-tight text-white/90 sm:text-sm">{stat.label}</dt>
                  <dd className="order-first text-lg font-bold leading-tight sm:text-2xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {featured.length > 0 && (
            <div aria-hidden className="relative mx-auto hidden aspect-[1/0.92] w-full max-w-[34rem] sm:block">
              {featured.map(({ item, photo }, index) => {
                const slot = COLLAGE[index % COLLAGE.length];
                return (
                  <div
                    key={item.id}
                    className={`${homeStyles.parallax} absolute ${slot.frame}`}
                    style={{ "--depth": slot.depth } as CSSProperties}
                  >
                    <div className={motion.rise} style={order(3 + index)}>
                      <Tilt max={6} className="rounded-[1.75rem] bg-white p-2 shadow-2xl shadow-charcoal/50">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.35rem]">
                          <Image
                            src={photo.src}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 22rem, 60vw"
                            quality={90}
                            preload={index === 0}
                            className="object-cover"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2 px-2 pb-1 pt-2 text-charcoal">
                          <span className="truncate text-sm font-bold sm:text-base">{item.name}</span>
                          <span className="shrink-0 rounded-full bg-crimson px-2.5 py-0.5 text-sm font-bold tabular-nums text-white">
                            {formatMoney(item.price)}
                          </span>
                        </div>
                      </Tilt>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </PointerField>

      <svg aria-hidden viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-10 w-full fill-white sm:h-16">
        <path d="M0 90C360 10 1080 10 1440 90Z" />
      </svg>
    </section>
  );
}
