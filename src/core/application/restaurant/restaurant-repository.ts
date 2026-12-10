import type { RestaurantProfile } from "@/core/domain/restaurant/restaurant";
import type { Locale } from "@/core/domain/shared/locale";

/** Puerto: información institucional del restaurante (misión, visión, contacto) en el idioma pedido. */
export interface RestaurantRepository {
  getProfile(locale: Locale): Promise<RestaurantProfile>;
}
