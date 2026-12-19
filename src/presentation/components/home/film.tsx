import Image from "next/image";
import { FilmCarousel } from "@/presentation/components/home/film-carousel";
import { homeContent } from "@/presentation/components/home/home-content";
import styles from "@/presentation/components/home/home.module.css";
import { getLocale } from "@/presentation/i18n/locale";

/** Video de la marca (con fotos en carrusel) dentro de un marco crimson, con el sol como sello. */
export async function Film() {
  const { film } = homeContent[await getLocale()];

  return (
    <section aria-labelledby="film-title" className="bg-white px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-crimson">{film.eyebrow}</p>
        <h2 id="film-title" className="text-balance text-4xl sm:text-5xl lg:text-6xl">
          {film.title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg sm:text-xl">{film.text}</p>

        <div className={`${styles.reveal} relative mt-12 sm:mt-16`}>
          {/* Marco: borde crimson, aro blanco y sombra con el tono de la marca. */}
          <div className="relative rounded-[1.75rem] bg-crimson p-2 shadow-[0_2rem_4rem_-2rem] shadow-crimson/50 ring-8 ring-white sm:rounded-[2.5rem] sm:p-3.5">
            <FilmCarousel video={{ src: film.src, label: film.label }} photos={film.photos} labels={film.carousel} />
          </div>
          <span
            aria-hidden
            className="absolute -left-3 -top-5 grid size-14 place-items-center rounded-full bg-white shadow-lg shadow-charcoal/20 ring-1 ring-charcoal/10 sm:-left-6 sm:-top-7 sm:size-20"
          >
            <Image src={film.badge} alt="" className="h-auto w-8 sm:w-12" />
          </span>
          <Image
            src={film.lettering.src}
            alt={film.lettering.alt}
            className="absolute -bottom-8 right-2 h-auto w-40 rotate-3 sm:-bottom-10 sm:right-8 sm:w-60"
          />
        </div>
        <div aria-hidden className="h-8 sm:h-10" />
      </div>
    </section>
  );
}
