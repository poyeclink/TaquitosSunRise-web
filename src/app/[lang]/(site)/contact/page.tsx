import type { Metadata } from "next";
import { getRestaurantProfile } from "@/di/container";
import { CateringBand } from "@/presentation/components/contact/catering-band";
import { contactContent } from "@/presentation/components/contact/contact-content";
import { ContactHero } from "@/presentation/components/contact/contact-hero";
import { ContactLocation } from "@/presentation/components/contact/contact-location";
import { ContactSection } from "@/presentation/components/contact/contact-section";
import { ReadProgress } from "@/presentation/components/motion/read-progress";
import { SmoothScroll } from "@/presentation/components/motion/smooth-scroll";
import { pageMetadata } from "@/presentation/i18n/metadata";
import { getLocale } from "@/presentation/i18n/locale";
import { submitContact } from "./actions";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata(locale, "/contact", contactContent[locale].contactMeta);
}

export default async function ContactPage() {
  const locale = await getLocale();
  const profile = await getRestaurantProfile.execute(locale);

  return (
    <>
      <SmoothScroll />
      <ReadProgress />
      <ContactHero locations={profile.locations} />
      <ContactSection action={submitContact} locations={profile.locations} socials={profile.socials} email={profile.email} />
      <CateringBand locale={locale} />
      <ContactLocation locations={profile.locations} />
    </>
  );
}
