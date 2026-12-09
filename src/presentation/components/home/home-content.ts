import type { Locale } from "@/core/domain/shared/locale";
import * as en from "./home-content.en";
import * as es from "./home-content.es";

export type { Lettering, OrbitIcon, OrbitReveal, SequenceChapter } from "./home-content.es";

export const homeContent = { en, es } satisfies Record<Locale, typeof es>;
