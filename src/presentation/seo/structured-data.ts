import type { Menu, MenuItem } from "@/core/domain/menu/menu";
import { groupHours, type Location, type Weekday } from "@/core/domain/restaurant/location";
import type { RestaurantProfile } from "@/core/domain/restaurant/restaurant";
import type { Locale } from "@/core/domain/shared/locale";
import type { Money } from "@/core/domain/shared/money";
import { telHref } from "@/presentation/format/location";
import { absoluteUrl, MENU_COMING_SOON, SHARE_IMAGE, SITE_URL } from "@/presentation/seo/site";

/**
 * Datos estructurados (schema.org, JSON-LD) para buscadores y asistentes de IA.
 * Solo usan datos reales del perfil y del menú: si una sucursal no tiene teléfono u horario,
 * ese campo se omite (nunca se inventa).
 */

type JsonLd = Record<string, unknown>;

const SCHEMA_DAY: Record<Weekday, string> = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
};

const DAY_ORDER: readonly Weekday[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

const BRAND_ID = `${SITE_URL}/#brand`;
const locationId = (location: Location) => `${SITE_URL}/#${location.id}`;

/** "12.50" a partir de centavos, como pide schema.org (sin símbolo). */
const price = ({ amountInCents }: Money) => (amountInCents / 100).toFixed(2);

function openingHours(location: Location): JsonLd[] | undefined {
  if (!location.hours) return undefined;
  return groupHours(location.hours).flatMap(({ from, to, range }) => {
    if (!range) return [];
    const days = DAY_ORDER.slice(DAY_ORDER.indexOf(from), DAY_ORDER.indexOf(to) + 1).map((day) => SCHEMA_DAY[day]);
    return [{ "@type": "OpeningHoursSpecification", dayOfWeek: days, opens: range.opens, closes: range.closes }];
  });
}

/** La marca (Organization) y cada sucursal (Restaurant) enlazada a ella. */
export function restaurantGraph(profile: RestaurantProfile, locale: Locale, description: string): JsonLd {
  const brand: JsonLd = {
    "@type": "Organization",
    "@id": BRAND_ID,
    name: profile.name,
    url: absoluteUrl(locale, "/"),
    logo: `${SITE_URL}/icon.svg`,
    image: SHARE_IMAGE.url,
    description,
    foundingDate: String(profile.foundedYear),
    slogan: profile.tagline,
    email: profile.email,
    sameAs: profile.socials.map(({ url }) => url),
  };

  const restaurants = profile.locations.map((location) => {
    const hours = openingHours(location);
    return {
      "@type": "Restaurant",
      "@id": locationId(location),
      name: `${profile.name} ${location.name}`,
      parentOrganization: { "@id": BRAND_ID },
      url: `${absoluteUrl(locale, "/locations")}#${location.id}`,
      image: SHARE_IMAGE.url,
      servesCuisine: ["Tex-Mex", "Breakfast"],
      ...(MENU_COMING_SOON ? {} : { hasMenu: absoluteUrl(locale, "/menu") }),
      address: {
        "@type": "PostalAddress",
        streetAddress: location.address.street,
        addressLocality: location.address.city,
        addressRegion: location.address.state,
        postalCode: location.address.zip,
        addressCountry: "US",
      },
      geo: { "@type": "GeoCoordinates", latitude: location.coordinates.lat, longitude: location.coordinates.lng },
      ...(location.phone ? { telephone: telHref(location.phone).replace("tel:", "") } : {}),
      ...(hours && hours.length > 0 ? { openingHoursSpecification: hours } : {}),
    };
  });

  return { "@context": "https://schema.org", "@graph": [brand, ...restaurants] };
}

function menuItem(item: MenuItem): JsonLd {
  const offers = item.variants?.length
    ? item.variants.map((variant) => ({ "@type": "Offer", name: variant.label, price: price(variant.price), priceCurrency: variant.price.currency }))
    : { "@type": "Offer", price: price(item.price), priceCurrency: item.price.currency };
  return {
    "@type": "MenuItem",
    name: item.name,
    ...(item.description ? { description: item.description } : {}),
    offers,
  };
}

/** El menú público con secciones, platillos y precios. */
export function menuGraph(menu: Menu, locale: Locale, name: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${absoluteUrl(locale, "/menu")}#menu`,
    name,
    url: absoluteUrl(locale, "/menu"),
    inLanguage: locale,
    hasMenuSection: menu.categories.map((category) => ({
      "@type": "MenuSection",
      name: category.name,
      ...(category.description ? { description: category.description } : {}),
      hasMenuItem: category.items.map(menuItem),
    })),
  };
}

/** Texto seguro para un `<script type="application/ld+json">`: escapa `<` (evita cerrar la etiqueta). */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
