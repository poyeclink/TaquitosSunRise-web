import type { Metadata } from "next";
import { getRestaurantProfile } from "@/di/container";
import { aboutContent } from "@/presentation/components/about/about-content";
import { AboutClosing } from "@/presentation/components/about/about-closing";
import { AboutCommunity } from "@/presentation/components/about/about-community";
import { AboutFacts } from "@/presentation/components/about/about-facts";
import { AboutHero } from "@/presentation/components/about/about-hero";
import { AboutPurpose } from "@/presentation/components/about/about-purpose";
import { AboutStory } from "@/presentation/components/about/about-story";
import { KitchenGallery } from "@/presentation/components/about/kitchen-gallery";
import { ReadProgress } from "@/presentation/components/motion/read-progress";
import { ScrollBand } from "@/presentation/components/about/scroll-band";
import { SmoothScroll } from "@/presentation/components/motion/smooth-scroll";
import { pageMetadata } from "@/presentation/i18n/metadata";
import { getLocale } from "@/presentation/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata(locale, "/about", aboutContent[locale].aboutMeta);
}

export default async function AboutPage() {
  const locale = await getLocale();
  const profile = await getRestaurantProfile.execute(locale);

  return (
    <>
      <SmoothScroll />
      <ReadProgress />
      <AboutHero />
      <AboutFacts foundedYear={profile.foundedYear} pillars={profile.pillars} />
      <AboutStory />
      <AboutPurpose mission={profile.mission} vision={profile.vision} />
      <ScrollBand pillars={profile.pillars} />
      <KitchenGallery locale={locale} />
      <AboutCommunity />
      <AboutClosing locations={profile.locations} />
    </>
  );
}
