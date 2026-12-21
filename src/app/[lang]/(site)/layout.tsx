import { getRestaurantProfile } from "@/di/container";
import { homeContent } from "@/presentation/components/home/home-content";
import { JsonLd } from "@/presentation/components/json-ld";
import { SiteFooter } from "@/presentation/components/site-footer";
import { SiteHeader } from "@/presentation/components/site-header";
import { getLocale } from "@/presentation/i18n/locale";
import { restaurantGraph } from "@/presentation/seo/structured-data";

/** Layout del sitio público. El panel de administración tendrá su propio grupo, p. ej. `(admin)`. */
export default async function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  const profile = await getRestaurantProfile.execute(locale);

  return (
    <>
      <SiteHeader
        // Solo las sucursales con teléfono: las que aún no lo tienen no aparecen en "Llámanos".
        phones={profile.locations.flatMap(({ name, phone }) => (phone ? [{ name, phone }] : []))}
        socials={profile.socials}
        email={profile.email}
        locale={locale}
      />
      <main className="flex-1">{children}</main>
      <SiteFooter profile={profile} />
      {/* La marca y sus sucursales (dirección, teléfono, horario) para Google y asistentes de IA. */}
      <JsonLd data={restaurantGraph(profile, locale, homeContent[locale].homeUi.metaDescription)} />
    </>
  );
}
