import type { Metadata } from "next";
import { getRestaurantProfile } from "@/di/container";
import { LocationsClosing } from "@/presentation/components/locations/locations-closing";
import { locationsContent } from "@/presentation/components/locations/locations-content";
import { LocationsFinder } from "@/presentation/components/locations/locations-finder";
import { LocationsGallery } from "@/presentation/components/locations/locations-gallery";
import { LocationsHero } from "@/presentation/components/locations/locations-hero";
import { ReadProgress } from "@/presentation/components/motion/read-progress";
import { pageMetadata } from "@/presentation/i18n/metadata";
import { getLocale } from "@/presentation/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata(locale, "/locations", locationsContent[locale].locationsMeta);
}

export default async function LocationsPage() {
  const locale = await getLocale();
  const profile = await getRestaurantProfile.execute(locale);

  return (
    <>
      <ReadProgress />
      <LocationsHero locations={profile.locations} locale={locale} />
      <LocationsFinder locations={profile.locations} locale={locale} />
      <LocationsGallery locations={profile.locations} locale={locale} />
      <LocationsClosing locale={locale} />
    </>
  );
}
