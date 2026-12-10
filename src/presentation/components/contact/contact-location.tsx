import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import type { Location } from "@/core/domain/restaurant/location";
import { contactContent } from "@/presentation/components/contact/contact-content";
import { LocationSwitch } from "@/presentation/components/contact/location-switch";
import homeStyles from "@/presentation/components/home/home.module.css";
import motion from "@/presentation/components/motion/motion.module.css";
import { PointerField, Tilt } from "@/presentation/components/motion/pointer-fx";
import { RevealText } from "@/presentation/components/motion/reveal-text";
import { getLocale } from "@/presentation/i18n/locale";

/**
 * Ubicación: la vista aérea del local con una tarjeta flotante donde se elige la sucursal
 * (dirección, teléfono, horario y "Cómo llegar" de cada una).
 */
export async function ContactLocation({ locations }: { locations: readonly Location[] }) {
  const locale = await getLocale();
  const { location } = contactContent[locale];

  return (
    <section aria-labelledby="ubicacion-title" className="bg-white px-4 pb-20 sm:pb-28">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex flex-col gap-3 sm:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-crimson">{location.eyebrow}</p>
            <h2 id="ubicacion-title" className="text-4xl sm:text-5xl lg:text-6xl">
              <RevealText text={location.title} />
            </h2>
          </div>
        </header>

        <PointerField className="relative">
          <div className={`${motion.grow} relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-charcoal sm:aspect-[16/9] sm:rounded-[2.5rem]`}>
            {/* La foto se aleja con el scroll y se desplaza un poco hacia el cursor. */}
            <div aria-hidden className={`${motion.zoomOut} absolute inset-0`}>
              <div className={`${homeStyles.parallax} absolute -inset-[4%]`} style={{ "--depth": -14 } as CSSProperties}>
              <Image
                src={location.photo.src}
                alt={location.photo.alt}
                fill
                sizes="(min-width: 1152px) 72rem, 100vw"
                quality={90}
                className="object-cover"
              />
              </div>
            </div>
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-charcoal/70 via-transparent to-transparent" />

            {/*
             * Pin que señala el local: la punta queda justo arriba del letrero (sin taparlo) y se
             * mueve con la foto.
             */}
            <span
              className={`${homeStyles.parallax} absolute left-[49%] top-[30%] z-10`}
            style={{ "--depth": -14 } as CSSProperties}
          >
            <span className="flex -translate-x-1/2 -translate-y-full flex-col items-center">
              {/* Decorativo: con varias sucursales, "Cómo llegar" vive en la tarjeta de cada una. */}
              <span
                aria-hidden
                className={`${motion.float} flex items-center gap-2 rounded-full bg-white py-2 pl-2 pr-4 text-sm font-bold text-crimson shadow-xl shadow-charcoal/40 sm:text-base`}
              >
                <PinLabel pin={location.pin} icon={location.pinIcon} />
              </span>
              <span aria-hidden className="h-6 w-0.5 bg-white shadow sm:h-8" />
              <span aria-hidden className="relative grid size-4 place-items-center">
                <span className={`${homeStyles.ping} -inset-2 border-white`} />
                <span className="size-4 rounded-full bg-crimson ring-4 ring-white shadow-lg" />
              </span>
            </span>
          </span>
          </div>

          {/* Tarjeta: sobre la foto desde `xl` (antes no cabe a lo alto); debajo en pantallas menores. */}
          <div className={`${motion.stagger} relative z-10 -mt-16 mx-4 sm:mx-8 sm:max-w-md xl:absolute xl:bottom-8 xl:left-8 xl:mx-0 xl:mt-0 xl:w-[24rem]`}>
          <Tilt max={4} className="flex flex-col gap-5 rounded-[1.75rem] bg-white p-5 shadow-[0_2rem_4rem_-1.5rem] shadow-charcoal/50 ring-1 ring-charcoal/5 sm:p-8">
            <div className="flex items-center gap-4">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl">
                <Image src={location.facade.src} alt={location.facade.alt} fill sizes="4rem" className="object-cover" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">Sunrise Taquitos</p>
                <h3 className="mt-1 text-2xl font-bold">{location.cardTitle}</h3>
              </div>
            </div>
            <LocationSwitch locations={locations} locale={locale} />
          </Tilt>
          </div>
        </PointerField>
      </div>
    </section>
  );
}

/** Contenido de la etiqueta del pin: ícono de la marca + "Aquí estamos". */
function PinLabel({ pin, icon }: { pin: string; icon: StaticImageData }) {
  return (
    <>
      <span className="grid size-7 place-items-center rounded-full bg-crimson/[0.08]">
        <Image src={icon} alt="" className="h-auto w-5" />
      </span>
      {pin}
    </>
  );
}
