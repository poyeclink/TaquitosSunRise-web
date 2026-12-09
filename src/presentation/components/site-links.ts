/**
 * Enlaces del sitio, compartidos por header y footer para que no se desincronicen.
 * El menú va aparte como botón principal (CTA) del header.
 */
export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/ubicaciones", label: "Ubicaciones" },
  { href: "/contacto#catering", label: "Catering" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const MENU_LINK = { href: "/menu", label: "Ver el menú" } as const;

/** Páginas del sitio para el footer. */
export const EXPLORE_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/menu", label: "Menú" },
  { href: "/ubicaciones", label: "Ubicaciones" },
  { href: "/contacto", label: "Contacto" },
] as const;

/** Servicios documentados de la marca (docs/brand/01-concepto.md). */
export const SERVICE_LINKS = [
  { href: "/menu", label: "Desayunos" },
  { href: "/menu", label: "Almuerzos" },
  { href: "/contacto#catering", label: "Catering" },
] as const;

/** ¿El enlace corresponde a la página actual? Los enlaces con ancla (#) nunca se marcan. */
export const isCurrent = (pathname: string, href: string) => !href.includes("#") && pathname === href;
