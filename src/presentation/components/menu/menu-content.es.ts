/**
 * Textos del menú en español. Mismas claves en `menu-content.en.ts`.
 * Los enlaces van sin prefijo de idioma: los componentes los pasan por `localizeHref`.
 */
import fraseHomeOfTheBreakfastTaco from "@brand/frases/frase-home-of-the-breakfast-taco-blanco.svg";
import iconoCafe from "@brand/iconos/icono-cafe.svg";
import iconoHuevo from "@brand/iconos/icono-huevo.svg";
import iconoTaco from "@brand/iconos/icono-taco.svg";
import texturaCrimson from "@brand/texturas/textura-crimson.svg";
import type { PhotoId, SectionId, SectionText } from "./menu-content";

export const menuMeta = {
  title: "Menú: tacos de desayuno, platillos y café",
  description:
    "Desayunos y almuerzos Tex-Mex hechos en casa. Arma tu taco, boxes para compartir, café y bebidas. Home of the breakfast taco.",
};

export const sections: Record<SectionId, SectionText> = {
  "arma-tu-taco": {
    label: "Build your own",
    title: "Build your own tacos",
    intro: "Elige tu base, tus rellenos y tus toppings. El precio se actualiza mientras armas.",
  },
  boxes: { label: "Boxes", title: "Taco & fajita boxes", intro: "Para compartir en casa, en la oficina o en la reunión." },
  breakfast: { label: "Breakfast", title: "Breakfast specials", intro: "Huevos, tortillas y salsa para empezar bien el día." },
  lunch: { label: "Lunch", title: "Lunch specials", intro: "Platos completos y tacos bien servidos, como los de casa." },
  sides: { label: "Sides", title: "Side orders" },
  coffee: { label: "Coffee", title: "Sunrise coffee bar", intro: "Calientito o con hielo, para acompañar el taco de la mañana." },
  bebidas: {
    label: "Drinks",
    title: "Sunrise bebidas",
    intro: "Agua fresca del día, té de la casa y refrescos bien fríos, también por medio galón.",
  },
};

export const photoAlt: Record<PhotoId, string> = {
  "mamas-migas-taco": "Mamas Migas Taco en canasta con papel a cuadros",
  "el-jefe-taco": "El Jefe Taco en canasta con papel a cuadros",
  "mindful-taco": "Mindful Taco en canasta con papel a cuadros",
  "ranchero-plate": "Ranchero Plate con huevos, salsa ranchera, fajita, papas y frijoles",
  "barbacoa-plate": "Barbacoa Plate con huevos, salsa ranchera, barbacoa, papas y frijoles",
  "migas-plate": "Migas Plate con huevos revueltos, papas y frijoles",
  "casita-taco": "Casita Taco de fajita en canasta con papel a cuadros",
  "enchilada-plate": "Enchilada Plate con arroz y frijoles",
  "carne-guisada-plate": "Carne Guisada Plate con arroz, frijoles y ensalada",
  quesadilla: "Quesadilla de fajita con arroz y frijoles",
  horchalatte: "Horchalatte con hielo y canela en un vaso de vidrio",
  "tres-leches-latte": "Tres Leches Latte con crema batida y canela",
};

/** Hero del menú. Los precios de los platillos destacados salen del menú, no de aquí. */
export const menuHero = {
  eyebrow: "Menú",
  title: ["Hecho en casa,", "servido con cariño."],
  lead: "Breakfast tacos, platos de la casa, boxes para compartir y café de la casa. Elige tu favorito o ármalo a tu manera.",
  lettering: { src: fraseHomeOfTheBreakfastTaco, alt: "Home of the breakfast taco" },
  texture: texturaCrimson,
  primary: { href: "#arma-tu-taco", label: "Arma tu taco" },
  secondary: { href: "#boxes", label: "Boxes para compartir" },
  stats: {
    items: "platillos y bebidas",
    taco: "tu taco, a tu manera",
    coffee: "café de la casa",
    from: "desde",
  },
};

export const menuClosing = {
  title: "¿Lo quieres para tu evento?",
  lead: "Boxes de tacos y fajitas para la oficina, la familia o la fiesta. Cuéntanos cuántos son y te ayudamos a armarlo.",
  primary: { href: "/contact#catering", label: "Pedir catering" },
  secondary: { href: "/locations", label: "Encuentra tu sucursal" },
  icons: [iconoHuevo, iconoTaco, iconoCafe],
};

export const menuComingSoon = {
  eyebrow: "Menú",
  title: "Nuestro menú llega pronto",
  lead: "Lo estamos terminando de preparar. Mientras tanto, encuentra tu sucursal o escríbenos: nos encantará saber de ti.",
  primary: { href: "/locations", label: "Encuentra tu sucursal" },
  secondary: { href: "/contact", label: "Escríbenos" },
  icons: [iconoHuevo, iconoTaco, iconoCafe],
  texture: texturaCrimson,
  /** Título de la pestaña del navegador. */
  meta: { title: "Menú próximamente", description: "El menú de Sunrise Taquitos llega pronto. Mientras tanto, encuentra tu sucursal o escríbenos." },
};

export const menuCopy = {
  nav: "Secciones del menú",
  sourceTodo: "el menú y los precios se cargarán desde Toast POS.",
  builder: {
    pick: "Elige qué armar",
    from: "desde",
    summary: "Tu taco",
    total: "Total",
    base: "Base",
    extras: "Extras",
    none: "Sin elegir",
    reset: "Empezar de nuevo",
    note: "Es una guía para armar tu taco, no un pedido en línea.",
    included: (picked: number, included: number) => `${Math.min(picked, included)} de ${included} incluidos`,
    extra: (count: number, price: string) => `${count} extra${count === 1 ? "" : "s"} (+${price} c/u)`,
    free: "Sin costo",
  },
  boxes: { size: "Tamaño", cta: "Pedir para catering", serves: "Para compartir" },
  weekends: "Solo fines de semana",
  columns: "Precios por tamaño",
  more: "Más de la cocina",
  favorite: "Favorito de la casa",
  extras: "Extras",
};
