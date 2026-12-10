/**
 * "Locations" copy in English (default language). Same keys as `locations-content.es.ts`.
 * Links have no language prefix. Each location's data comes from the profile via props.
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
  title: "Locations in Houston & Spring, TX",
  description:
    "Sunrise Taquitos locations in Spring, Copperfield, and Westheimer (Houston, TX): map, address, phone, and hours for each one.",
};

export const locationsHero = {
  eyebrow: "Locations",
  title: ["Tu casa,", "a little closer."],
  /** Filled in with the location names: "… in Spring, Copperfield, and Westheimer." */
  lead: (names: string) =>
    `The same comal and the same family recipe in ${names}. Find yours on the map, check the hours, and come hungry.`,
  photo: photos.en.aerial,
  cardsLabel: "Go to location",
  icons: [iconoSombrero, iconoTaza, iconoTaco],
  floaters: [
    { src: iconoTaco, position: "-left-5 -top-5", depth: 20 },
    { src: iconoChile, position: "-bottom-8 right-24", depth: -22 },
  ],
};

export const locationsFinder = {
  eyebrow: "Choose your location",
  title: "Find us on the map",
  lead: "Tap a location to see it on the map, with its address, phone, and hours.",
  mapLabel: "Map of Sunrise Taquitos locations",
  showAll: "Show all",
  showOnMap: "Show on map",
  directions: "Directions",
  call: "Call",
  callTo: (name: string) => `Sunrise Taquitos ${name}`,
  directionsTo: (name: string) => ` to ${name} (opens in a new tab)`,
  addressLabel: "Address",
  phoneLabel: "Phone",
  hoursLabel: "Hours",
  loading: "Loading the map…",
  pinIcon: iconoSol,
  /** Hint for touch users: on mobile the map doesn't pan with one finger, so it doesn't trap the scroll. */
  touchHint: "Use two fingers or the + and − buttons to move around the map.",
};

export const locationsGallery = {
  eyebrow: "See the place",
  title: "Come on in, you're home",
  tabsLabel: "Photos by location",
  pendingPhotos: (name: string) => `photos of the ${name} location (storefront and interior)`,
  kitchenNote: "While the location photos arrive, here's what comes out of our kitchen.",
  open: (alt: string) => `Enlarge photo: ${alt}`,
  close: "Close",
  previous: "Previous photo",
  next: "Next photo",
};

export const locationsClosing = {
  lettering: { src: fraseFromOurCocina, alt: "From our cocina" } satisfies Lettering,
  title: "Coming as a group or taking it to your event?",
  lead: "Write us for large orders and catering, or take a look at the menu before you come.",
  primary: { href: "/menu", label: "See the menu" },
  secondary: { href: "/contact#catering", label: "Order catering" },
};
