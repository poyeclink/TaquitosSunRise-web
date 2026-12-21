"use client";

import type { Location } from "@/core/domain/restaurant/location";
import type { Locale } from "@/core/domain/shared/locale";
import { contactContent } from "@/presentation/components/contact/contact-content";
import { useTabs } from "@/presentation/components/home/use-tabs";
import { AddressLink, HoursList, PhoneLink } from "@/presentation/components/locations/location-info";
import { mapsHref } from "@/presentation/format/location";

/**
 * Selector de sucursal dentro de la tarjeta de ubicación: cada pestaña muestra su dirección,
 * su teléfono y su horario. Los paneles comparten la misma celda del grid, así la tarjeta
 * no cambia de alto al pasar de una sucursal a otra.
 */
export function LocationSwitch({ locations, locale }: { locations: readonly Location[]; locale: Locale }) {
  const copy = contactContent[locale].location;
  const { active, tabProps, panelProps } = useTabs(locations.length);

  return (
    <div className="flex flex-col gap-5">
      {locations.length > 1 && (
        <div role="tablist" aria-label={copy.switchLabel} className="grid auto-cols-fr grid-flow-col gap-1 rounded-full bg-charcoal/[0.06] p-1">
          {locations.map((location, index) => (
            <button
              key={location.id}
              {...tabProps(index)}
              className={`min-w-0 rounded-full px-1 py-2.5 text-[0.8125rem] font-bold transition max-[359px]:text-xs sm:px-4 sm:text-sm ${
                index === active ? "bg-crimson text-white shadow-md shadow-crimson/30" : "text-charcoal hover:bg-white"
              }`}
            >
              {location.name}
            </button>
          ))}
        </div>
      )}

      <div className="grid">
        {locations.map((location, index) => {
          const on = index === active;
          return (
            <div
              key={location.id}
              {...panelProps(index)}
              hidden={undefined}
              className={`col-start-1 row-start-1 flex flex-col gap-4 transition-opacity duration-300 ${on ? "opacity-100" : "invisible opacity-0"}`}
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-charcoal/80">{copy.addressLabel}</p>
                <p className="mt-1 text-lg font-medium leading-snug">
                  <AddressLink location={location} locale={locale} />
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-charcoal/80">{copy.phoneLabel}</p>
                <p className="mt-1 text-lg font-bold">
                  <PhoneLink location={location} locale={locale} />
                </p>
              </div>
              <div className="border-t border-charcoal/10 pt-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-charcoal/80">{copy.hoursLabel}</p>
                <HoursList hours={location.hours} locale={locale} name={location.name} status={location.status} className="mt-2" />
              </div>
              <a
                href={mapsHref(location.address)}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={on ? undefined : -1}
                className="group mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-6 py-3 font-bold text-white shadow-lg shadow-crimson/30 transition hover:-translate-y-0.5"
              >
                {copy.directions}
                <span className="sr-only"> {copy.directionsTo(location.name)}</span>
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  ↗
                </span>
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
