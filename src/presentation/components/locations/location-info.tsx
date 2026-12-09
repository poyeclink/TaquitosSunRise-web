import { sharedHours, type Location, type WeeklyHours } from "@/core/domain/restaurant/location";
import { formatAddress, hoursRows, mapsHref, telHref } from "@/presentation/format/location";

/**
 * Piezas para mostrar las sucursales en cualquier fondo: heredan el color del texto
 * y atenúan con opacidad, así sirven igual sobre blanco, carmesí o charcoal.
 */

/** Horario por filas: "Lun–Vie · 6 am – 2 pm". */
export function HoursList({ hours, className = "" }: { hours: WeeklyHours; className?: string }) {
  return (
    <dl className={`grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 ${className}`}>
      {hoursRows(hours).map((row) => (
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

export function PhoneLink({ location, className = "" }: { location: Location; className?: string }) {
  return (
    <a
      href={telHref(location.phone)}
      aria-label={`Llamar a Sunrise Taquitos ${location.name}: ${location.phone}`}
      className={`underline-offset-4 hover:underline ${className}`}
    >
      {location.phone}
    </a>
  );
}

export function AddressLink({ location, className = "" }: { location: Location; className?: string }) {
  return (
    <a
      href={mapsHref(location.address)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver Sunrise Taquitos ${location.name} en Google Maps: ${formatAddress(location.address)}`}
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
 */
export function LocationsDirectory({
  locations,
  heading: Heading = "h3",
}: {
  locations: readonly Location[];
  heading?: "h3" | "h4";
}) {
  const shared = sharedHours(locations);

  return (
    <div className="grid gap-4">
      {locations.map((location) => (
        <article key={location.id} className="rounded-2xl bg-white/[0.08] p-5 ring-1 ring-white/15">
          <Heading className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em]">
            <span aria-hidden className="size-1.5 rounded-full bg-aqua" />
            {location.name}
          </Heading>
          <p className="mt-2 text-xl font-bold">
            <PhoneLink location={location} />
          </p>
          <p className="mt-1 leading-snug opacity-90">
            <AddressLink location={location} />
          </p>
          {!shared && <HoursList hours={location.hours} className="mt-4 border-t border-white/15 pt-4 text-sm" />}
        </article>
      ))}
      {shared && (
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-80">Horario</p>
          <HoursList hours={shared} className="mt-2 text-sm" />
        </div>
      )}
    </div>
  );
}
