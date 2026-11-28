import type { MenuRepository } from "@/core/application/menu/menu-repository";
import type { Menu } from "@/core/domain/menu/menu";
import { sunriseMenu } from "@/infrastructure/menu/sunrise-menu-data";

/**
 * Adaptador temporal mientras no hay conexión con Toast: sirve el menú que entregó el cliente
 * (`sunrise-menu-data.ts`). Cuando exista `ToastMenuRepository`, se cambia en
 * `src/di/container.ts` y este archivo queda solo para pruebas o desarrollo local.
 */
export class StaticMenuRepository implements MenuRepository {
  constructor(private readonly menu: Menu = sunriseMenu) {}

  async getMenu(): Promise<Menu> {
    return this.menu;
  }
}
