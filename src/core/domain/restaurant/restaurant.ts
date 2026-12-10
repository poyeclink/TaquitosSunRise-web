import type { Location } from "@/core/domain/restaurant/location";

export type SocialNetwork = "facebook" | "instagram";

/** Perfil oficial de la marca en una red social. */
export interface SocialLink {
  readonly network: SocialNetwork;
  /** Usuario tal como se muestra, p. ej. "@sunrisetaquitos". */
  readonly handle: string;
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
  /** Redes oficiales, en el orden en que se muestran. */
  readonly socials: readonly SocialLink[];
}
