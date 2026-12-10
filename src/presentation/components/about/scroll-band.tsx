import Image, { type StaticImageData } from "next/image";
import { aboutContent } from "@/presentation/components/about/about-content";
import styles from "@/presentation/components/about/about.module.css";
import { getLocale } from "@/presentation/i18n/locale";

/** Repite la fila para que nunca se vea el final mientras se desplaza. */
const REPEAT = 3;

function Row({ words, className, icon }: { words: readonly string[]; className: string; icon: StaticImageData }) {
  return (
    <div className={`${styles.bandRow} ${className}`}>
      {Array.from({ length: REPEAT }, () => words)
        .flat()
        .map((word, index) => (
          <span key={index} className="flex items-center gap-[clamp(1.5rem,4vw,3.5rem)]">
            {word}
            <Image src={icon} alt="" className="h-auto w-[0.6em]" />
          </span>
        ))}
    </div>
  );
}

/** Cinta decorativa: dos filas gigantes que viajan en sentidos opuestos con el scroll. */
export async function ScrollBand({ pillars }: { pillars: readonly string[] }) {
  const { band } = aboutContent[await getLocale()];

  return (
    <section aria-hidden className="overflow-hidden bg-white py-14 sm:py-20">
      <Row words={pillars} icon={band.icon} className={`${styles.bandLeft} text-crimson`} />
      <Row words={band.second} icon={band.icon} className={`${styles.bandRight} ${styles.outline} mt-2`} />
    </section>
  );
}
