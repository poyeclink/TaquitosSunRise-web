import Image, { type StaticImageData } from "next/image";
import type { MenuItem } from "@/core/domain/menu/menu";
import { formatMoney } from "@/presentation/format/money";
import type { Locale } from "@/core/domain/shared/locale";
import { menuContent } from "@/presentation/components/menu/menu-content";

/** Etiqueta para lo que solo se sirve los fines de semana (charcoal: aqua no alcanza contraste). */
function WeekendBadge({ label }: { label: string }) {
  return (
    <span className="rounded-full bg-charcoal px-2.5 py-0.5 text-xs font-bold uppercase tracking-[0.12em] text-white">
      {label}
    </span>
  );
}

/** Tarjetas con foto (o ícono de marca si no hay) y precio en una etiqueta. */
export function SpecialCards({
  items,
  icon,
  locale,
}: {
  items: readonly MenuItem[];
  icon?: StaticImageData;
  locale: Locale;
}) {
  const { itemPhotos } = menuContent[locale];
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const photo = itemPhotos[item.id];
        return (
          <li key={item.id} className="flex flex-col overflow-hidden rounded-[1.5rem] border-2 border-charcoal/10 bg-white">
            <div className="relative aspect-[4/3] bg-crimson/[0.06]">
              {photo ? (
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 90vw"
                  className="object-cover"
                />
              ) : (
                icon && <Image src={icon} alt="" className="absolute inset-0 m-auto h-auto w-1/4" />
              )}
              <span className="absolute right-3 top-3 rounded-full bg-crimson px-3.5 py-1 text-lg font-bold tabular-nums text-white shadow-lg shadow-charcoal/20">
                {formatMoney(item.price)}
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h3 className="text-xl font-bold">{item.name}</h3>
              {item.description && <p className="leading-relaxed">{item.description}</p>}
              {item.notes && <p className="mt-auto text-sm font-bold text-crimson">{item.notes}</p>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Lista compacta: nombre, línea punteada y precio. */
export function PriceList({ items, locale }: { items: readonly MenuItem[]; locale: Locale }) {
  const { menuCopy } = menuContent[locale];
  return (
    <ul className="grid gap-x-12 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.id} className="flex items-baseline gap-3 border-b border-charcoal/10 py-3">
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-2 text-lg font-bold">
              {item.name}
              {item.weekendsOnly && <WeekendBadge label={menuCopy.weekends} />}
            </p>
            {item.description && <p className="text-sm">{item.description}</p>}
          </div>
          <span aria-hidden className="mb-1.5 min-w-4 flex-1 self-end border-b-2 border-dotted border-charcoal/25" />
          <span className="text-lg font-bold tabular-nums text-crimson">{formatMoney(item.price)}</span>
        </li>
      ))}
    </ul>
  );
}

/** Tabla con una columna por tamaño (Regular / Large / Small, Individual / ½ Galón). */
export function VariantTable({
  items,
  caption,
  locale,
}: {
  items: readonly MenuItem[];
  caption: string;
  locale: Locale;
}) {
  const { menuCopy } = menuContent[locale];
  const columns = [...new Set(items.flatMap((item) => (item.variants ?? []).map((v) => v.label)))];

  return (
    <table className="w-full text-left">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b-2 border-charcoal/20 text-xs font-bold uppercase tracking-[0.15em] text-charcoal/80 sm:text-sm">
          <th scope="col" className="py-3 pr-2">
            {caption}
          </th>
          {columns.map((label) => (
            <th key={label} scope="col" className="px-1 py-3 text-right sm:px-4">
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id} className="border-b border-charcoal/10 align-baseline">
            <th scope="row" className="py-3 pr-2 font-bold">
              <span className="text-base sm:text-lg">{item.name}</span>
              {item.description && <span className="block text-sm font-normal">{item.description}</span>}
              {item.notes && <span className="block text-sm font-bold text-crimson">{item.notes}</span>}
            </th>
            {columns.map((label) => {
              const variant = item.variants?.find((v) => v.label === label);
              return (
                <td key={label} className="px-1 py-3 text-right text-base font-bold tabular-nums text-crimson sm:px-4 sm:text-lg">
                  {variant ? formatMoney(variant.price) : <span aria-label={menuCopy.unavailable}>—</span>}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Tarjetas simples sin foto (Kid Box). */
export function SimpleCards({ items }: { items: readonly MenuItem[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.id} className="rounded-[1.25rem] border-2 border-dashed border-crimson/40 bg-crimson/[0.04] p-5">
          <div className="flex items-baseline justify-between gap-4">
            <h4 className="text-xl font-bold">{item.name}</h4>
            <span className="text-xl font-bold tabular-nums text-crimson">{formatMoney(item.price)}</span>
          </div>
          {item.description && <p className="mt-2">{item.description}</p>}
        </li>
      ))}
    </ul>
  );
}
