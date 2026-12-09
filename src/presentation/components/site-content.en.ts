/**
 * Shared site text (header, mobile menu, footer, "back to top").
 * Links have no language prefix: components pass them through `localizeHref`.
 * Same keys in both `site-content.en.ts` and `site-content.es.ts`.
 */
import type { Locale } from "@/core/domain/shared/locale";

export interface SiteLink {
  readonly href: string;
  readonly label: string;
}

/** Header and mobile menu links. Menu is separate as main CTA. */
export const navLinks: readonly SiteLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact#catering", label: "Catering" },
  { href: "/contact", label: "Contact" },
];

export const menuLink: SiteLink = { href: "/menu", label: "See the menu" };

/** Site pages for footer. */
export const exploreLinks: readonly SiteLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/contact", label: "Contact" },
];

/** Documented brand services (docs/brand/01-concepto.md). */
export const serviceLinks: readonly SiteLink[] = [
  { href: "/menu", label: "Breakfast" },
  { href: "/menu", label: "Lunch" },
  { href: "/contact#catering", label: "Catering" },
];

/** Enlace al mismo contenido en el otro idioma: el nombre del idioma va en su propio idioma. */
export const languageSwitch: { readonly target: Locale; readonly label: string } = {
  target: "es",
  label: "Español",
};

export const header = {
  brand: "Est. 1988 · Family Tex-Mex",
  services: "Breakfast · Lunch · Catering",
  callUs: "Call us",
  writeUs: "Write us",
  home: "Sunrise Taquitos, home",
  mainNav: "Main",
};

export const mobileMenu = {
  open: "Open navigation",
  close: "Close navigation",
  nav: "Main (mobile)",
  callUs: "Call us",
  brand: "Est. 1988 · Family Tex-Mex",
  letteringAlt: "The homemade way",
};

export const footer = {
  homeMadeAlt: "Home made, good food",
  invite: "Craving good taquitos? We'll be waiting with the comal hot.",
  writeUs: "Write us",
  logoAlt: (name: string) => `${name}, the homemade way`,
  about: (year: number) => `Tex-Mex food made en familia, served with cariño, since ${year}.`,
  nav: "Footer",
  explore: "Explore",
  services: "Services",
  visitUs: "Visit us",
  address: "Address",
  hours: "Hours",
  phone: "Phone",
  copyright: (name: string, year: number) => `© ${name} · Est. ${year} · The homemade way.`,
};

export const backToTop = "Back to top";

/** "Coming Soon" landing page. */
export const comingSoon = {
  title: "Sunrise Taquitos · Coming soon",
  alt: "Sunrise Taquitos, coming soon. Good taquitos, good days. Est. 1988.",
};
