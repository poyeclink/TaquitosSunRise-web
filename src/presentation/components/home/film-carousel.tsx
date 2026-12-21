"use client";

import Image from "next/image";
import { useState } from "react";
import { FilmVideo } from "@/presentation/components/home/film-video";
import type { Photo } from "@/presentation/media/photos";

export interface FilmCarouselLabels {
  readonly carousel: string;
  readonly previous: string;
  readonly next: string;
  /** Plantilla con `{position}` y `{total}`: una función no puede pasar de servidor a cliente. */
  readonly goTo: string;
}

const arrow =
  "absolute top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl font-bold text-crimson shadow-lg shadow-charcoal/30 transition hover:bg-white focus-visible:outline-white sm:size-12";

/**
 * Carrusel del marco del film: la primera diapositiva es el video (la de siempre) y el resto,
 * fotos. Solo se monta la diapositiva activa, así el video se detiene al cambiar de foto.
 */
export function FilmCarousel({
  video,
  photos,
  labels,
}: {
  video: { src: string; label: string };
  photos: readonly Photo[];
  labels: FilmCarouselLabels;
}) {
  const total = photos.length + 1;
  const [active, setActive] = useState(0);
  const go = (index: number) => setActive((index + total) % total);
  const photo = active > 0 ? photos[active - 1] : null;

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={labels.carousel}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(active + 1);
        if (event.key === "ArrowLeft") go(active - 1);
      }}
      className="relative"
    >
      <div aria-live="polite" className="relative aspect-video w-full overflow-hidden rounded-[1.1rem] bg-charcoal sm:rounded-[1.9rem]">
        {photo ? (
          <>
            {/* Fondo: la misma foto desenfocada rellena los lados; la foto entera va encima, sin recortar. */}
            <Image
              key={`bg-${active}`}
              src={photo.src}
              alt=""
              aria-hidden
              fill
              sizes="20vw"
              quality={30}
              className="scale-125 object-cover opacity-70 blur-2xl"
            />
            <Image
              key={active}
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 62rem, 100vw"
              quality={85}
              className="object-contain"
            />
          </>
        ) : (
          <FilmVideo src={video.src} label={video.label} />
        )}
      </div>

      <button type="button" onClick={() => go(active - 1)} aria-label={labels.previous} className={`${arrow} left-3 sm:left-5`}>
        <span aria-hidden>‹</span>
      </button>
      <button type="button" onClick={() => go(active + 1)} aria-label={labels.next} className={`${arrow} right-3 sm:right-5`}>
        <span aria-hidden>›</span>
      </button>

      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2 sm:bottom-5">
        {Array.from({ length: total }, (_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => go(index)}
            aria-label={labels.goTo.replace("{position}", String(index + 1)).replace("{total}", String(total))}
            aria-current={index === active}
            className={`h-2.5 rounded-full shadow shadow-charcoal/40 transition-all ${
              index === active ? "w-7 bg-white" : "w-2.5 bg-white/60 hover:bg-white/90"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
