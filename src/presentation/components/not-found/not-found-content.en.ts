/**
 * 404 page copy and assets in English. Same keys as `not-found-content.es.ts`.
 * Links have no language prefix: the component passes them through `localizeHref`.
 */
import fraseTuCasaAlways from "@brand/frases/frase-tu-casa-always-rojo.svg";
import iconoAguacate from "@brand/iconos/icono-aguacate.svg";
import iconoChile from "@brand/iconos/icono-chile.svg";
import iconoHuevo from "@brand/iconos/icono-huevo.svg";
import iconoSombrero from "@brand/iconos/icono-sombrero.svg";
import iconoTaco from "@brand/iconos/icono-taco.svg";
import iconoTaza from "@brand/iconos/icono-taza.svg";
import isotipoBlanco from "@brand/logos/svg/isotipo-blanco.svg";
import texturaCrimson from "@brand/texturas/textura-crimson.svg";
import type { Lettering } from "@/presentation/components/home/home-content";

export const notFoundMeta = {
  title: "Page not found",
  description: "This page doesn't exist or has moved. Head home, check out the menu, or write us.",
};

export const notFoundHero = {
  eyebrow: "Error 404",
  title: ["This page isn't", "on the menu."],
  lead: "We looked all over the kitchen, from the comal to the last table, and it's not here. The link may have a typo or the page may have moved. Let us help you get back home.",
  primary: { href: "/", label: "Back to home" },
  secondary: { href: "/menu", label: "See the menu" },
  help: { href: "/contact#form", prefix: "Looking for something special?", label: "Write us" },
  texture: texturaCrimson,
  isotipo: isotipoBlanco,
  /** Text that rotates around the sun that stands in for the "0". */
  ring: "Page not found · Error 404 · ",
  floaters: [
    { src: iconoTaco, position: "-left-6 top-0", size: "size-16", depth: 22 },
    { src: iconoHuevo, position: "-right-4 -top-6", size: "size-14", depth: -18 },
    { src: iconoChile, position: "-bottom-8 left-[18%]", size: "size-14", depth: 26 },
    { src: iconoAguacate, position: "-bottom-4 -right-6", size: "size-16", depth: -24 },
  ],
};

export const notFoundSuggestions = {
  eyebrow: "Keep going",
  title: "Where would you like to go?",
  links: [
    {
      href: "/menu",
      title: "See the menu",
      text: "Tex-Mex breakfast and lunch, made at home.",
      icon: iconoTaco,
    },
    {
      href: "/about",
      title: "Meet us",
      text: "The familia behind the comal and what drives us.",
      icon: iconoSombrero,
    },
    {
      href: "/contact",
      title: "Let's talk",
      text: "Call us, visit us, or ask us about catering.",
      icon: iconoTaza,
    },
  ],
  lettering: { src: fraseTuCasaAlways, alt: "Tu casa always" } satisfies Lettering,
};
