import type { Location } from "@/core/domain/restaurant/location";

export type SocialNetwork = "facebook" | "instagram" | "tiktok";

/** Perfil oficial de la marca en una red social. */
export interface SocialLink {
  readonly network: SocialNetwork;
  /** Usuario tal como se muestra, p. ej. "@sunrisetaquitos". Sin usuario público (p. ej. un perfil por id), se omite. */
  readonly handle?: string;
  readonly url: string;
}

export interface RestaurantProfile {
  readonly name: string;
  readonly tagline: string;
  readonly foundedYear: number;
  readonly mission: string;
  readonly vision: string;
  readonly pillars: readonly string[];
  /** Sucursales abiertas, en el orden en que se muestran. */
  readonly locations: readonly Location[];
  /** Correo oficial de contacto. */
  readonly email: string;
  /** Redes oficiales, en el orden en que se muestran. */
  readonly socials: readonly SocialLink[];
}
