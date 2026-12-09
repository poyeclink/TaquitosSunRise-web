/**
 * Copy y fotos de "Ubicaciones". El texto sigue docs/brand/03-voz-y-mensajes.md.
 * Los datos de cada sucursal (dirección, teléfono, horario, coordenadas) llegan por props desde el perfil.
 */
import fraseFromOurCocina from "@brand/frases/frase-from-our-cocina-full-color.svg";
import iconoChile from "@brand/iconos/icono-chile.svg";
import iconoSol from "@brand/iconos/icono-sol.svg";
import iconoSombrero from "@brand/iconos/icono-sombrero.svg";
import iconoTaco from "@brand/iconos/icono-taco.svg";
import iconoTaza from "@brand/iconos/icono-taza.svg";
import type { Lettering } from "@/presentation/components/home/home-content";
import { photos, type Photo } from "@/presentation/media/photos";

export const locationsHero = {
  eyebrow: "Ubicaciones",
  title: ["Tu casa,", "más cerca."],
  /** Se completa con los nombres de las sucursales: "… en Spring y Copperfield." */
  lead: (names: string) =>
    `El mismo comal y la misma receta de familia en ${names}. Busca la tuya en el mapa, revisa el horario y llega con hambre.`,
  photo: photos.aerial,
  cardsLabel: "Ir a la sucursal",
  icons: [iconoSombrero, iconoTaza, iconoTaco],
  floaters: [
    { src: iconoTaco, position: "-left-5 -top-5", depth: 20 },
    { src: iconoChile, position: "-bottom-6 -right-4", depth: -22 },
  ],
};

export const locationsFinder = {
  eyebrow: "Elige tu sucursal",
  title: "Encuéntranos en el mapa",
  lead: "Toca una sucursal para verla en el mapa. Todas abren temprano para el desayuno.",
  mapLabel: "Mapa de las sucursales de Sunrise Taquitos",
  showAll: "Ver todas",
  showOnMap: "Ver en el mapa",
  directions: "Cómo llegar",
  call: "Llamar",
  addressLabel: "Dirección",
  phoneLabel: "Teléfono",
  hoursLabel: "Horario",
  loading: "Cargando el mapa…",
  pinIcon: iconoSol,
  /** Aviso para quien usa táctil: en móvil el mapa no se arrastra con un dedo, para no atrapar el scroll. */
  touchHint: "Usa dos dedos o los botones + y − para moverte en el mapa.",
};

export interface BranchPhotos {
  readonly cover: Photo;
  readonly gallery: readonly Photo[];
  /** `false` cuando todavía no hay fotos del local y se muestran fotos de la cocina. */
  readonly ofThisBranch: boolean;
}

/**
 * Fotos por sucursal. La sesión de fotos es del local de Copperfield: en las tomas se ven
 * el número 8552, la suite 400 y MOD Pizza al lado (ver docs/brand/05-pendientes.md).
 */
const BRANCH_PHOTOS: Record<string, BranchPhotos> = {
  copperfield: {
    cover: photos.storefront,
    gallery: [photos.storefront, photos.aerial, photos.sunrise, photos.interior, photos.counter, photos.dining],
    ofThisBranch: true,
  },
};

/** Mientras no haya fotos del local, la sucursal se presenta con lo que sale de la cocina. */
const KITCHEN_PHOTOS: BranchPhotos = {
  cover: photos.breakfast,
  gallery: [photos.breakfast, photos.tacos, photos.tortillas, photos.barbacoaTaco, photos.dough, photos.rancheroPlate],
  ofThisBranch: false,
};

export const branchPhotos = (id: string): BranchPhotos => BRANCH_PHOTOS[id] ?? KITCHEN_PHOTOS;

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
  secondary: { href: "/contacto#catering", label: "Pedir catering" },
};
