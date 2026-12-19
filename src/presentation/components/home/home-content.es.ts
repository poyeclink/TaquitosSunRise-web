/**
 * Copy y assets del home. Todo el texto sale de docs/brand/ (concepto, voz y manifiesto).
 * No agregar aquí datos del negocio (precios, horarios, direcciones): esos vienen del cliente.
 */
import type { StaticImageData } from "next/image";
import { photos, type Photo } from "@/presentation/media/photos";

import fraseFromOurCocina from "@brand/frases/frase-from-our-cocina-full-color.svg";
import fraseGoodTaquitosBlanco from "@brand/frases/frase-good-taquitos-good-days-blanco.svg";
import fraseGoodTaquitos from "@brand/frases/frase-good-taquitos-good-days-full-color.svg";
import fraseHaveAGreatDia from "@brand/frases/frase-have-a-great-dia-full-color.svg";
import fraseHechoConFe from "@brand/frases/frase-hecho-con-fe-rojo.svg";
import fraseHomeMade from "@brand/frases/frase-home-made-good-food-full-color.svg";
import fraseBreakfastTaco from "@brand/frases/frase-home-of-the-breakfast-taco-full-color.svg";
import fraseMadeWithCarino from "@brand/frases/frase-made-with-carino-full-color.svg";
import fraseTasteLikeFamilia from "@brand/frases/frase-sunrise-taste-like-familia-full-color.svg";
import fraseTheHomemadeWay from "@brand/frases/frase-the-homemade-way-full-color.svg";
import fraseTuCasaAlwaysColor from "@brand/frases/frase-tu-casa-always-full-color.svg";
import fraseTuCasaAlways from "@brand/frases/frase-tu-casa-always-rojo.svg";

import iconoAguacate from "@brand/iconos/icono-aguacate.svg";
import iconoCaja from "@brand/iconos/icono-caja.svg";
import iconoChile from "@brand/iconos/icono-chile.svg";
import iconoCuchara from "@brand/iconos/icono-cuchara.svg";
import iconoDesayuno from "@brand/iconos/icono-desayuno.svg";
import iconoFuego from "@brand/iconos/icono-fuego.svg";
import iconoHuevo from "@brand/iconos/icono-huevo.svg";
import iconoLimon from "@brand/iconos/icono-limon.svg";
import iconoMoler from "@brand/iconos/icono-moler.svg";
import iconoPlato from "@brand/iconos/icono-plato.svg";
import iconoSol from "@brand/iconos/icono-sol.svg";
import iconoSombrero from "@brand/iconos/icono-sombrero.svg";
import iconoTenedor from "@brand/iconos/icono-tenedor.svg";
import iconoTaco from "@brand/iconos/icono-taco.svg";
import iconoTaza from "@brand/iconos/icono-taza.svg";

import isotipoRojo from "@brand/logos/svg/isotipo-rojo.svg";
import texturaCrimson from "@brand/texturas/textura-crimson.svg";

export interface Lettering {
  readonly src: StaticImageData;
  readonly alt: string;
}

export const hero = {
  eyebrow: "Est. 1988 · Tex-Mex familiar",
  title: { src: fraseGoodTaquitosBlanco, alt: "Good taquitos, good days" } satisfies Lettering,
  lead: "Desayunos y almuerzos Tex-Mex hechos en casa y servidos con cariño, para acompañar el ritmo de tu día.",
  tagline: "The homemade way.",
  /** Lo que ofrece la marca (docs/brand/01-concepto.md). */
  services: ["Desayunos", "Almuerzos", "Catering"],
  photo: photos.es.tacos,
  /** Sello sobre la foto: el personaje de la marca, sin alterar. */
  isotipo: isotipoRojo,
  since: "Est. 1988",
  texture: texturaCrimson,
  /**
   * Íconos que flotan alrededor de la foto. `depth` controla cuánto siguen al cursor.
   * Al tocarlos abren una tarjeta (`reveal`). El copy es una propuesta según la guía de voz:
   * validarlo con el cliente (docs/brand/05-pendientes.md).
   */
  orbit: [
    {
      src: iconoTaco,
      position: "left-[-12%] top-[16%]",
      size: "size-16 sm:size-20",
      depth: 28,
      reveal: {
        name: "Taco",
        kicker: "El clásico",
        lettering: { src: fraseBreakfastTaco, alt: "Home of the breakfast taco" },
        text: "Nuestro corazón: el taquito de desayuno, hecho en casa para empezar bien el día.",
        cta: { label: "Ver el menú", href: "/menu" },
      },
    },
    {
      src: iconoAguacate,
      position: "right-[-8%] top-[6%]",
      size: "size-14 sm:size-16",
      depth: -22,
      reveal: {
        name: "Aguacate",
        kicker: "Lo fresco",
        lettering: { src: fraseHomeMade, alt: "Home made, good food" },
        text: "Lo sencillo, bien hecho. Sabores que se sienten caseros en cada bocado.",
        cta: { label: "Ver el menú", href: "/menu" },
      },
    },
    {
      src: iconoHuevo,
      position: "right-[-12%] top-[48%]",
      size: "size-12 sm:size-16",
      depth: 18,
      reveal: {
        name: "Huevo",
        kicker: "El amanecer",
        lettering: { src: fraseHaveAGreatDia, alt: "Have a great día" },
        text: "Cada mañana empieza en el sartén. Un buen desayuno es el inicio de un buen día.",
        cta: { label: "Ver el menú", href: "/menu" },
      },
    },
    {
      src: iconoChile,
      position: "bottom-[-4%] right-[8%]",
      size: "size-14 sm:size-[4.5rem]",
      depth: -30,
      reveal: {
        name: "Chile",
        kicker: "La sazón",
        lettering: { src: fraseMadeWithCarino, alt: "Made with cariño" },
        text: "El toque Tex-Mex que nos hace sentir en casa, puesto siempre con cariño.",
        cta: { label: "Ver el menú", href: "/menu" },
      },
    },
    {
      src: iconoLimon,
      position: "left-[-9%] top-[52%]",
      size: "size-11 sm:size-12",
      depth: -16,
      reveal: {
        name: "Limón",
        kicker: "El toque final",
        lettering: { src: fraseTheHomemadeWay, alt: "The homemade way" },
        text: "Un chorrito de limón y listo: así se sirve, the homemade way.",
        cta: { label: "Ver el menú", href: "/menu" },
      },
    },
  ] satisfies readonly OrbitIcon[],
  /** Lo que abre el sello del personaje (abajo a la izquierda de la foto). */
  sealReveal: {
    name: "Sunrise Taquitos",
    kicker: "Est. 1988",
    lettering: { src: fraseFromOurCocina, alt: "From our cocina to your familia" },
    text: "Más de 35 años sirviendo con fe, familia y cariño, un amanecer a la vez.",
    cta: { label: "Nuestra historia", href: "#story" },
  } satisfies OrbitReveal,
};

export interface OrbitReveal {
  readonly name: string;
  readonly kicker: string;
  readonly lettering: Lettering;
  readonly text: string;
  readonly cta: { readonly label: string; readonly href: string };
}

export interface OrbitIcon {
  readonly src: StaticImageData;
  readonly position: string;
  readonly size: string;
  readonly depth: number;
  readonly reveal: OrbitReveal;
}

export interface SequenceChapter {
  readonly title: string;
  readonly accent: string;
  readonly nav: string;
  readonly icon: StaticImageData;
  readonly text: string;
  readonly lettering?: Lettering;
}

/**
 * Secuencia 3D que avanza con el scroll. Los frames se renderizan en Blender
 * (docs/referencias/secuencia-huevo.blend): ver docs/referencias/secuencia-scroll.md.
 */
export const sequence = {
  eyebrow: "The homemade way",
  alt: "Un huevo se parte en el aire y cae a un sartén, donde termina como huevo estrellado",
  frames: {
    /** Carpeta en `public/`. Cada tamaño tiene `count` archivos: 001.webp, 002.webp… */
    base: "/secuencias/huevo",
    count: 144,
    sets: {
      /** Cuadro completo, para la composición apaisada. */
      lg: { dir: "lg", width: 1600, height: 900 },
      /** Recorte central, para la composición apilada (móvil). */
      sm: { dir: "sm", width: 800, height: 720 },
    },
  },
  /** Texto de la pista para empezar a hacer scroll. */
  hint: "Desliza",
  /**
   * `accent` es la palabra del título que va en rojo; `nav`, el nombre corto en la barra de capítulos.
   * El último capítulo cierra con el lettering de la marca.
   */
  chapters: [
    {
      title: "Crack the huevo.",
      accent: "huevo.",
      nav: "Crack",
      icon: iconoHuevo,
      text: "Huevos frescos, partidos por las manos de nuestra familia Sunrise, un huevo a la vez.",
    },
    {
      title: "Directo al sartén.",
      accent: "sartén.",
      nav: "Sartén",
      icon: iconoFuego,
      text: "Sin atajos. Solo ingredientes reales y sabor casero, recién salido del sartén.",
    },
    {
      title: "Made with cariño.",
      accent: "cariño.",
      nav: "Cariño",
      icon: iconoCuchara,
      text: "Cada plato lleva el cuidado y el orgullo de la gente que hace que Sunrise se sienta como en casa.",
    },
    {
      title: "Y sale el sol.",
      accent: "sol.",
      nav: "Sol",
      icon: iconoSol,
      text: "Desayuno, almuerzo o cena, siempre hay lugar en nuestra mesa.",
      lettering: { src: fraseGoodTaquitos, alt: "Good taquitos, good days" },
    },
  ] satisfies readonly SequenceChapter[],
};

/** Personalidad de marca (docs/brand/01-concepto.md). */
export const personality = [
  { trait: "Cálida", meaning: "te recibe", icon: iconoSol },
  { trait: "Cercana", meaning: "te reconoce", icon: iconoTaza },
  { trait: "Honesta", meaning: "no exagera", icon: iconoMoler },
  { trait: "Constante", meaning: "siempre está", icon: iconoFuego },
  { trait: "Familiar", meaning: "se siente real", icon: iconoTaco },
];

export const ritual = {
  eyebrow: "El ritmo de cada día",
  title: "Made en familia, de sol a sol.",
  lead: "Buena comida. Caras conocidas. Un lugar que se siente como en casa.",
  sunIcon: iconoSol,
  moments: [
    {
      id: "amanecer",
      label: "Amanecer",
      kicker: "Desayuno",
      icon: iconoDesayuno,
      /** Posición del sol sobre el arco, en grados (0 = mediodía). */
      angle: -66,
      photo: photos.es.breakfast,
      lettering: { src: fraseBreakfastTaco, alt: "Home of the breakfast taco" },
      text: "Un comienzo de día cálido y casero, fresco y fácil de llevar para el camino.",
    },
    {
      id: "mediodia",
      label: "Mediodía",
      kicker: "Almuerzo",
      icon: iconoPlato,
      angle: -22,
      photo: photos.es.lunchTable,
      lettering: { src: fraseHomeMade, alt: "Home made, good food" },
      text: "Una pausa al mediodía. Precios justos con la rapidez que necesitas y sin perder nunca el sabor casero.",
    },
    {
      id: "atardecer",
      label: "Atardecer",
      kicker: "Cena",
      icon: iconoTenedor,
      angle: 22,
      photo: photos.es.friends,
      lettering: { src: fraseTuCasaAlwaysColor, alt: "Tu casa always" },
      text: "Reúne a todos en la mesa para una comida reconfortante, hecha para compartir.",
    },
    {
      id: "en-familia",
      label: "En familia",
      kicker: "Catering",
      icon: iconoCaja,
      angle: 66,
      photo: photos.es.cateringTray,
      lettering: { src: fraseFromOurCocina, alt: "From our cocina to your familia" },
      text: "Reuniones, equipos de trabajo y eventos: con nuestro servicio de catering, el sabor de casa llega a tu mesa para compartir.",
    },
  ],
};

export const pillars: Record<string, { lettering: Lettering; text: string; icon: StaticImageData; photo: Photo }> = {
  Fe: {
    lettering: { src: fraseHechoConFe, alt: "Hecho con fe" },
    text: "Nacimos desde la fe. Es la que nos levanta cada amanecer y nos recuerda que siempre puede venir un mejor día.",
    icon: iconoSol,
    photo: photos.es.sunrise,
  },
  Servir: {
    lettering: { src: fraseMadeWithCarino, alt: "Made with cariño" },
    text: "Servir va más allá de entregar comida: es acompañar rutinas, con manos que trabajan con cariño y trato humano.",
    icon: iconoPlato,
    photo: photos.es.dough,
  },
  Familia: {
    lettering: { src: fraseTasteLikeFamilia, alt: "Sunrise taste like familia" },
    text: "Espacios para compartir y sentirse en casa, donde cada persona es recibida como parte de la familia.",
    icon: iconoSombrero,
    photo: photos.es.familyDinner,
  },
};

export const story = {
  eyebrow: "Nuestra historia",
  title: "Nuestra receta para los buenos días",
  photos: { main: photos.es.familyTable, detail: photos.es.tortillas },
  years: "+35",
  yearsLabel: "años de trayectoria",
  manifesto: [
    "Hay algo especial en los nuevos amaneceres: volver a empezar, seguir adelante y confiar en que siempre puede venir un mejor día.",
    "Sunrise Taquitos, con más de 35 años, nace desde la fe, la familia y el cariño por servir a los demás.",
    "Esa es nuestra receta para los buenos días: comida hecha en casa, manos que trabajan con cariño y momentos compartidos alrededor de la mesa.",
    "Porque aquí, cada persona importa: quien llega, quien trabaja y quien vuelve.",
    "Creemos que servir va más allá de entregar comida. Es acompañar rutinas, reunir familias y construir comunidad, un amanecer a la vez.",
  ],
  signature: { src: fraseTuCasaAlways, alt: "Tu casa always" } satisfies Lettering,
  /** Extremos de la línea de tiempo del manifiesto ("Est. 1988"). */
  timeline: { start: "1988", end: "Hoy" },
  sunIcon: iconoSol,
  why: "Porque la comida hecha en casa tiene el poder de unir a las familias y de convertir los pequeños rituales diarios en momentos memorables.",
};

export const principles = {
  eyebrow: "Cómo lo hacemos",
  title: "Seis principios, una misma mesa",
  texture: texturaCrimson,
  items: [
    { title: "Hecho con intención", text: "Cada detalle se siente cercano, cálido y auténtico.", icon: iconoMoler },
    { title: "La familia primero", text: "Espacios pensados para compartir y sentirse en casa.", icon: iconoPlato },
    { title: "Homemade everyday", text: "La rapidez nunca pierde el sabor casero y humano.", icon: iconoFuego },
    { title: "Cercanía real", text: "Honestidad y buen trato, siempre.", icon: iconoTaza },
    { title: "Parte del día", text: "Más que comida: acompañamos rutinas.", icon: iconoSol },
    { title: "Siempre bienvenido", text: "Cada persona es recibida como parte de la familia.", icon: iconoSombrero },
  ],
};

export const closing = {
  title: { src: fraseHaveAGreatDia, alt: "Have a great día" } satisfies Lettering,
  text: "Desayuno, almuerzo o una reunión en familia: aquí siempre hay lugar para ti.",
  icons: [iconoTaco, iconoAguacate, iconoChile, iconoHuevo],
  photo: photos.es.sharedTable,
};

/** Película de la marca (alojada fuera del repo). */
/** Textos sueltos de los componentes del home (botones, etiquetas de accesibilidad, metadata). */
export const homeUi = {
  /** Descripción para buscadores del inicio (el título es el de la marca). */
  metaTitle: "Sunrise Taquitos · Tacos de desayuno en Houston y Spring, TX",
  metaDescription:
    "Good taquitos, good days. Tacos de desayuno, platillos Tex-Mex caseros y catering en Houston y Spring, TX. Hechos en familia desde 1988.",
  menuCta: "Ver el menú",
  learnMore: "Conócenos",
  close: "Cerrar",
  marquee: "Nuestra personalidad",
  ritualTabs: "Momentos del día",
  pillarsEyebrow: "Nuestros pilares",
  purposeTitle: "Lo que nos mueve",
  mission: "Misión",
  vision: "Visión",
  why: "Nuestro porqué",
  sequenceNext: (nav: string) => `Siguiente fase: ${nav}`,
  sequenceKeepScrolling: "Seguir bajando",
  sequenceChapters: "Capítulos",
  sequenceGoTo: (position: number, title: string) => `Ir al capítulo ${position}: ${title}`,
};

export const film = {
  eyebrow: "Our film",
  title: "Watch the sunrise.",
  text: "Así se ve un buen día en Sunrise Taquitos.",
  src: "https://static.spotapps.co/website_videos/Sunrise_Taquitos_Film_Vimeo720p30.mp4",
  label: "Video de Sunrise Taquitos",
  badge: iconoSol,
  lettering: { src: fraseGoodTaquitos, alt: "Good taquitos, good days" } satisfies Lettering,
};
