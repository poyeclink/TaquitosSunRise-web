/**
 * Menu text in English (default language). Same keys as `menu-content.es.ts`.
 * Links have no language prefix: components pass them through `localizeHref`.
 */
import fraseHomeOfTheBreakfastTaco from "@brand/frases/frase-home-of-the-breakfast-taco-blanco.svg";
import iconoCafe from "@brand/iconos/icono-cafe.svg";
import iconoHuevo from "@brand/iconos/icono-huevo.svg";
import iconoTaco from "@brand/iconos/icono-taco.svg";
import texturaCrimson from "@brand/texturas/textura-crimson.svg";
import type { PhotoId, SectionId, SectionText } from "./menu-content";

export const menuMeta = {
  title: "Menu: Breakfast Tacos, Plates & Coffee",
  description:
    "Tex-Mex breakfast and lunch made at home. Build your own tacos, shareable boxes, coffee, and drinks. Home of the breakfast taco.",
};

export const sections: Record<SectionId, SectionText> = {
  "arma-tu-taco": {
    label: "Build your own",
    title: "Build your own tacos",
    intro: "Pick your base, fillings, and toppings. The price updates as you build.",
  },
  boxes: { label: "Boxes", title: "Taco & fajita boxes", intro: "To share at home, at the office, or at your next get-together." },
  breakfast: { label: "Breakfast", title: "Breakfast specials", intro: "Eggs, tortillas, and salsa to start the day right." },
  lunch: { label: "Lunch", title: "Lunch specials", intro: "Hearty plates and generous tacos, just like at home." },
  sides: { label: "Sides", title: "Side orders" },
  coffee: { label: "Coffee", title: "Sunrise coffee bar", intro: "Hot or iced, the perfect partner for your morning taco." },
  bebidas: {
    label: "Drinks",
    title: "Sunrise bebidas",
    intro: "Agua fresca of the day, house tea, and ice-cold sodas, also by the half gallon.",
  },
};

export const photoAlt: Record<PhotoId, string> = {
  "mamas-migas-taco": "Mamas Migas Taco in a basket lined with checkered paper",
  "el-jefe-taco": "El Jefe Taco in a basket lined with checkered paper",
  "mindful-taco": "Mindful Taco in a basket lined with checkered paper",
  "ranchero-plate": "Ranchero Plate with eggs, ranchero sauce, fajita, potatoes, and beans",
  "barbacoa-plate": "Barbacoa Plate with eggs, ranchero sauce, barbacoa, potatoes, and beans",
  "migas-plate": "Migas Plate with scrambled eggs, potatoes, and beans",
  "casita-taco": "Fajita Casita Taco in a basket lined with checkered paper",
  "enchilada-plate": "Enchilada Plate with rice and beans",
  "carne-guisada-plate": "Carne Guisada Plate with rice, beans, and salad",
  quesadilla: "Fajita quesadilla with rice and beans",
  horchalatte: "Iced Horchalatte with cinnamon in a glass",
  "tres-leches-latte": "Tres Leches Latte with whipped cream and cinnamon",
};

/** Menu hero. Prices of featured items come from the menu, not from here. */
export const menuHero = {
  eyebrow: "Menu",
  title: ["Made at home,", "served with cariño."],
  lead: "Breakfast tacos, house plates, boxes to share, and house coffee. Pick your favorite or build it your way.",
  lettering: { src: fraseHomeOfTheBreakfastTaco, alt: "Home of the breakfast taco" },
  texture: texturaCrimson,
  primary: { href: "#arma-tu-taco", label: "Build your taco" },
  secondary: { href: "#boxes", label: "Boxes to share" },
  stats: {
    items: "dishes and drinks",
    taco: "your taco, your way",
    coffee: "house coffee",
    from: "from",
  },
};

export const menuClosing = {
  title: "Want it for your event?",
  lead: "Taco and fajita boxes for the office, the familia, or the party. Tell us how many and we'll help you put it together.",
  primary: { href: "/contact#catering", label: "Order catering" },
  secondary: { href: "/locations", label: "Find your location" },
  icons: [iconoHuevo, iconoTaco, iconoCafe],
};

export const menuComingSoon = {
  eyebrow: "Menu",
  title: "Our menu is coming soon",
  lead: "We’re still putting the finishing touches on it. In the meantime, find your location or write us: we’d love to hear from you.",
  primary: { href: "/locations", label: "Find your location" },
  secondary: { href: "/contact", label: "Write us" },
  icons: [iconoHuevo, iconoTaco, iconoCafe],
  texture: texturaCrimson,
  /** Título de la pestaña del navegador. */
  meta: { title: "Menu coming soon", description: "The Sunrise Taquitos menu is coming soon. Find your location or write us in the meantime." },
};

export const menuCopy = {
  nav: "Menu sections",
  sourceTodo: "the menu and prices will load from Toast POS.",
  builder: {
    pick: "Pick what to build",
    from: "from",
    summary: "Your taco",
    total: "Total",
    base: "Base",
    extras: "Extras",
    none: "None selected",
    reset: "Start over",
    note: "This is a guide to build your taco, not an online order.",
    included: (picked: number, included: number) => `${Math.min(picked, included)} of ${included} included`,
    extra: (count: number, price: string) => `${count} extra${count === 1 ? "" : "s"} (+${price} ea)`,
    free: "No charge",
  },
  boxes: { size: "Size", cta: "Order for catering", serves: "To share" },
  weekends: "Weekends only",
  columns: "Prices by size",
  more: "More from the kitchen",
  favorite: "House favorite",
  extras: "Extras",
};
