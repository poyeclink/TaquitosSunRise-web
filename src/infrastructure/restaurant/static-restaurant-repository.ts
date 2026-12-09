import type { RestaurantRepository } from "@/core/application/restaurant/restaurant-repository";
import type { Location } from "@/core/domain/restaurant/location";
import type { RestaurantProfile, SocialLink } from "@/core/domain/restaurant/restaurant";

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
    address: { street: "8552 Highway 6 N, Ste 400", city: "Houston", state: "TX", zip: "77095" },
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
    // Edificio 8552 Highway 6 N (OpenStreetMap), junto a MOD Pizza como en las fotos del local.
    coordinates: { lat: 29.90336, lng: -95.63268 },
  },
];

/**
 * Redes oficiales confirmadas (dic 2026). Facebook muestra los datos de la sucursal Spring y
 * enlaza al sitio anterior; Instagram enlaza a thesunrisetaquitos.com (el dominio de este sitio).
 */
const SOCIALS: readonly SocialLink[] = [
  { network: "facebook", handle: "@sunrisetaquitos", url: "https://www.facebook.com/sunrisetaquitos/" },
  { network: "instagram", handle: "@sunrisetaquitos", url: "https://www.instagram.com/sunrisetaquitos/" },
];

/**
 * Contenido institucional tomado de docs/brand/01-concepto.md (Brand Guidelines, ago 2026).
 * Más adelante podrá editarse desde el panel de administración (otro adaptador, misma interfaz).
 */
const PROFILE: RestaurantProfile = {
  name: "Sunrise Taquitos",
  tagline: "Good taquitos, good days. The homemade way.",
  foundedYear: 1988,
  mission:
    "Brindar comida Tex-Mex hecha con cariño que acompañe el ritmo del día de las personas, creando experiencias cálidas, accesibles y familiares donde cada visita se sienta cercana, auténtica y hecha en casa.",
  vision:
    "Convertirse en una marca referente de comida familiar y hecha como en casa, reconocida por transformar pequeños rituales diarios en momentos memorables mediante una experiencia cercana, optimista y construida desde la comunidad.",
  pillars: ["Fe", "Servir", "Familia"],
  locations: LOCATIONS,
  socials: SOCIALS,
  // Solo la fundación está documentada ("Est. 1988"). Los demás hitos y la historia de
  // los fundadores los entrega el cliente (docs/brand/05-pendientes.md).
  milestones: [
    {
      year: "1988",
      title: "Nace Sunrise Taquitos",
      text: "Desde la fe, la familia y el cariño por servir a los demás.",
    },
    { year: null, title: null, text: null },
    { year: null, title: null, text: null },
    { year: null, title: null, text: null },
  ],
  foundersStory: null,
};

export class StaticRestaurantRepository implements RestaurantRepository {
  async getProfile(): Promise<RestaurantProfile> {
    return PROFILE;
  }
}
