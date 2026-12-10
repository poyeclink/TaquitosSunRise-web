import Image from "next/image";
import type { CSSProperties } from "react";
import type { Menu, MenuCategory } from "@/core/domain/menu/menu";
import type { Locale } from "@/core/domain/shared/locale";
import { BoxCard } from "@/presentation/components/menu/box-card";
import { DishShowcase, PriceCard, SimpleCards, VariantTable } from "@/presentation/components/menu/menu-blocks";
import {
  categoryIcons,
  itemPhotos,
  menuContent,
  menuSections,
  type MenuSection,
  type SectionTone,
} from "@/presentation/components/menu/menu-content";
import { MenuNav } from "@/presentation/components/menu/menu-nav";
import { TacoBuilder } from "@/presentation/components/menu/taco-builder";
import motion from "@/presentation/components/motion/motion.module.css";
import { TodoNote } from "@/presentation/components/todo-note";
import texturaCrimson from "@brand/texturas/textura-crimson.svg";

interface ResolvedSection {
  readonly section: MenuSection;
  readonly categories: readonly MenuCategory[];
}

const order = (i: number) => ({ "--i": i }) as CSSProperties;

/** Une las secciones de la página con las categorías que trae el menú. Las sobrantes van como lista. */
function resolve(menu: Menu, locale: Locale): ResolvedSection[] {
  const byId = new Map(menu.categories.map((category) => [category.id, category]));
  const used = new Set<string>();
  const sections = menuSections(locale).flatMap((section) => {
    const categories = section.categories.flatMap((id) => byId.get(id) ?? []);
    categories.forEach((category) => used.add(category.id));
    return categories.length ? [{ section, categories }] : [];
  });
  const extra = menu.categories
    .filter((category) => !used.has(category.id))
    .map((category) => ({
      section: { id: `cat-${category.id}`, label: category.name, title: category.name, layout: "lists", categories: [category.id] } satisfies MenuSection,
      categories: [category],
    }));
  return [...sections, ...extra];
}

const BAND: Record<SectionTone, string> = {
  white: "bg-white text-charcoal",
  tint: "bg-crimson/[0.04] text-charcoal",
  crimson: "bg-crimson text-white",
  charcoal: "bg-charcoal text-white",
};

const isDark = (tone: SectionTone) => tone === "crimson" || tone === "charcoal";

/** Encabezado de sección: número, ícono y nombre corto arriba; título grande e intro al lado. */
function SectionHeader({ section, index, tone }: { section: MenuSection; index: number; tone: SectionTone }) {
  const dark = isDark(tone);
  return (
    <header className="mb-10 grid gap-5 sm:mb-14 md:grid-cols-[1fr_auto] md:items-end md:gap-10">
      <div className={motion.stagger} style={order(0)}>
        <p className={`flex items-center gap-3 text-sm font-bold uppercase tracking-[0.25em] ${dark ? "text-white" : "text-crimson"}`}>
          {section.icon && (
            <span className="grid size-11 place-items-center rounded-full bg-white shadow-lg shadow-charcoal/15">
              <Image src={section.icon} alt="" className="h-auto w-6" />
            </span>
          )}
          <span aria-hidden className="tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span aria-hidden className={`h-0.5 w-8 rounded-full ${dark ? "bg-white/60" : "bg-crimson/40"}`} />
          {section.label}
        </p>
        <h2 id={`${section.id}-title`} className="mt-4 text-balance text-4xl font-bold leading-[1.05] sm:text-6xl">
          {section.title}
        </h2>
      </div>
      {section.intro && (
        <p className={`${motion.stagger} max-w-sm text-lg leading-relaxed ${dark ? "text-white/90" : "text-charcoal/85"}`} style={order(1)}>
          {section.intro}
        </p>
      )}
    </header>
  );
}

function SectionBody({ section, categories, locale }: ResolvedSection & { locale: Locale }) {
  const [first] = categories;

  switch (section.layout) {
    case "builder": {
      const builders = first.items.filter((item) => item.optionGroups);
      const kids = first.items.filter((item) => !item.optionGroups);
      return (
        <>
          {builders.length > 0 && <TacoBuilder items={builders} locale={locale} />}
          {kids.length > 0 && (
            <div className="mt-16">
              <h3 className="mb-5 text-2xl font-bold sm:text-3xl">Kid Box</h3>
              <SimpleCards items={kids} icon={categoryIcons[first.id]} />
            </div>
          )}
        </>
      );
    }
    case "boxes":
      return (
        <ul className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          {first.items.map((item, index) => (
            <li key={item.id} className={motion.stagger} style={order(index)}>
              <BoxCard item={item} icon={section.icon} locale={locale} />
            </li>
          ))}
        </ul>
      );
    case "cards":
      return <DishShowcase items={first.items} icon={section.icon} locale={locale} />;
    case "coffee":
    case "drinks": {
      const [table, ...rest] = categories;
      const photos = table.items.flatMap((item) => itemPhotos(locale)[item.id] ?? []);
      const dark = section.tone === "charcoal";
      return (
        <div className={`grid gap-10 ${photos.length ? "lg:grid-cols-[0.8fr_1.2fr] lg:gap-14" : ""}`}>
          {photos.length > 0 && (
            <div className="hidden lg:block">
              <div className="sticky top-44 h-[28rem]">
                {photos.slice(0, 2).map((photo, index) => (
                  <div
                    key={photo.alt}
                    className={`${motion.stagger} absolute w-[66%] overflow-hidden rounded-[1.75rem] shadow-2xl shadow-charcoal ring-4 ring-white ${
                      index === 0 ? "left-0 top-0 z-10 rotate-[-4deg]" : "bottom-0 right-0 rotate-[5deg]"
                    }`}
                    style={order(index)}
                  >
                    <div className="relative aspect-[4/5]">
                      <Image src={photo.src} alt={photo.alt} fill sizes="20rem" quality={90} className="object-cover" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="grid gap-6">
            <div className={`rounded-[1.75rem] p-5 sm:p-8 ${dark ? "bg-white/[0.06] ring-1 ring-white/15" : "bg-white shadow-[0_1.5rem_3rem_-2rem] shadow-charcoal/40 ring-1 ring-charcoal/10"}`}>
              <VariantTable items={table.items} caption={table.name} dark={dark} />
            </div>
            {rest.map((category) => (
              <PriceCard key={category.id} title={category.name} items={category.items} locale={locale} icon={categoryIcons[category.id]} />
            ))}
          </div>
        </div>
      );
    }
    default:
      return (
        <ul className={`grid gap-5 ${categories.length > 1 ? "md:grid-cols-2 lg:grid-cols-3" : ""}`}>
          {categories.map((category, index) => (
            <li key={category.id} className={motion.stagger} style={order(index)}>
              <PriceCard
                title={category.name}
                items={category.items}
                locale={locale}
                icon={categoryIcons[category.id] ?? section.icon}
                highlight={category.items.every((item) => item.weekendsOnly)}
              />
            </li>
          ))}
        </ul>
      );
  }
}

export function MenuView({ menu, locale }: { menu: Menu; locale: Locale }) {
  const sections = resolve(menu, locale);

  if (sections.length === 0) {
    return (
      <p className="mx-auto max-w-6xl px-4 py-16">
        <TodoNote>{menuContent[locale].menuCopy.sourceTodo}</TodoNote>
      </p>
    );
  }

  return (
    <>
      <MenuNav items={sections.map(({ section }) => ({ id: section.id, label: section.label, icon: section.icon }))} locale={locale} />
      {sections.map(({ section, categories }, index) => {
        const tone = section.tone ?? "white";
        return (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-title`}
            className={`relative isolate scroll-mt-40 overflow-hidden px-4 py-16 sm:py-24 ${BAND[tone]}`}
          >
            {tone === "crimson" && <Image src={texturaCrimson} alt="" fill sizes="100vw" className="-z-10 object-cover" />}
            <div className="mx-auto max-w-6xl">
              <SectionHeader section={section} index={index} tone={tone} />
              <SectionBody section={section} categories={categories} locale={locale} />
            </div>
          </section>
        );
      })}
    </>
  );
}
