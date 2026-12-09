import type { RestaurantRepository } from "@/core/application/restaurant/restaurant-repository";
import type { RestaurantProfile } from "@/core/domain/restaurant/restaurant";
import type { Locale } from "@/core/domain/shared/locale";

/**
 * Contenido institucional tomado de docs/brand/01-concepto.md (Brand Guidelines, ago 2026).
 * Más adelante podrá editarse desde el panel de administración (otro adaptador, misma interfaz).
 */
const SHARED = {
  name: "Sunrise Taquitos",
  tagline: "Good taquitos, good days. The homemade way.",
  foundedYear: 1988,
  // TODO: datos pendientes del cliente (docs/brand/05-pendientes.md).
  contact: { address: null, phone: null, hours: null },
} as const;

const PROFILES: Record<Locale, RestaurantProfile> = {
  es: {
    ...SHARED,
    mission:
      "Brindar comida Tex-Mex hecha con cariño que acompañe el ritmo del día de las personas, creando experiencias cálidas, accesibles y familiares donde cada visita se sienta cercana, auténtica y hecha en casa.",
    vision:
      "Convertirse en una marca referente de comida familiar y hecha como en casa, reconocida por transformar pequeños rituales diarios en momentos memorables mediante una experiencia cercana, optimista y construida desde la comunidad.",
    pillars: ["Fe", "Servir", "Familia"],
  },
  en: {
    ...SHARED,
    mission:
      "Bring Tex-Mex food made with cariño that keeps pace with people's day, creating warm, accessible, and family experiences where each visit feels close, authentic, and made at home.",
    vision:
      "Become a leading brand in family and homemade food, recognized for turning small daily rituals into memorable moments through a close, optimistic experience built by the community.",
    pillars: ["Faith", "Serve", "Familia"],
  },
};

export class StaticRestaurantRepository implements RestaurantRepository {
  async getProfile(locale: Locale): Promise<RestaurantProfile> {
    return PROFILES[locale];
  }
}
