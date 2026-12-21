import Image from "next/image";
import type { Location } from "@/core/domain/restaurant/location";
import type { SocialLink } from "@/core/domain/restaurant/restaurant";
import { ContactForm, type ContactFormAction } from "@/presentation/components/contact/contact-form";
import { contactContent } from "@/presentation/components/contact/contact-content";
import { LocationsDirectory } from "@/presentation/components/locations/location-info";
import homeStyles from "@/presentation/components/home/home.module.css";
import motion from "@/presentation/components/motion/motion.module.css";
import { RevealText } from "@/presentation/components/motion/reveal-text";
import { EmailLink, SocialLinks } from "@/presentation/components/social-links";
import { getLocale } from "@/presentation/i18n/locale";

/** Formulario y, al lado, una tarjeta fija con los datos para visitarnos. */
export async function ContactSection({
  action,
  locations,
  socials,
  email,
}: {
  action: ContactFormAction;
  locations: readonly Location[];
  socials: readonly SocialLink[];
  email: string;
}) {
  const locale = await getLocale();
  const { formCopy, visitCard, contactUi } = contactContent[locale];

  return (
    <section id="form" aria-labelledby="form-title" className="bg-white px-4 pb-20 pt-16 sm:pb-28 sm:pt-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
        <div className={`${motion.grow} rounded-[2rem] bg-white p-6 shadow-[0_2rem_5rem_-2.5rem] shadow-charcoal/40 ring-1 ring-charcoal/10 sm:rounded-[2.5rem] sm:p-10 lg:p-12`}>
          <header className="mb-8 sm:mb-10">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-crimson">{formCopy.eyebrow}</p>
            <h2 id="form-title" className="text-balance text-4xl sm:text-5xl">
              <RevealText text={formCopy.title} />
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed">{formCopy.lead}</p>
          </header>
          <ContactForm action={action} locale={locale} />
        </div>

        {/* Tarjeta para visitarnos: fija mientras se llena el formulario, solo si cabe completa en pantalla. */}
        <aside
          aria-label={contactUi.visitUs}
          className="lg:self-start lg:[@media(min-height:68rem)]:sticky lg:[@media(min-height:68rem)]:top-28"
        >
          <div className={`${motion.stagger} overflow-hidden rounded-[2rem] bg-charcoal text-white shadow-[0_2rem_4rem_-2rem] shadow-charcoal/60 sm:rounded-[2.5rem]`}>
            <div className={`${homeStyles.zoomOnHover} relative aspect-[16/10] overflow-hidden`}>
              <div aria-hidden className={`${motion.drift} absolute inset-x-0 -inset-y-[10%]`}>
                <Image
                  src={visitCard.photo.src}
                  alt={visitCard.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 26rem, 100vw"
                  quality={90}
                  className={`${homeStyles.zoom} object-cover`}
                />
              </div>
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-charcoal to-transparent to-60%" />
              <p className="absolute bottom-4 left-6 text-3xl font-bold">{visitCard.title}</p>
            </div>

            <div className="grid gap-4 p-6 sm:p-8">
              <LocationsDirectory locations={locations} locale={locale} compact />
              <div className="border-t border-white/15 pt-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">{contactUi.social}</p>
                <SocialLinks socials={socials} locale={locale} className="mt-3" />
                <EmailLink email={email} locale={locale} className="mt-2" />
              </div>
            </div>

            <div className="flex justify-center bg-white px-6 py-5">
              <Image src={visitCard.lettering.src} alt={visitCard.lettering.alt} className={`${motion.stamp} h-auto w-44`} />
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
