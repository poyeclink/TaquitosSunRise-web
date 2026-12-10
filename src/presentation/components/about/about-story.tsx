import Image from "next/image";
import { aboutContent, type StoryChapter } from "@/presentation/components/about/about-content";
import homeStyles from "@/presentation/components/home/home.module.css";
import motion from "@/presentation/components/motion/motion.module.css";
import { RevealText } from "@/presentation/components/motion/reveal-text";
import { getLocale } from "@/presentation/i18n/locale";

/** Cabecera de cada capítulo: pretítulo, título y texto con una medida cómoda de lectura (~65ch). */
function ChapterText({ chapter, id, centered = false }: { chapter: StoryChapter; id: string; centered?: boolean }) {
  return (
    <div className={`flex flex-col gap-4 ${centered ? "items-center text-center" : "items-start"}`}>
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-crimson">{chapter.eyebrow}</p>
      <h3 id={id} className="text-balance text-3xl font-bold sm:text-4xl lg:text-5xl">
        {chapter.title}
      </h3>
      <span aria-hidden className="h-1 w-12 rounded-full bg-aqua" />
      <p className="max-w-[65ch] text-lg leading-relaxed sm:text-xl sm:leading-relaxed">{chapter.text}</p>
    </div>
  );
}

/**
 * La historia de la familia en cinco capítulos. Los que tienen foto la alternan a izquierda y
 * derecha (apilada arriba en móvil); los demás van en una columna angosta con la caja roja,
 * para que el ritmo alterne entre imagen y texto. Cierra con la frase de la caja roja.
 */
export async function AboutStory() {
  const { story } = aboutContent[await getLocale()];
  let photoCount = 0;

  return (
    <section id="story" aria-labelledby="story-title" className="bg-white px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto mb-14 max-w-3xl text-center sm:mb-20">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-crimson">{story.eyebrow}</p>
          <h2 id="story-title" className="text-balance text-4xl sm:text-5xl lg:text-6xl">
            <RevealText text={story.title} />
          </h2>
        </header>

        <ol className="grid gap-16 sm:gap-28">
          {story.chapters.map((chapter, index) => {
            const id = `story-chapter-${index + 1}`;
            const { photo } = chapter;

            if (!photo) {
              return (
                <li key={id} className={`${homeStyles.reveal} mx-auto flex max-w-2xl flex-col items-center gap-6`}>
                  <span
                    className={`${motion.stamp} grid size-16 place-items-center rounded-full bg-crimson/[0.08] sm:size-20`}
                  >
                    <Image src={story.crateIcon} alt="" className="h-auto w-9 sm:w-11" />
                  </span>
                  <ChapterText chapter={chapter} id={id} centered />
                </li>
              );
            }

            // La foto va a la derecha cada dos capítulos con foto (1.º izquierda, 2.º derecha…).
            const photoOnRight = photoCount++ % 2 === 1;
            return (
              <li
                key={id}
                className={`${homeStyles.reveal} grid items-center gap-8 md:grid-cols-2 md:gap-14 lg:gap-20`}
              >
                <div
                  className={`${homeStyles.zoomOnHover} relative mx-auto aspect-square w-full max-w-md overflow-hidden sm:aspect-[4/5] rounded-[2rem] bg-charcoal shadow-[0_2rem_4rem_-2rem] shadow-charcoal/50 ${
                    photoOnRight ? "md:order-2" : ""
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1152px) 28rem, (min-width: 768px) 45vw, 90vw"
                    quality={90}
                    className={`${homeStyles.zoom} object-cover`}
                  />
                </div>
                <ChapterText chapter={chapter} id={id} />
              </li>
            );
          })}
        </ol>

        {/* La caja roja como corazón de Sunrise: blanco sobre crimson (contraste AA). */}
        <div
          className={`${motion.grow} relative mt-20 overflow-hidden rounded-[2rem] bg-crimson px-6 py-14 text-center text-white shadow-[0_2rem_5rem_-2.5rem] shadow-crimson/60 sm:mt-28 sm:rounded-[2.5rem] sm:px-16 sm:py-20`}
        >
          <span
            aria-hidden
            className="mx-auto mb-6 grid size-16 place-items-center rounded-full bg-white sm:size-20"
          >
            <Image src={story.crateIcon} alt="" className="h-auto w-9 sm:w-11" />
          </span>
          <blockquote className="mx-auto max-w-3xl">
            <p className="text-pretty text-2xl font-medium leading-snug sm:text-4xl sm:leading-snug">
              {story.statement}
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
