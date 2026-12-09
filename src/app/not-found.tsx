import type { Metadata } from "next";
import { getRestaurantProfile } from "@/di/container";
import { NotFoundView } from "@/presentation/components/not-found/not-found-view";
import { SiteFooter } from "@/presentation/components/site-footer";
import { SiteHeader } from "@/presentation/components/site-header";

export const metadata: Metadata = {
  title: "Página no encontrada",
  description: "Esta página no existe o se mudó. Vuelve al inicio, mira el menú o escríbenos.",
};

/**
 * 404 de todo el sitio (URLs sin ruta y `notFound()`). Vive fuera del grupo `(site)`,
 * así que monta su propio header y footer; Next.js agrega `noindex` por su cuenta.
 */
export default async function NotFound() {
  const profile = await getRestaurantProfile.execute();

  return (
    <>
      <SiteHeader phones={profile.locations.map(({ name, phone }) => ({ name, phone }))} />
      <main className="flex-1">
        <NotFoundView />
      </main>
      <SiteFooter profile={profile} />
    </>
  );
}
