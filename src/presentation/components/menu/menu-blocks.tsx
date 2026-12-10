import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import type { MenuItem } from "@/core/domain/menu/menu";
import homeStyles from "@/presentation/components/home/home.module.css";
import type { Locale } from "@/core/domain/shared/locale";
import { itemPhotos, menuContent, type MenuPhoto } from "@/presentation/components/menu/menu-content";
import motion from "@/presentation/components/motion/motion.module.css";
import { Tilt } from "@/presentation/components/motion/pointer-fx";
import { formatMoney } from "@/presentation/format/money";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

/** Etiqueta para lo que solo se sirve los fines de semana (charcoal: aqua no alcanza contraste). */
function WeekendBadge({ locale }: { locale: Locale }) {
  return (
    <span className="rounded-full bg-charcoal px-2.5 py-0.5 text-xs font-bold uppercase tracking-[0.12em] text-white">
      {menuContent[locale].menuCopy.weekends}
    </span>
  );
}

function PriceTag({ item, className = "" }: { item: MenuItem; className?: string }) {
  return (
    <span className={`rounded-full bg-crimson px-3.5 py-1 font-bold tabular-nums text-white shadow-lg shadow-charcoal/25 ${className}`}>
      {formatMoney(item.price)}
    </span>
  );
}

/**
 * Cómo se reparten las fotos en una cuadrícula de 6 columnas (3 tarjetas por fila) sin dejar huecos:
 * con 3, 6, 9… fotos la primera ocupa 2×2; con 4, 7… va a lo ancho; con 2, 5… las dos primeras van a la mitad.
 */
type CardShape = "tall" | "wide" | "normal";

function leadSpans(count: number): { readonly lead: number; readonly span: string; readonly shape: CardShape } {
  if (count % 3 === 0) return { lead: 1, span: "md:col-span-2 lg:col-span-4 lg:row-span-2", shape: "tall" };
  if (count % 3 === 1) return { lead: 1, span: "md:col-span-2 lg:col-span-6", shape: "wide" };
  return { lead: 2, span: "lg:col-span-3", shape: "normal" };
}

const PHOTO_BOX: Record<CardShape, string> = {
  tall: "aspect-[4/3] lg:aspect-auto lg:min-h-[24rem] lg:flex-1",
  wide: "aspect-[4/3] lg:aspect-auto lg:min-h-[22rem] lg:w-3/5",
  normal: "aspect-[4/3]",
};

function DishCard({
  item,
  photo,
  shape,
  index,
  locale,
}: {
  item: MenuItem;
  photo: MenuPhoto;
  shape: CardShape;
  index: number;
  locale: Locale;
}) {
  const big = shape !== "normal";
  return (
    <Tilt
      max={big ? 3 : 5}
      className={`${homeStyles.zoomOnHover} group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white text-charcoal shadow-[0_1.5rem_3rem_-1.75rem] shadow-charcoal/50 ring-1 ring-charcoal/10 ${
        shape === "wide" ? "lg:flex-row" : ""
      }`}
    >
      <div className={`relative shrink-0 overflow-hidden bg-crimson/[0.05] ${PHOTO_BOX[shape]}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          quality={90}
          sizes={big ? "(min-width: 1024px) 44rem, 100vw" : "(min-width: 1024px) 22rem, (min-width: 768px) 45vw, 100vw"}
          className={`${homeStyles.zoom} object-cover`}
        />
        <PriceTag item={item} className={`absolute right-4 top-4 ${big ? "text-xl" : "text-lg"}`} />
        {index === 0 && (
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-crimson shadow-lg">
            {menuContent[locale].menuCopy.favorite}
          </span>
        )}
      </div>
      <div className={`flex flex-col gap-2 p-5 sm:p-6 ${shape === "wide" ? "lg:justify-center lg:p-10" : ""}`}>
        <h3 className={`flex flex-wrap items-center gap-2 font-bold ${big ? "text-2xl sm:text-3xl" : "text-xl"}`}>
          {item.name}
          {item.weekendsOnly && <WeekendBadge locale={locale} />}
        </h3>
        {item.description && <p className={`leading-relaxed text-charcoal/85 ${big ? "sm:text-lg" : ""}`}>{item.description}</p>}
        {item.notes && <p className="text-sm font-bold text-crimson">{item.notes}</p>}
      </div>
    </Tilt>
  );
}

/**
 * Especiales: los platillos con foto como tarjetas grandes (el primero destacado) y el resto
 * en una carta "Más de la cocina" con ícono, descripción y precio con línea punteada.
 */
export function DishShowcase({ items, icon, locale }: { items: readonly MenuItem[]; icon?: StaticImageData; locale: Locale }) {
  const photos = itemPhotos(locale);
  const withPhoto = items.flatMap((item) => (photos[item.id] ? [{ item, photo: photos[item.id] }] : []));
  const without = items.filter((item) => !photos[item.id]);
  const { lead, span, shape } = leadSpans(withPhoto.length);

  return (
    <div className="grid gap-12">
      {withPhoto.length > 0 && (
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {withPhoto.map(({ item, photo }, index) => {
            const big = index < lead;
            return (
              <li key={item.id} className={`${motion.stagger} ${big ? span : "lg:col-span-2"}`} style={order(index)}>
                <DishCard item={item} photo={photo} shape={big ? shape : "normal"} index={index} locale={locale} />
              </li>
            );
          })}
        </ul>
      )}

      {without.length > 0 && (
        <div className="rounded-[2rem] bg-white p-6 shadow-[0_1.5rem_3rem_-2rem] shadow-charcoal/40 ring-1 ring-charcoal/10 sm:p-10">
          <h3 className="mb-6 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.25em] text-crimson">
            <span aria-hidden className="h-0.5 w-8 rounded-full bg-crimson" />
            {menuContent[locale].menuCopy.more}
          </h3>
          <ul className="grid gap-x-12 gap-y-6 md:grid-cols-2">
            {without.map((item) => (
              <li key={item.id} className="group flex gap-4">
                {icon && (
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-crimson/[0.08] transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
                    <Image src={icon} alt="" className="h-auto w-7" />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-3">
                    <p className="text-lg font-bold">{item.name}</p>
                    <span aria-hidden className="mb-1.5 min-w-4 flex-1 self-end border-b-2 border-dotted border-charcoal/25" />
                    <span className="text-lg font-bold tabular-nums text-crimson">{formatMoney(item.price)}</span>
                  </div>
                  {item.description && <p className="mt-1 leading-relaxed text-charcoal/85">{item.description}</p>}
                  {item.notes && <p className="mt-1 text-sm font-bold text-crimson">{item.notes}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** Lista compacta: nombre, línea punteada y precio. */
export function PriceList({ items, locale, dark = false }: { items: readonly MenuItem[]; locale: Locale; dark?: boolean }) {
  return (
    <ul className="grid">
      {items.map((item) => (
        <li key={item.id} className={`flex items-baseline gap-3 border-b py-3 last:border-0 ${dark ? "border-white/15" : "border-charcoal/10"}`}>
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-2 font-bold sm:text-lg">
              {item.name}
              {/* En la tarjeta oscura (Weekends only) el título ya lo dice. */}
              {item.weekendsOnly && !dark && <WeekendBadge locale={locale} />}
            </p>
            {item.description && <p className="text-sm">{item.description}</p>}
          </div>
          <span
            aria-hidden
            className={`mb-1.5 min-w-4 flex-1 self-end border-b-2 border-dotted ${dark ? "border-white/30" : "border-charcoal/25"}`}
          />
          <span className={`font-bold tabular-nums sm:text-lg ${dark ? "text-white" : "text-crimson"}`}>{formatMoney(item.price)}</span>
        </li>
      ))}
    </ul>
  );
}

/** Tarjeta con encabezado e ícono para un grupo de precios (sides, extras). */
export function PriceCard({
  title,
  items,
  locale,
  icon,
  highlight = false,
}: {
  title: string;
  items: readonly MenuItem[];
  locale: Locale;
  icon?: StaticImageData;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex h-full flex-col rounded-[1.75rem] p-6 shadow-[0_1.5rem_3rem_-2rem] shadow-charcoal/40 sm:p-7 ${
        highlight ? "bg-charcoal text-white" : "bg-white text-charcoal ring-1 ring-charcoal/10"
      }`}
    >
      <h3 className="mb-3 flex items-center gap-3 text-xl font-bold sm:text-2xl">
        {icon && (
          <span className={`grid size-11 place-items-center rounded-full ${highlight ? "bg-white" : "bg-crimson/[0.08]"}`}>
            <Image src={icon} alt="" className="h-auto w-6" />
          </span>
        )}
        {title}
      </h3>
      <PriceList items={items} locale={locale} dark={highlight} />
    </div>
  );
}

/** Tabla con una columna por tamaño (Regular / Large / Small, Individual / ½ Galón). */
export function VariantTable({ items, caption, dark = false }: { items: readonly MenuItem[]; caption: string; dark?: boolean }) {
  const columns = [...new Set(items.flatMap((item) => (item.variants ?? []).map((v) => v.label)))];
  const line = dark ? "border-white/15" : "border-charcoal/10";

  return (
    <table className="w-full text-left">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className={`border-b-2 text-xs font-bold uppercase tracking-[0.15em] sm:text-sm ${dark ? "border-white/30 text-white/85" : "border-charcoal/20 text-charcoal/80"}`}>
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
          <tr key={item.id} className={`border-b align-baseline transition-colors last:border-0 ${line} ${dark ? "hover:bg-white/5" : "hover:bg-crimson/[0.03]"}`}>
            <th scope="row" className="py-3.5 pr-2 font-bold">
              <span className="text-base sm:text-lg">{item.name}</span>
              {item.description && <span className={`block text-sm font-normal ${dark ? "text-white/85" : ""}`}>{item.description}</span>}
              {item.notes && <span className={`block text-sm font-bold ${dark ? "text-white" : "text-crimson"}`}>{item.notes}</span>}
            </th>
            {columns.map((label) => {
              const variant = item.variants?.find((v) => v.label === label);
              return (
                <td
                  key={label}
                  className={`px-1 py-3.5 text-right text-base font-bold tabular-nums sm:px-4 sm:text-lg ${dark ? "text-white" : "text-crimson"}`}
                >
                  {variant ? formatMoney(variant.price) : <span aria-label="No disponible">—</span>}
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
export function SimpleCards({ items, icon }: { items: readonly MenuItem[]; icon?: StaticImageData }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.id} className="group flex gap-4 rounded-[1.5rem] border-2 border-dashed border-crimson/40 bg-white p-5">
          {icon && (
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-crimson/[0.08] transition-transform duration-500 group-hover:-rotate-12">
              <Image src={icon} alt="" className="h-auto w-7" />
            </span>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-4">
              <h4 className="text-xl font-bold">{item.name}</h4>
              <span className="text-xl font-bold tabular-nums text-crimson">{formatMoney(item.price)}</span>
            </div>
            {item.description && <p className="mt-1 text-charcoal/85">{item.description}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
