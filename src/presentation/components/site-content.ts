import type { Locale } from "@/core/domain/shared/locale";
import * as en from "./site-content.en";
import * as es from "./site-content.es";

export type { SiteLink } from "./site-content.es";

type SiteContentShape = {
  navLinks: (typeof es)["navLinks"];
  menuLink: (typeof es)["menuLink"];
  exploreLinks: (typeof es)["exploreLinks"];
  serviceLinks: (typeof es)["serviceLinks"];
  languageSwitch: (typeof es)["languageSwitch"];
  header: (typeof es)["header"];
  mobileMenu: (typeof es)["mobileMenu"];
  footer: (typeof es)["footer"];
  social: (typeof es)["social"];
  backToTop: string;
  comingSoon: (typeof es)["comingSoon"];
};

export const siteContent = { en, es } satisfies Record<Locale, SiteContentShape>;
