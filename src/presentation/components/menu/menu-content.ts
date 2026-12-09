import type { Locale } from "@/core/domain/shared/locale";
import * as en from "./menu-content.en";
import * as es from "./menu-content.es";

export type { MenuPhoto, MenuSection, SectionLayout } from "./menu-content.es";

export const menuContent = { en, es } satisfies Record<Locale, typeof es>;
