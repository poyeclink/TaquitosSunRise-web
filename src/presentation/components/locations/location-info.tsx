import { sharedHours, type Location, type LocationStatus, type WeeklyHours } from "@/core/domain/restaurant/location";
import type { Locale } from "@/core/domain/shared/locale";
import { TodoNote } from "@/presentation/components/todo-note";
import { formatAddress, hoursRows, mapsHref, soonBadge, soonText, telHref } from "@/presentation/format/location";

/** Etiquetas accesibles de los datos de una sucursal. */
const LABELS: Record<
  Locale,
  { call: (name: string, phone: string) => string; map: (name: string, address: string) => string; hours: string }
> = {
  es: {
    call: (name, phone) => `Llamar a Sunrise Taquitos ${name}: ${phone}`,
    map: (name, address) => `Ver Sunrise Taquitos ${name} en Google Maps: ${address}`,
    hours: "Horario",
  },
  en: {
    call: (name, phone) => `Call Sunrise Taquitos ${name}: ${phone}`,
    map: (name, address) => `See Sunrise Taquitos ${name} on Google Maps: ${address}`,
    hours: "Hours",
  },
};

/**
 * Piezas para mostrar las sucursales en cualquier fondo: heredan el color del texto
 * y atenúan con opacidad, así sirven igual sobre blanco, carmesí o charcoal.
 */

/**
 * Horario por filas: "Lun–Vie · 6 am – 2 pm". Sin horario (el cliente aún no lo entrega),
 * muestra un TODO con el nombre de la sucursal en vez de inventar uno.
 */
export function HoursList({
  hours,
  locale,
  name,
  status,
  className = "",
}: {
  hours: WeeklyHours | null;
  locale: Locale;
  /** Sucursal, para el TODO cuando falta el horario. */
  name?: string;
  /** Sucursal que aún no abre: en vez del horario, "Abre pronto". */
  status?: LocationStatus;
  className?: string;
}) {
  if (status) return <p className={`font-bold ${className}`}>{soonText(locale)}</p>;
  if (!hours) {
    return (
      <p className={className}>
        <TodoNote>horario{name ? ` de ${name}` : ""}</TodoNote>
      </p>
    );
  }
  return (
    <dl className={`grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 ${className}`}>
      {hoursRows(hours, locale).map((row) => (
        <div key={row.days} className="contents">
          <dt className="font-bold opacity-80">
            <span aria-hidden>{row.days}</span>
            <span className="sr-only">{row.daysLong}</span>
          </dt>
          <dd className="text-right tabular-nums">{row.time}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Teléfono que llama al tocarlo. Sin teléfono, un TODO (nunca un número inventado). */
export function PhoneLink({ location, locale, className = "" }: { location: Location; locale: Locale; className?: string }) {
  if (!location.phone && location.status) return <span className={`text-base ${className}`}>{soonText(locale)}</span>;
  if (!location.phone) {
    return (
      <span className={`text-sm font-normal ${className}`}>
        <TodoNote>teléfono de {location.name}</TodoNote>
      </span>
    );
  }
  return (
    <a
      href={telHref(location.phone)}
      aria-label={LABELS[locale].call(location.name, location.phone)}
      className={`-my-1 inline-block py-1 underline-offset-4 hover:underline ${className}`}
    >
      {location.phone}
    </a>
  );
}

export function AddressLink({ location, locale, className = "" }: { location: Location; locale: Locale; className?: string }) {
  return (
    <a
      href={mapsHref(location.address)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={LABELS[locale].map(location.name, formatAddress(location.address))}
      className={`underline-offset-4 hover:underline ${className}`}
    >
      {location.address.street}
      <br />
      {location.address.city}, {location.address.state} {location.address.zip}
    </a>
  );
}

/**
 * Lista de sucursales para fondos oscuros (footer, tarjetas carmesí o charcoal).
 * Si todas abren igual, el horario se muestra una sola vez al final; si no, cada una lleva el suyo.
 * `compact` (footer) deja solo teléfono y dirección: con varias sucursales, los horarios
 * alargarían la columna de más; viven en Ubicaciones y Contacto.
 */
export function LocationsDirectory({
  locations,
  locale,
  heading: Heading = "h3",
  compact = false,
}: {
  locations: readonly Location[];
  locale: Locale;
  heading?: "h3" | "h4";
  compact?: boolean;
}) {
  const shared = compact ? null : sharedHours(locations);

  return (
    <div className={`grid ${compact ? "gap-3" : "gap-4"}`}>
      {locations.map((location) => (
        <article key={location.id} className={`rounded-2xl bg-white/[0.08] ring-1 ring-white/15 ${compact ? "px-5 py-4" : "p-5"}`}>
          <Heading className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em]">
            <span aria-hidden className="size-1.5 rounded-full bg-aqua" />
            {location.name}
          </Heading>
          {location.status && (
            <p className="mt-2 inline-block rounded-full bg-white px-3 py-1 text-xs font-bold text-charcoal">
              {soonBadge(location.status, locale)}
            </p>
          )}
          <p className={`mt-2 font-bold ${compact ? "text-lg" : "text-xl"}`}>
            <PhoneLink location={location} locale={locale} />
          </p>
          <p className="mt-1 leading-snug opacity-90">
            <AddressLink location={location} locale={locale} />
          </p>
          {!shared && !compact && <HoursList hours={location.hours} locale={locale} name={location.name} status={location.status} className="mt-4 border-t border-white/15 pt-4 text-sm" />}
        </article>
      ))}
      {shared && (
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-80">{LABELS[locale].hours}</p>
          <HoursList hours={shared} locale={locale} className="mt-2 text-sm" />
        </div>
      )}
    </div>
  );
}
