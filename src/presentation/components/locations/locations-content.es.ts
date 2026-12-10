/**
 * Copy de "Ubicaciones" en español. El texto sigue docs/brand/03-voz-y-mensajes.md.
 * Mismas claves en `locations-content.en.ts`. Los enlaces van sin prefijo de idioma.
 * Los datos de cada sucursal (dirección, teléfono, horario, coordenadas) llegan por props desde el perfil.
 */
import fraseFromOurCocina from "@brand/frases/frase-from-our-cocina-full-color.svg";
import iconoChile from "@brand/iconos/icono-chile.svg";
import iconoSol from "@brand/iconos/icono-sol.svg";
import iconoSombrero from "@brand/iconos/icono-sombrero.svg";
import iconoTaco from "@brand/iconos/icono-taco.svg";
import iconoTaza from "@brand/iconos/icono-taza.svg";
import type { Lettering } from "@/presentation/components/home/home-content";
import { photos } from "@/presentation/media/photos";

export const locationsMeta = {
  title: "Sucursales en Houston y Spring, TX",
  description:
    "Sucursales de Sunrise Taquitos en Spring, Copperfield y Westheimer (Houston, TX): mapa, dirección, teléfono y horario de cada una.",
};

export const locationsHero = {
  eyebrow: "Ubicaciones",
  title: ["Tu casa,", "más cerca."],
  /** Se completa con los nombres de las sucursales: "… en Spring, Copperfield y Westheimer." */
  lead: (names: string) =>
    `El mismo comal y la misma receta de familia en ${names}. Busca la tuya en el mapa, revisa el horario y llega con hambre.`,
  photo: photos.es.aerial,
  cardsLabel: "Ir a la sucursal",
  icons: [iconoSombrero, iconoTaza, iconoTaco],
  floaters: [
    { src: iconoTaco, position: "-left-5 -top-5", depth: 20 },
    { src: iconoChile, position: "-bottom-8 right-24", depth: -22 },
  ],
};

export const locationsFinder = {
  eyebrow: "Elige tu sucursal",
  title: "Encuéntranos en el mapa",
  lead: "Toca una sucursal para verla en el mapa, con su dirección, teléfono y horario.",
  mapLabel: "Mapa de las sucursales de Sunrise Taquitos",
  showAll: "Ver todas",
  showOnMap: "Ver en el mapa",
  directions: "Cómo llegar",
  call: "Llamar",
  callTo: (name: string) => `a Sunrise Taquitos ${name}`,
  directionsTo: (name: string) => ` a ${name} (se abre en otra pestaña)`,
  addressLabel: "Dirección",
  phoneLabel: "Teléfono",
  hoursLabel: "Horario",
  loading: "Cargando el mapa…",
  pinIcon: iconoSol,
  /** Aviso para quien usa táctil: en móvil el mapa no se arrastra con un dedo, para no atrapar el scroll. */
  touchHint: "Usa dos dedos o los botones + y − para moverte en el mapa.",
};

export const locationsGallery = {
  eyebrow: "Conoce el lugar",
  title: "Pásale, estás en tu casa",
  tabsLabel: "Fotos por sucursal",
  pendingPhotos: (name: string) => `fotos del local de ${name} (fachada e interior)`,
  kitchenNote: "Mientras llegan las fotos del local, te dejamos lo que sale de nuestra cocina.",
  open: (alt: string) => `Ampliar foto: ${alt}`,
  close: "Cerrar",
  previous: "Foto anterior",
  next: "Foto siguiente",
};

export const locationsClosing = {
  lettering: { src: fraseFromOurCocina, alt: "From our cocina" } satisfies Lettering,
  title: "¿Vienes en grupo o lo llevas a tu evento?",
  lead: "Escríbenos para pedidos grandes y catering, o échale un ojo al menú antes de llegar.",
  primary: { href: "/menu", label: "Ver el menú" },
  secondary: { href: "/contact#catering", label: "Pedir catering" },
};
