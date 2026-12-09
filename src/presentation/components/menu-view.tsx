import type { Menu, MenuCategory } from "@/core/domain/menu/menu";
import { BoxCard } from "@/presentation/components/menu/box-card";
import { PriceList, SimpleCards, SpecialCards, VariantTable } from "@/presentation/components/menu/menu-blocks";
import type { Locale } from "@/core/domain/shared/locale";
import { menuContent, type MenuSection } from "@/presentation/components/menu/menu-content";
import { MenuNav } from "@/presentation/components/menu/menu-nav";
import { TacoBuilder } from "@/presentation/components/menu/taco-builder";
import { TodoNote } from "@/presentation/components/todo-note";
import { getLocale } from "@/presentation/i18n/locale";

interface ResolvedSection {
  readonly section: MenuSection;
  readonly categories: readonly MenuCategory[];
}

/** Une las secciones de la página con las categorías que trae el menú. Las sobrantes van como lista. */
function resolve(menu: Menu, menuSections: readonly MenuSection[]): ResolvedSection[] {
  const byId = new Map(menu.categories.map((category) => [category.id, category]));
  const used = new Set<string>();
  const sections = menuSections.flatMap((section) => {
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

function SectionBody({ section, categories, locale }: ResolvedSection & { locale: Locale }) {
  const [first] = categories;
  const { menuCopy } = menuContent[locale];

  switch (section.layout) {
    case "builder": {
      const builders = first.items.filter((item) => item.optionGroups);
      const kids = first.items.filter((item) => !item.optionGroups);
      return (
        <>
          {builders.length > 0 && <TacoBuilder items={builders} locale={locale} />}
          {kids.length > 0 && (
            <div className="mt-14">
              <h3 className="mb-4 text-2xl font-bold">{menuCopy.kidBox}</h3>
              <SimpleCards items={kids} />
            </div>
          )}
        </>
      );
    }
    case "boxes":
      return (
        <ul className="grid gap-6 lg:grid-cols-2">
          {first.items.map((item) => (
            <li key={item.id} className="flex">
              <div className="flex-1">
                <BoxCard item={item} locale={locale} />
              </div>
            </li>
          ))}
        </ul>
      );
    case "cards":
      return <SpecialCards items={first.items} icon={section.icon} locale={locale} />;
    case "coffee":
    case "drinks": {
      const [table, ...rest] = categories;
      return (
        <div className="grid gap-12">
          <VariantTable items={table.items} caption={table.name} locale={locale} />
          {rest.map((category) => (
            <div key={category.id}>
              <h3 className="mb-2 text-2xl font-bold">{category.name}</h3>
              <PriceList items={category.items} locale={locale} />
            </div>
          ))}
        </div>
      );
    }
    default:
      return (
        <div className="grid gap-12">
          {categories.map((category) => (
            <div key={category.id}>
              {categories.length > 1 && <h3 className="mb-2 text-2xl font-bold">{category.name}</h3>}
              <PriceList items={category.items} locale={locale} />
            </div>
          ))}
        </div>
      );
  }
}

export async function MenuView({ menu }: { menu: Menu }) {
  const locale = await getLocale();
  const sections = resolve(menu, menuContent[locale].menuSections);

  if (sections.length === 0) {
    return (
      <p>
        <TodoNote>el menú y los precios se cargarán desde Toast POS.</TodoNote>
      </p>
    );
  }

  return (
    <>
      <MenuNav items={sections.map(({ section }) => ({ id: section.id, label: section.label }))} locale={locale} />
      {sections.map(({ section, categories }) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="border-b border-charcoal/10 py-14 last:border-0 sm:py-20">
          <div className="mb-8 sm:mb-10">
            <h2 id={`${section.id}-title`} className="text-balance text-3xl font-bold text-crimson sm:text-5xl">
              {section.title}
            </h2>
            {section.intro && <p className="mt-3 max-w-xl text-lg sm:text-xl">{section.intro}</p>}
          </div>
          <SectionBody section={section} categories={categories} locale={locale} />
        </section>
      ))}
    </>
  );
}
