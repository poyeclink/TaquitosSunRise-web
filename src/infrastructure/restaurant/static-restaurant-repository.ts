import type { RestaurantRepository } from "@/core/application/restaurant/restaurant-repository";
import type { Location } from "@/core/domain/restaurant/location";
import type { RestaurantProfile, SocialLink } from "@/core/domain/restaurant/restaurant";
import type { Locale } from "@/core/domain/shared/locale";

const open = (opens: string, closes: string) => ({ opens, closes });

/**
 * Sucursales confirmadas (dic 2026) con sus perfiles de pedidos en Toast, el Facebook oficial
 * y prensa local. La de Memorial Dr. cerró en feb 2026 y no se lista.
 * Cuando el menú se conecte a Toast, estos datos podrán venir de ahí (ver docs/arquitectura.md).
 */
const LOCATIONS: readonly Location[] = [
  {
    id: "spring",
    name: "Spring",
    address: { street: "3425 FM 2920, Ste 100", city: "Spring", state: "TX", zip: "77388" },
    phone: "(281) 528-2181",
    hours: {
      mon: open("06:00", "14:00"),
      tue: open("06:00", "14:00"),
      wed: open("06:00", "14:00"),
      thu: open("06:00", "14:00"),
      fri: open("06:00", "14:00"),
      sat: open("07:00", "14:00"),
      sun: open("08:00", "14:00"),
    },
    // OpenStreetMap ubica "Sunrise Taquitos" en 3425 FM 2920.
    coordinates: { lat: 30.07008, lng: -95.46958 },
  },
  {
    id: "copperfield",
    name: "Copperfield",
    address: { street: "8604 Hwy 6 N", city: "Houston", state: "TX", zip: "77095" },
    phone: "(281) 656-8679",
    hours: {
      mon: open("06:00", "14:00"),
      tue: open("06:00", "14:00"),
      wed: open("06:00", "14:00"),
      thu: open("06:00", "14:00"),
      fri: open("06:00", "15:00"),
      sat: open("06:30", "15:00"),
      sun: open("07:00", "14:00"),
    },
    // Se muda a 8604 Hwy 6 N (dirección del cliente, dic. 2026). TODO: las coordenadas siguen siendo del edificio
    // anterior (8552, junto a MOD Pizza); ajustar el pin a la nueva dirección.
    coordinates: { lat: 29.90336, lng: -95.63268 },
    status: "relocating",
  },
  {
    id: "westheimer",
    name: "Westheimer",
    // Dirección enviada por el cliente (dic. 2026). TODO: teléfono y horario (ver docs/brand/05-pendientes.md).
    address: { street: "9327 Westheimer Rd", city: "Houston", state: "TX", zip: "77063" },
    phone: null,
    hours: null,
    // OpenStreetMap ubica el número 9327 de Westheimer Road.
    coordinates: { lat: 29.73715, lng: -95.52857 },
    status: "opening-soon",
  },
];

/**
 * Redes oficiales enviadas por la clienta (dic 2026), sin parámetros de rastreo.
 * Facebook es el enlace para compartir que ella mandó: redirige al perfil
 * `facebook.com/profile.php?id=61597789564708` (no tiene usuario público, así que va sin `handle`).
 * Instagram enlaza a thesunrisetaquitos.com (el dominio de este sitio).
 */
const SOCIALS: readonly SocialLink[] = [
  { network: "facebook", url: "https://www.facebook.com/share/18opWZNKEi/" },
  { network: "instagram", handle: "@sunrisetaquitos", url: "https://www.instagram.com/sunrisetaquitos/" },
  { network: "tiktok", handle: "@sunrisetaquitos", url: "https://www.tiktok.com/@sunrisetaquitos" },
];

/** Correo oficial de contacto, enviado por la clienta (dic 2026). */
const EMAIL = "homemade@thesunrisetaquitos.com";

/**
 * Contenido institucional tomado de docs/brand/01-concepto.md (Brand Guidelines, ago 2026).
 * Más adelante podrá editarse desde el panel de administración (otro adaptador, misma interfaz).
 */
const SHARED = {
  name: "Sunrise Taquitos",
  tagline: "Good taquitos, good days. The homemade way.",
  foundedYear: 1988,
  locations: LOCATIONS,
  email: EMAIL,
  socials: SOCIALS,
} as const;

const PROFILES: Record<Locale, RestaurantProfile> = {
  es: {
    ...SHARED,
    mission:
      "Servir Tex-Mex casero con cariño y crear un lugar donde los invitados se sientan en casa, los empleados se vuelvan familia y cada persona tenga lugar para pertenecer.",
    vision:
      "Hacer crecer Sunrise junto a familias que comparten nuestra fe y nuestros valores, siendo una mesa de confianza en cada comunidad que servimos, donde la comida casera, el trabajo con sentido y la pertenencia genuina pasen de una generación a la siguiente.",
    pillars: ["Fe", "Servir", "Familia"],
  },
  en: {
    ...SHARED,
    mission:
      "To serve homemade Tex-Mex with cariño while creating a place where guests feel at home, employees become family, and every person has room to belong.",
    vision:
      "To grow Sunrise through families who share our faith and values, becoming a trusted table in every community we serve—where homemade food, meaningful work, and genuine belonging are carried from one generation to the next.",
    pillars: ["Faith", "Service", "Familia"],
  },
};

export class StaticRestaurantRepository implements RestaurantRepository {
  async getProfile(locale: Locale): Promise<RestaurantProfile> {
    return PROFILES[locale];
  }
}
