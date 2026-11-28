import { getRestaurantProfile } from "@/di/container";
import { ClosingCta } from "@/presentation/components/home/closing-cta";
import { DayRitual } from "@/presentation/components/home/day-ritual";
import { Film } from "@/presentation/components/home/film";
import { Hero } from "@/presentation/components/home/hero";
import { PersonalityMarquee } from "@/presentation/components/home/personality-marquee";
import { Pillars } from "@/presentation/components/home/pillars";
import { Principles } from "@/presentation/components/home/principles";
import { ScrollSequence } from "@/presentation/components/home/scroll-sequence";
import { Story } from "@/presentation/components/home/story";
import { SmoothScroll } from "@/presentation/components/motion/smooth-scroll";

export default async function HomePage() {
  const profile = await getRestaurantProfile.execute();

  return (
    <>
      <SmoothScroll />
      <Hero />
      <PersonalityMarquee />
      <ScrollSequence />
      <DayRitual />
      <Pillars names={profile.pillars} />
      <Story mission={profile.mission} vision={profile.vision} />
      <Film />
      <Principles />
      <ClosingCta />
    </>
  );
}
