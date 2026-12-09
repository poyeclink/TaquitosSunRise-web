/**
 * Textos del sitio compartidos (header, menú móvil, footer, "volver arriba") en español.
 * Los enlaces van sin prefijo de idioma: los componentes los pasan por `localizeHref`.
 * Mismo contenido (mismas claves) en `site-content.en.ts`.
 */
import type { Locale } from "@/core/domain/shared/locale";

export interface SiteLink {
  readonly href: string;
  readonly label: string;
}

/** Enlaces del header y del menú móvil. El menú va aparte como botón principal (CTA). */
export const navLinks: readonly SiteLink[] = [
  { href: "/", label: "Inicio" },
  { href: "/about", label: "Nosotros" },
  { href: "/contact#catering", label: "Catering" },
  { href: "/contact", label: "Contacto" },
];

export const menuLink: SiteLink = { href: "/menu", label: "Ver el menú" };

/** Páginas del sitio para el footer. */
export const exploreLinks: readonly SiteLink[] = [
  { href: "/", label: "Inicio" },
  { href: "/about", label: "Nosotros" },
  { href: "/menu", label: "Menú" },
  { href: "/contact", label: "Contacto" },
];

/** Servicios documentados de la marca (docs/brand/01-concepto.md). */
export const serviceLinks: readonly SiteLink[] = [
  { href: "/menu", label: "Desayunos" },
  { href: "/menu", label: "Almuerzos" },
  { href: "/contact#catering", label: "Catering" },
];

/** Enlace al mismo contenido en el otro idioma: el nombre del idioma va en su propio idioma. */
export const languageSwitch: { readonly target: Locale; readonly label: string } = {
  target: "en",
  label: "English",
};

export const header = {
  brand: "Est. 1988 · Tex-Mex familiar",
  services: "Desayunos · Almuerzos · Catering",
  callUs: "Llámanos",
  writeUs: "Escríbenos",
  home: "Sunrise Taquitos, inicio",
  mainNav: "Principal",
};

export const mobileMenu = {
  open: "Abrir navegación",
  close: "Cerrar navegación",
  nav: "Principal (móvil)",
  callUs: "Llámanos",
  brand: "Est. 1988 · Tex-Mex familiar",
  letteringAlt: "The homemade way",
};

export const footer = {
  homeMadeAlt: "Home made, good food",
  invite: "¿Se te antojó? Te esperamos con el comal encendido.",
  writeUs: "Escríbenos",
  logoAlt: (name: string) => `${name}, the homemade way`,
  about: (year: number) => `Comida Tex-Mex hecha con cariño, en familia, desde ${year}.`,
  nav: "Pie de página",
  explore: "Explora",
  services: "Servicios",
  visitUs: "Visítanos",
  address: "Dirección",
  hours: "Horario",
  phone: "Teléfono",
  copyright: (name: string, year: number) => `© ${name} · Est. ${year} · The homemade way.`,
};

export const backToTop = "Volver arriba";

/** Portada "Coming Soon". */
export const comingSoon = {
  title: "Sunrise Taquitos · Coming soon",
  alt: "Sunrise Taquitos, próximamente. Good taquitos, good days. Est. 1988.",
};
