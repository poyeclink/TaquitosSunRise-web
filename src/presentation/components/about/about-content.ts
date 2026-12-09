import type { Locale } from "@/core/domain/shared/locale";
import * as en from "./about-content.en";
import * as es from "./about-content.es";

export type { KitchenStep, StoryChapter } from "./about-content.es";

export const aboutContent = { en, es } satisfies Record<Locale, typeof es>;
