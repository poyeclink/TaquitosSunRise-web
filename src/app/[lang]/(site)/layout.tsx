import { getRestaurantProfile } from "@/di/container";
import { SiteFooter } from "@/presentation/components/site-footer";
import { SiteHeader } from "@/presentation/components/site-header";
import { getLocale } from "@/presentation/i18n/locale";

/** Layout del sitio público. El panel de administración tendrá su propio grupo, p. ej. `(admin)`. */
export default async function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  const profile = await getRestaurantProfile.execute(locale);

  return (
    <>
      <SiteHeader phone={profile.contact.phone} locale={locale} />
      <main className="flex-1">{children}</main>
      <SiteFooter profile={profile} />
    </>
  );
}
