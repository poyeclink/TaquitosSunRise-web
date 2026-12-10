/**
 * Copy y assets de la página 404 en español. El texto sigue docs/brand/03-voz-y-mensajes.md:
 * cálido y honesto, sin culpar a quien llegó aquí. Mismas claves en `not-found-content.en.ts`.
 * Los enlaces van sin prefijo de idioma: el componente los pasa por `localizeHref`.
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
  title: "Página no encontrada",
  description: "Esta página no existe o se mudó. Vuelve al inicio, mira el menú o escríbenos.",
};

export const notFoundHero = {
  eyebrow: "Error 404",
  title: ["Esta página no", "está en el menú."],
  lead: "La buscamos por toda la cocina, del comal a la última mesa, y no aparece. Puede que el enlace tenga un error o que la página se haya mudado. Te ayudamos a volver a casa.",
  primary: { href: "/", label: "Volver al inicio" },
  secondary: { href: "/menu", label: "Ver el menú" },
  help: { href: "/contact#form", prefix: "¿Buscabas algo en especial?", label: "Escríbenos" },
  texture: texturaCrimson,
  isotipo: isotipoBlanco,
  /** Texto que gira alrededor del sol que hace de "0". */
  ring: "Página no encontrada · 404 · ",
  floaters: [
    { src: iconoTaco, position: "-left-6 top-0", size: "size-16", depth: 22 },
    { src: iconoHuevo, position: "-right-4 -top-6", size: "size-14", depth: -18 },
    { src: iconoChile, position: "-bottom-8 left-[18%]", size: "size-14", depth: 26 },
    { src: iconoAguacate, position: "-bottom-4 -right-6", size: "size-16", depth: -24 },
  ],
};

export const notFoundSuggestions = {
  eyebrow: "Sigue por aquí",
  title: "¿A dónde quieres ir?",
  links: [
    {
      href: "/menu",
      title: "Ver el menú",
      text: "Desayunos y almuerzos Tex-Mex, hechos en casa.",
      icon: iconoTaco,
    },
    {
      href: "/about",
      title: "Conócenos",
      text: "La familia detrás del comal y lo que nos mueve.",
      icon: iconoSombrero,
    },
    {
      href: "/contact",
      title: "Hablemos",
      text: "Llámanos, visítanos o pregúntanos por catering.",
      icon: iconoTaza,
    },
  ],
  lettering: { src: fraseTuCasaAlways, alt: "Tu casa always" } satisfies Lettering,
};
