import type { Metadata } from "next";
import { getRestaurantProfile } from "@/di/container";
import { ClosingCta } from "@/presentation/components/home/closing-cta";
import { DayRitual } from "@/presentation/components/home/day-ritual";
import { Film } from "@/presentation/components/home/film";
import { Hero } from "@/presentation/components/home/hero";
import { homeContent } from "@/presentation/components/home/home-content";
import { PersonalityMarquee } from "@/presentation/components/home/personality-marquee";
import { Pillars } from "@/presentation/components/home/pillars";
import { Principles } from "@/presentation/components/home/principles";
import { ScrollSequence } from "@/presentation/components/home/scroll-sequence";
import { Story } from "@/presentation/components/home/story";
import { SmoothScroll } from "@/presentation/components/motion/smooth-scroll";
import { pageMetadata } from "@/presentation/i18n/metadata";
import { getLocale } from "@/presentation/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { metaTitle, metaDescription } = homeContent[locale].homeUi;
  return pageMetadata(locale, "/", { title: { absolute: metaTitle }, description: metaDescription });
}

export default async function HomePage() {
  const locale = await getLocale();
  const profile = await getRestaurantProfile.execute(locale);

  return (
    <>
      <SmoothScroll />
      <Hero />
      <PersonalityMarquee />
      <ScrollSequence locale={locale} />
      <DayRitual locale={locale} />
      <Pillars names={profile.pillars} locale={locale} />
      <Story mission={profile.mission} vision={profile.vision} />
      <Film />
      <Principles locale={locale} />
      <ClosingCta />
    </>
  );
}
