import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import fraseGoodTaquitos from "@brand/frases/frase-good-taquitos-good-days-blanco.svg";
import fraseHomeMade from "@brand/frases/frase-home-made-good-food-blanco.svg";
import iconoSombrero from "@brand/iconos/icono-sombrero.svg";
import iconoSol from "@brand/iconos/icono-sol.svg";
import iconoTaza from "@brand/iconos/icono-taza.svg";
import logoTagline from "@brand/logos/svg/logo-tagline-blanco.svg";
import texturaCrimson from "@brand/texturas/textura-crimson.svg";
import type { RestaurantProfile } from "@/core/domain/restaurant/restaurant";
import { getLocale } from "@/presentation/i18n/locale";
import { localizeHref } from "@/presentation/i18n/href";
import { BackToTop } from "@/presentation/components/back-to-top";
import motion from "@/presentation/components/motion/motion.module.css";
import { siteContent } from "@/presentation/components/site-content";
import { localizeLinks } from "@/presentation/components/site-links";
import { TodoNote } from "@/presentation/components/todo-note";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

/** Enlace con flecha que aparece y subrayado que se dibuja al pasar el cursor. */
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 py-1 text-lg text-white/90 transition-colors hover:text-white">
      <span
        aria-hidden
        className="w-0 overflow-hidden text-aqua transition-[width] duration-300 group-hover:w-4 group-focus-visible:w-4"
      >
        →
      </span>
      <span className="bg-linear-to-r from-white to-white bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_2px]">
        {children}
      </span>
    </Link>
  );
}

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.25em]">
      <span aria-hidden className="h-0.5 w-6 rounded-full bg-aqua" />
      {children}
    </h2>
  );
}

export async function SiteFooter({ profile }: { profile: RestaurantProfile }) {
  const locale = await getLocale();
  const { footer, menuLink, exploreLinks, serviceLinks } = siteContent[locale];
  const { address, phone, hours } = profile.contact;
  const visit = [
    { label: footer.address, value: address, todo: "dirección del cliente", icon: iconoSombrero },
    { label: footer.hours, value: hours, todo: "horario del cliente", icon: iconoSol },
    { label: footer.phone, value: phone, todo: "teléfono del cliente", icon: iconoTaza },
  ];

  return (
    <footer className="relative isolate overflow-hidden bg-crimson text-white">
      <Image src={texturaCrimson} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-60" />

      {/* Invitación: lettering de la marca + accesos rápidos. */}
      <div className="border-b border-white/20">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-14 text-center md:flex-row md:justify-between md:text-left">
          <div className={`${motion.stagger} flex flex-col items-center gap-5 md:flex-row md:gap-8`} style={order(0)}>
            <Image src={fraseHomeMade} alt={footer.homeMadeAlt} className="h-auto w-36 sm:w-40" />
            <p className="max-w-sm text-balance text-2xl font-medium leading-snug sm:text-3xl">{footer.invite}</p>
          </div>
          <div className={`${motion.stagger} flex flex-wrap justify-center gap-3`} style={order(1)}>
            <Link
              href={localizeHref(locale, menuLink.href)}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-lg font-bold text-crimson shadow-lg shadow-charcoal/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-white"
            >
              {menuLink.label}
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href={localizeHref(locale, "/contact#form")}
              className="inline-flex items-center rounded-full border-2 border-white/70 px-7 py-3.5 text-lg font-bold transition hover:bg-white/10 focus-visible:outline-white"
            >
              {footer.writeUs}
            </Link>
          </div>
        </div>
      </div>

      {/* Columnas */}
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.8fr_1.25fr] lg:gap-10">
        <div className={`${motion.stagger} flex flex-col items-start gap-5 sm:col-span-2 lg:col-span-1`} style={order(0)}>
          {/* w-36 = 144 px: por encima del mínimo de 75.6 px del logo. */}
          <Image src={logoTagline} alt={footer.logoAlt(profile.name)} className="h-auto w-36" />
          <p className="max-w-xs text-lg leading-relaxed text-white/90">{footer.about(profile.foundedYear)}</p>
          <p className="text-sm">
            <TodoNote>enlaces a redes sociales</TodoNote>
          </p>
        </div>

        <nav aria-label={footer.nav} className={motion.stagger} style={order(1)}>
          <ColumnTitle>{footer.explore}</ColumnTitle>
          <ul className="grid gap-1">
            {localizeLinks(locale, exploreLinks).map(({ href, label }) => (
              <li key={href}>
                <FooterLink href={href}>{label}</FooterLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={motion.stagger} style={order(2)}>
          <ColumnTitle>{footer.services}</ColumnTitle>
          <ul className="grid gap-1">
            {localizeLinks(locale, serviceLinks).map(({ href, label }) => (
              <li key={label}>
                <FooterLink href={href}>{label}</FooterLink>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${motion.stagger} sm:col-span-2 lg:col-span-1`} style={order(3)}>
          <ColumnTitle>{footer.visitUs}</ColumnTitle>
          <dl className="grid gap-4">
            {visit.map(({ label, value, todo, icon }) => (
              <div key={label} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white shadow-md shadow-charcoal/20">
                  <Image src={icon} alt="" className="h-auto w-6" />
                </span>
                <div className="min-w-0">
                  <dt className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">{label}</dt>
                  <dd className="mt-0.5 text-lg leading-snug">{value ?? <TodoNote>{todo}</TodoNote>}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Firma: el lettering de la marca, grande, como cierre del sitio. */}
      <div aria-hidden className="mx-auto max-w-6xl px-4">
        <div className="border-t border-white/20 pt-10">
          <Image src={fraseGoodTaquitos} alt="" className={`${motion.stamp} mx-auto h-auto w-full max-w-md`} />
        </div>
      </div>

      {/* Barra final */}
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-8 text-sm text-white/85 sm:flex-row sm:justify-between">
        <p className="text-center sm:text-left">{footer.copyright(profile.name, profile.foundedYear)}</p>
        <BackToTop locale={locale} />
      </div>
    </footer>
  );
}
