import type { Locale } from "@/core/domain/shared/locale";
import * as en from "./contact-content.en";
import * as es from "./contact-content.es";

export type { QuickCard } from "./contact-content.es";

export const contactContent = { en, es } satisfies Record<Locale, typeof es>;
