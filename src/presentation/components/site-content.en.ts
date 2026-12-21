/**
 * Shared site text (header, mobile menu, footer, "back to top").
 * Links have no language prefix: components pass them through `localizeHref`.
 * Same keys in both `site-content.en.ts` and `site-content.es.ts`.
 */

export interface SiteLink {
  readonly href: string;
  readonly label: string;
}

/** Header and mobile menu links. Menu is separate as main CTA. */
export const navLinks: readonly SiteLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/locations", label: "Locations" },
  { href: "/contact#catering", label: "Catering" },
  { href: "/contact", label: "Contact" },
];

export const menuLink: SiteLink = { href: "/menu", label: "See the menu" };

/** Site pages for footer. */
export const exploreLinks: readonly SiteLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/locations", label: "Locations" },
  { href: "/contact", label: "Contact" },
];

/** Documented brand services (docs/brand/01-concepto.md). */
export const serviceLinks: readonly SiteLink[] = [
  { href: "/menu", label: "Breakfast" },
  { href: "/menu", label: "Lunch" },
  { href: "/menu", label: "Dinner" },
  { href: "/contact#catering", label: "Catering" },
];

/** Selector de idioma (switch EN | ES). Los nombres de cada idioma van en su propio idioma, en el componente. */
export const languageSwitch = {
  label: "Language",
  /** Solo para lectores de pantalla: "Switch to English". */
  switchTo: "Switch to",
};

export const header = {
  brand: "Est. 1988 · Family Tex-Mex",
  services: "Breakfast · Lunch · Dinner · Catering",
  callUs: "Call us",
  callBranch: (name: string, phone: string) => `Call Sunrise Taquitos ${name}: ${phone}`,
  writeUs: "Write us",
  home: "Sunrise Taquitos, home",
  mainNav: "Main",
};

export const mobileMenu = {
  open: "Open navigation",
  close: "Close navigation",
  nav: "Main (mobile)",
  callUs: "Call us",
  callBranch: (name: string, phone: string) => `Call Sunrise Taquitos ${name}: ${phone}`,
  brand: "Est. 1988 · Family Tex-Mex",
  letteringAlt: "The homemade way",
};

export const footer = {
  homeMadeAlt: "Home made, good food",
  invite: "Have a question, an idea, or just want to say hola? We’d love to hear from you—our familia is always happy to chat.",
  writeUs: "Write us",
  logoAlt: (name: string) => `${name}, the homemade way`,
  about: (year: number) => `Tex-Mex food made en familia, served with cariño, since ${year}.`,
  nav: "Footer",
  explore: "Explore",
  services: "Services",
  visitUs: "Visit us",
  seeOnMap: "See on the map",
  copyright: (name: string, year: number) => `© ${name} · Est. ${year} · The homemade way.`,
};

/** Official social links and email (footer, mobile menu, and contact page). */
export const social = {
  list: "Social media",
  link: (network: string, handle?: string) =>
    `Sunrise Taquitos on ${network}${handle ? ` (${handle})` : ""}, opens in a new tab`,
  email: (address: string) => `Email Sunrise Taquitos: ${address}`,
};

export const backToTop = "Back to top";

/** Alt text of the image shown when a page is shared on social media. */
export const shareImageAlt = "Sunrise Taquitos logo next to a breakfast taco with steak, eggs, and cheese, topped with green salsa";

/** "Coming Soon" landing page. */
export const comingSoon = {
  title: "Sunrise Taquitos · Coming soon",
  alt: "Sunrise Taquitos, coming soon. Good taquitos, good days. Est. 1988.",
};
