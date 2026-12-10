"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import type { Location } from "@/core/domain/restaurant/location";
import homeStyles from "@/presentation/components/home/home.module.css";
import { useTabs } from "@/presentation/components/home/use-tabs";
import type { Locale } from "@/core/domain/shared/locale";
import { branchPhotos, locationsContent } from "@/presentation/components/locations/locations-content";
import styles from "@/presentation/components/locations/locations.module.css";
import { TodoNote } from "@/presentation/components/todo-note";
import type { Photo } from "@/presentation/media/photos";

/** Mosaico de 6 fotos que llena la cuadrícula sin huecos, tanto a 2 como a 4 columnas. */
const TILE = ["col-span-2 row-span-2", "", "row-span-2", "", "col-span-2", "col-span-2"];

/**
 * Fotos por sucursal en pestañas, con un visor a pantalla completa (`<dialog>` nativo:
 * Esc cierra y el foco vuelve a la foto). Si aún no hay fotos del local, lo dice con un TODO.
 */
export function LocationsGallery({ locations, locale }: { locations: readonly Location[]; locale: Locale }) {
  const copy = locationsContent[locale].locationsGallery;
  // Abre en la primera sucursal que ya tiene fotos del local.
  const withPhotos = locations.findIndex(({ id }) => branchPhotos(id, locale).ofThisBranch);
  const { active, tabProps, panelProps } = useTabs(locations.length, Math.max(withPhotos, 0));
  const dialog = useRef<HTMLDialogElement>(null);
  const [viewer, setViewer] = useState<{ photos: readonly Photo[]; index: number } | null>(null);

  const open = (photos: readonly Photo[], index: number) => {
    setViewer({ photos, index });
    dialog.current?.showModal();
  };
  const step = (delta: number) =>
    setViewer((current) => current && { ...current, index: (current.index + delta + current.photos.length) % current.photos.length });
  const onViewerKey = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };
  const shown = viewer?.photos[viewer.index];

  return (
    <section aria-labelledby="galeria-title" className="bg-crimson/[0.04] px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-crimson">{copy.eyebrow}</p>
            <h2 id="galeria-title" className="text-4xl sm:text-5xl">
              {copy.title}
            </h2>
          </div>
          {locations.length > 1 && (
            <div role="tablist" aria-label={copy.tabsLabel} className="grid w-full auto-cols-fr grid-flow-col gap-1 rounded-full bg-white p-1 shadow-lg shadow-charcoal/10 ring-1 ring-charcoal/10 sm:w-auto">
              {locations.map((location, index) => (
                <button
                  key={location.id}
                  {...tabProps(index)}
                  className={`min-w-0 rounded-full px-1.5 py-2.5 text-[0.8125rem] font-bold transition max-[359px]:text-xs sm:px-5 sm:text-sm ${
                    index === active ? "bg-crimson text-white shadow-md shadow-crimson/30" : "text-charcoal hover:bg-crimson/[0.08]"
                  }`}
                >
                  {location.name}
                </button>
              ))}
            </div>
          )}
        </header>

        {locations.map((location, index) => {
          const { gallery, ofThisBranch } = branchPhotos(location.id, locale);
          return (
            <div key={location.id} {...panelProps(index)} className="outline-none">
              {!ofThisBranch && (
                <p className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-charcoal/85">
                  <span className="text-crimson">
                    <TodoNote>{copy.pendingPhotos(location.name)}</TodoNote>
                  </span>
                  {copy.kitchenNote}
                </p>
              )}
              <ul className="grid grid-flow-dense auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:gap-4 md:grid-cols-4 lg:auto-rows-[14rem]">
                {gallery.map((photo, photoIndex) => (
                  <li key={photo.alt} className={TILE[photoIndex % TILE.length]}>
                    <button
                      type="button"
                      onClick={() => open(gallery, photoIndex)}
                      aria-label={copy.open(photo.alt)}
                      className={`${homeStyles.zoomOnHover} group relative block size-full overflow-hidden rounded-[1.5rem] shadow-lg shadow-charcoal/15`}
                    >
                      <Image
                        src={photo.src}
                        alt=""
                        fill
                        sizes={photoIndex === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                        quality={90}
                        className={`${homeStyles.zoom} object-cover`}
                      />
                      <span
                        aria-hidden
                        className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-white text-lg font-bold text-crimson opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100"
                      >
                        +
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <dialog
        ref={dialog}
        aria-label={shown?.alt}
        onClose={() => setViewer(null)}
        onKeyDown={onViewerKey}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        className={styles.viewer}
      >
        {shown && viewer && (
          <div className="pointer-events-none flex size-full flex-col items-center justify-center gap-4 p-4 sm:p-10">
            <div className="relative h-[min(78svh,56rem)] w-full max-w-6xl">
              <Image src={shown.src} alt={shown.alt} fill sizes="100vw" quality={90} className="object-contain" />
            </div>
            <p className="max-w-3xl text-center text-white">{shown.alt}</p>
            <div className="pointer-events-auto flex items-center gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={copy.previous}
                className="grid size-12 place-items-center rounded-full bg-white/15 text-xl text-white transition hover:bg-white hover:text-crimson"
              >
                ←
              </button>
              <span className="min-w-14 text-center text-sm font-bold tabular-nums text-white/90">
                {viewer.index + 1} / {viewer.photos.length}
              </span>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={copy.next}
                className="grid size-12 place-items-center rounded-full bg-white/15 text-xl text-white transition hover:bg-white hover:text-crimson"
              >
                →
              </button>
            </div>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="pointer-events-auto absolute right-4 top-4 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-crimson shadow-lg transition hover:bg-crimson hover:text-white sm:right-8 sm:top-8"
            >
              {copy.close} ✕
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
