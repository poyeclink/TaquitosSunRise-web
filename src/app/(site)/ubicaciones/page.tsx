import type { Metadata } from "next";
import { getRestaurantProfile } from "@/di/container";
import { LocationsClosing } from "@/presentation/components/locations/locations-closing";
import { LocationsFinder } from "@/presentation/components/locations/locations-finder";
import { LocationsGallery } from "@/presentation/components/locations/locations-gallery";
import { LocationsHero } from "@/presentation/components/locations/locations-hero";
import { ReadProgress } from "@/presentation/components/motion/read-progress";

export const metadata: Metadata = {
  title: "Ubicaciones",
  description:
    "Sucursales de Sunrise Taquitos en Spring y Copperfield (Houston, TX): mapa, dirección, teléfono y horario de cada una.",
};

export default async function LocationsPage() {
  const profile = await getRestaurantProfile.execute();

  return (
    <>
      <ReadProgress />
      <LocationsHero locations={profile.locations} />
      <LocationsFinder locations={profile.locations} />
      <LocationsGallery locations={profile.locations} />
      <LocationsClosing />
    </>
  );
}
