import type { RestaurantProfile } from "@/core/domain/restaurant/restaurant";
import type { Locale } from "@/core/domain/shared/locale";
import type { RestaurantRepository } from "@/core/application/restaurant/restaurant-repository";

/** Caso de uso: perfil público del restaurante. */
export class GetRestaurantProfile {
  constructor(private readonly restaurants: RestaurantRepository) {}

  execute(locale: Locale): Promise<RestaurantProfile> {
    return this.restaurants.getProfile(locale);
  }
}
