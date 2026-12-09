"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Location } from "@/core/domain/restaurant/location";
import homeStyles from "@/presentation/components/home/home.module.css";
import { AddressLink, HoursList, PhoneLink } from "@/presentation/components/locations/location-info";
import { branchPhotos, locationsFinder as copy } from "@/presentation/components/locations/locations-content";
import { LocationsMap } from "@/presentation/components/locations/locations-map";
import { OpenStatus } from "@/presentation/components/locations/open-status";
import motion from "@/presentation/components/motion/motion.module.css";
import { mapsHref, telHref } from "@/presentation/format/location";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

/** `#spring` en la URL (desde el hero, el footer u otro sitio) elige esa sucursal. */
const idFromHash = (locations: readonly Location[]) => {
  const hash = decodeURIComponent(window.location.hash.slice(1));
  return locations.some(({ id }) => id === hash) ? hash : null;
};

/**
 * Buscador de sucursales: tarjetas con foto, estado, dirección, teléfono y horario a un lado,
 * y el mapa al otro (arriba en móvil). Elegir una tarjeta mueve el mapa; tocar un pin marca su tarjeta.
 */
export function LocationsFinder({ locations }: { locations: readonly Location[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const mapBox = useRef<HTMLDivElement>(null);

  /** Desde una tarjeta. En móvil el mapa queda arriba de la lista: se sube a verlo. */
  const selectFromCard = (id: string | null) => {
    setSelectedId(id);
    if (id && !window.matchMedia("(min-width: 1024px)").matches) {
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      mapBox.current?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "center" });
    }
  };

  useEffect(() => {
    const sync = () => {
      const id = idFromHash(locations);
      if (id) setSelectedId(id);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [locations]);

  /** Desde el mapa: marca la tarjeta y la acerca a la vista si quedó fuera. */
  const selectFromMap = useCallback((id: string) => {
    setSelectedId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, []);

  const selected = locations.find(({ id }) => id === selectedId) ?? null;

  return (
    <section id="mapa" aria-labelledby="mapa-title" className="scroll-mt-28 bg-white px-4 pb-20 pt-6 sm:pb-28">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,28rem)_1fr] lg:gap-10">
        <header className="lg:col-start-1">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-crimson">{copy.eyebrow}</p>
          <h2 id="mapa-title" className="text-4xl sm:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-3 max-w-md text-lg leading-relaxed text-charcoal/85">{copy.lead}</p>
        </header>

        {/* Mapa: arriba en móvil, fijo a la derecha en escritorio. */}
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div ref={mapBox} className="relative h-[24rem] overflow-hidden rounded-[2rem] shadow-[0_2rem_4rem_-2rem] shadow-charcoal/50 ring-1 ring-charcoal/10 sm:h-[30rem] lg:sticky lg:top-28 lg:h-[calc(100svh-9rem)] lg:max-h-[50rem] lg:min-h-[34rem]">
            <LocationsMap
              locations={locations}
              selectedId={selectedId}
              highlightedId={hoveredId}
              onSelect={selectFromMap}
            />

            {/* Sucursal elegida, sobre el mapa. */}
            {selected && (
              <div
                key={selected.id}
                className={`${motion.enter} pointer-events-none absolute inset-x-3 top-3 z-[500] flex justify-between gap-3 sm:inset-x-4 sm:top-4`}
              >
                <div className="pointer-events-auto flex min-w-0 items-center gap-3 rounded-2xl bg-white/95 py-2 pl-2 pr-4 shadow-xl shadow-charcoal/25 backdrop-blur">
                  <Image
                    src={branchPhotos(selected.id).cover.src}
                    alt=""
                    sizes="3rem"
                    className="size-12 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-bold">
                      <span className="hidden sm:inline">Sunrise Taquitos </span>
                      {selected.name}
                    </p>
                    <a
                      href={mapsHref(selected.address)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-crimson underline-offset-4 hover:underline"
                    >
                      {copy.directions} <span aria-hidden>↗</span>
                      <span className="sr-only"> (se abre en otra pestaña)</span>
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="pointer-events-auto shrink-0 self-start whitespace-nowrap rounded-full bg-charcoal px-4 py-2.5 text-sm font-bold text-white shadow-xl shadow-charcoal/30 transition hover:bg-crimson"
                >
                  {copy.showAll}
                </button>
              </div>
            )}
          </div>
          <p className="mt-3 text-center text-sm text-charcoal/80 lg:hidden">{copy.touchHint}</p>
        </div>

        <ul aria-label={copy.eyebrow} className="flex flex-col gap-5 lg:col-start-1">
          {locations.map((location, index) => {
            const isSelected = location.id === selectedId;
            const { cover } = branchPhotos(location.id);
            return (
              <li key={location.id} className={motion.rise} style={order(index + 2)}>
                <article
                  id={location.id}
                  aria-labelledby={`${location.id}-title`}
                  onPointerEnter={() => setHoveredId(location.id)}
                  onPointerLeave={() => setHoveredId(null)}
                  className={`${homeStyles.zoomOnHover} scroll-mt-32 overflow-hidden rounded-[1.75rem] bg-white shadow-[0_1.5rem_3rem_-1.5rem] shadow-charcoal/40 ring-2 transition duration-500 ${
                    isSelected ? "ring-crimson" : "ring-charcoal/10 hover:ring-crimson/40"
                  }`}
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      fill
                      sizes="(min-width: 1024px) 28rem, 100vw"
                      quality={90}
                      className={`${homeStyles.zoom} object-cover`}
                    />
                    <div aria-hidden className="absolute inset-0 bg-linear-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
                    <OpenStatus hours={location.hours} className="absolute left-4 top-4" />
                    <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3 text-white">
                      <h3 id={`${location.id}-title`} className="text-3xl font-bold leading-none sm:text-4xl">
                        <span className="sr-only">Sunrise Taquitos </span>
                        {location.name}
                      </h3>
                      <span aria-hidden className="text-sm font-bold tracking-[0.2em] text-white/80">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </div>

                  <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
                    <div className="flex flex-col gap-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-charcoal/80">{copy.addressLabel}</p>
                        <p className="mt-1 font-medium leading-snug">
                          <AddressLink location={location} />
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-charcoal/80">{copy.phoneLabel}</p>
                        <p className="mt-1 text-xl font-bold">
                          <PhoneLink location={location} />
                        </p>
                      </div>
                    </div>
                    <div className="border-t border-charcoal/10 pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-charcoal/80">{copy.hoursLabel}</p>
                      <HoursList hours={location.hours} className="mt-2 text-sm" />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 border-t border-charcoal/10 p-4 sm:px-5">
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => selectFromCard(isSelected ? null : location.id)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition ${
                        isSelected
                          ? "bg-crimson text-white shadow-lg shadow-crimson/30"
                          : "bg-crimson/[0.08] text-crimson hover:bg-crimson hover:text-white"
                      }`}
                    >
                      <Image src={copy.pinIcon} alt="" className={`h-auto w-4 transition ${isSelected ? "brightness-0 invert" : ""}`} />
                      {copy.showOnMap}
                    </button>
                    <a
                      href={mapsHref(location.address)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-charcoal/15 px-4 py-2 text-sm font-bold transition hover:border-crimson hover:text-crimson"
                    >
                      {copy.directions} <span aria-hidden>↗</span>
                      <span className="sr-only"> a {location.name} (se abre en otra pestaña)</span>
                    </a>
                    <a
                      href={telHref(location.phone)}
                      className="inline-flex items-center rounded-full border-2 border-charcoal/15 px-4 py-2 text-sm font-bold transition hover:border-crimson hover:text-crimson"
                    >
                      {copy.call}
                      <span className="sr-only"> a {location.name}</span>
                    </a>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
