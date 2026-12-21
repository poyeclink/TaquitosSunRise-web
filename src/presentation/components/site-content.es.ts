/**
 * Textos del sitio compartidos (header, menú móvil, footer, "volver arriba") en español.
 * Los enlaces van sin prefijo de idioma: los componentes los pasan por `localizeHref`.
 * Mismo contenido (mismas claves) en `site-content.en.ts`.
 */

export interface SiteLink {
  readonly href: string;
  readonly label: string;
}

/** Enlaces del header y del menú móvil. El menú va aparte como botón principal (CTA). */
export const navLinks: readonly SiteLink[] = [
  { href: "/", label: "Inicio" },
  { href: "/about", label: "Nosotros" },
  { href: "/locations", label: "Ubicaciones" },
  { href: "/contact#catering", label: "Catering" },
  { href: "/contact", label: "Contacto" },
];

export const menuLink: SiteLink = { href: "/menu", label: "Ver el menú" };

/** Páginas del sitio para el footer. */
export const exploreLinks: readonly SiteLink[] = [
  { href: "/", label: "Inicio" },
  { href: "/about", label: "Nosotros" },
  { href: "/menu", label: "Menú" },
  { href: "/locations", label: "Ubicaciones" },
  { href: "/contact", label: "Contacto" },
];

/** Servicios documentados de la marca (docs/brand/01-concepto.md). */
export const serviceLinks: readonly SiteLink[] = [
  { href: "/menu", label: "Desayunos" },
  { href: "/menu", label: "Almuerzos" },
  { href: "/menu", label: "Cenas" },
  { href: "/contact#catering", label: "Catering" },
];

/** Selector de idioma (switch EN | ES). Los nombres de cada idioma van en su propio idioma, en el componente. */
export const languageSwitch = {
  label: "Idioma",
  /** Solo para lectores de pantalla: "Cambiar a English". */
  switchTo: "Cambiar a",
};

export const header = {
  brand: "Est. 1988 · Tex-Mex familiar",
  services: "Desayunos · Almuerzos · Cenas · Catering",
  callUs: "Llámanos",
  callBranch: (name: string, phone: string) => `Llamar a Sunrise Taquitos ${name}: ${phone}`,
  writeUs: "Escríbenos",
  home: "Sunrise Taquitos, inicio",
  mainNav: "Principal",
};

export const mobileMenu = {
  open: "Abrir navegación",
  close: "Cerrar navegación",
  nav: "Principal (móvil)",
  callUs: "Llámanos",
  callBranch: (name: string, phone: string) => `Llamar a Sunrise Taquitos ${name}: ${phone}`,
  brand: "Est. 1988 · Tex-Mex familiar",
  letteringAlt: "The homemade way",
};

export const footer = {
  homeMadeAlt: "Home made, good food",
  invite: "¿Tienes una pregunta, una idea o solo quieres decir hola? Nos encantará saber de ti: nuestra familia siempre está feliz de platicar.",
  writeUs: "Escríbenos",
  logoAlt: (name: string) => `${name}, the homemade way`,
  about: (year: number) => `Comida Tex-Mex hecha con cariño, en familia, desde ${year}.`,
  nav: "Pie de página",
  explore: "Explora",
  services: "Servicios",
  visitUs: "Visítanos",
  seeOnMap: "Ver en el mapa",
  copyright: (name: string, year: number) => `© ${name} · Est. ${year} · The homemade way.`,
};

/** Redes y correo oficiales (footer, menú móvil y página de contacto). */
export const social = {
  list: "Redes sociales",
  link: (network: string, handle?: string) =>
    `Sunrise Taquitos en ${network}${handle ? ` (${handle})` : ""}, se abre en otra pestaña`,
  email: (address: string) => `Escríbele un correo a Sunrise Taquitos: ${address}`,
};

export const backToTop = "Volver arriba";

/** Texto alternativo de la imagen que aparece al compartir una página en redes. */
export const shareImageAlt = "Logo de Sunrise Taquitos junto a un taco de desayuno con fajita de res, huevo y queso, bañado en salsa verde";

/** Portada "Coming Soon". */
export const comingSoon = {
  title: "Sunrise Taquitos · Coming soon",
  alt: "Sunrise Taquitos, próximamente. Good taquitos, good days. Est. 1988.",
};
