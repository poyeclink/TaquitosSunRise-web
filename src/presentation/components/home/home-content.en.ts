/**
 * Copy and assets for home. All text comes from docs/brand/ (concept, voice, manifesto).
 * Never add business data here (prices, hours, addresses): those come from the client.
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
import iconoCactus from "@brand/iconos/icono-cactus.svg";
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
  eyebrow: "Est. 1988 · Family Tex-Mex",
  title: { src: fraseGoodTaquitosBlanco, alt: "Good taquitos, good days" } satisfies Lettering,
  lead: "From breakfast to dinner, we serve homemade Tex-Mex with Grandma's recipes, a little cariño, and room for one more at the table. Sunrise is more than a time of day — it's the warm welcome and feel-good food we bring to every meal.",
  tagline: "The homemade way.",
  /** What the brand offers (docs/brand/01-concepto.md). */
  services: ["Breakfast", "Lunch", "Dinner", "Catering"],
  photo: photos.en.tacos,
  /** Sello sobre la foto: el personaje de la marca, sin alterar. */
  isotipo: isotipoRojo,
  since: "Est. 1988",
  texture: texturaCrimson,
  /**
   * Icons floating around the photo. `depth` controls how much they follow the cursor.
   * Touching them opens a card (`reveal`). Copy is a proposal per voice guide:
   * validate with client (docs/brand/05-pendientes.md).
   */
  orbit: [
    {
      src: iconoTaco,
      position: "left-[-12%] top-[16%]",
      size: "size-16 sm:size-20",
      depth: 28,
      reveal: {
        name: "Taco",
        kicker: "The classic",
        lettering: { src: fraseBreakfastTaco, alt: "Home of the breakfast taco" },
        text: "Our heart: the breakfast taco, made at home to start your day right.",
        cta: { label: "See the menu", href: "/menu" },
      },
    },
    {
      src: iconoAguacate,
      position: "right-[-8%] top-[6%]",
      size: "size-14 sm:size-16",
      depth: -22,
      reveal: {
        name: "Aguacate",
        kicker: "The fresh",
        lettering: { src: fraseHomeMade, alt: "Home made, good food" },
        text: "Simple, well done. Flavors that feel homemade in every bite.",
        cta: { label: "See the menu", href: "/menu" },
      },
    },
    {
      src: iconoHuevo,
      position: "right-[-12%] top-[48%]",
      size: "size-12 sm:size-16",
      depth: 18,
      reveal: {
        name: "Huevo",
        kicker: "The sunrise",
        lettering: { src: fraseHaveAGreatDia, alt: "Have a great día" },
        text: "Every morning starts in the pan. A good breakfast is the start of a good day.",
        cta: { label: "See the menu", href: "/menu" },
      },
    },
    {
      src: iconoChile,
      position: "bottom-[-4%] right-[8%]",
      size: "size-14 sm:size-[4.5rem]",
      depth: -30,
      reveal: {
        name: "Chile",
        kicker: "The flavor",
        lettering: { src: fraseMadeWithCarino, alt: "Made with cariño" },
        text: "The Tex-Mex touch that makes us feel at home, always made with cariño.",
        cta: { label: "See the menu", href: "/menu" },
      },
    },
    {
      src: iconoLimon,
      position: "left-[-9%] top-[52%]",
      size: "size-11 sm:size-12",
      depth: -16,
      reveal: {
        name: "Limón",
        kicker: "The final touch",
        lettering: { src: fraseTheHomemadeWay, alt: "The homemade way" },
        text: "A squeeze of lime and done: that's how it's served, the homemade way.",
        cta: { label: "See the menu", href: "/menu" },
      },
    },
  ] satisfies readonly OrbitIcon[],
  /** What opens when you click the character seal (bottom left of photo). */
  sealReveal: {
    name: "Sunrise Taquitos",
    kicker: "Est. 1988",
    lettering: { src: fraseFromOurCocina, alt: "From our cocina to your familia" },
    text: "More than 35 years serving with fe, familia, and cariño, one sunrise at a time.",
    cta: { label: "Our story", href: "#story" },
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
 * 3D sequence that advances with scroll. Frames are rendered in Blender
 * (docs/referencias/secuencia-huevo.blend): see docs/referencias/secuencia-scroll.md.
 */
export const sequence = {
  eyebrow: "The homemade way",
  alt: "An egg cracks in the air and falls into a pan, where it finishes as a fried egg",
  frames: {
    /** Folder in `public/`. Each size has `count` files: 001.webp, 002.webp… */
    base: "/secuencias/huevo",
    count: 144,
    sets: {
      /** Full frame for landscape layout. */
      lg: { dir: "lg", width: 1600, height: 900 },
      /** Center crop for stacked layout (mobile). */
      sm: { dir: "sm", width: 800, height: 720 },
    },
  },
  /** Hint text to start scrolling. */
  hint: "Scroll",
  /**
   * `accent` is the title word in red; `nav` is the short name in the chapter bar.
   * Last chapter closes with the brand lettering.
   */
  chapters: [
    {
      title: "Crack the huevo.",
      accent: "huevo.",
      nav: "Crack",
      icon: iconoHuevo,
      text: "Fresh eggs, cracked by the hands of our Sunrise family, one huevo at a time.",
    },
    {
      title: "Straight to the pan.",
      accent: "pan.",
      nav: "Pan",
      icon: iconoFuego,
      text: "No shortcuts. Just real ingredients and homemade flavor, hot off the pan.",
    },
    {
      title: "Made with cariño.",
      accent: "cariño.",
      nav: "Cariño",
      icon: iconoCuchara,
      text: "Every plate carries the care and pride of the people who make Sunrise feel like home.",
    },
    {
      title: "And the sun rises.",
      accent: "sun.",
      nav: "Sun",
      icon: iconoSol,
      text: "Breakfast, lunch, or dinner, there's always room at our table.",
      lettering: { src: fraseGoodTaquitos, alt: "Good taquitos, good days" },
    },
  ] satisfies readonly SequenceChapter[],
};

/** Brand personality (docs/brand/01-concepto.md). */
export const personality = [
  { trait: "Warm", meaning: "welcomes you", icon: iconoSol },
  { trait: "Close", meaning: "knows you", icon: iconoTaza },
  { trait: "Honest", meaning: "doesn't exaggerate", icon: iconoMoler },
  { trait: "Steady", meaning: "always here", icon: iconoFuego },
  { trait: "Familiar", meaning: "feels real", icon: iconoTaco },
];

export const ritual = {
  eyebrow: "The rhythm of every day",
  title: "Made en familia, from sunup to sundown.",
  lead: "Good food. Familiar faces. A place that feels like home.",
  sunIcon: iconoSol,
  moments: [
    {
      id: "amanecer",
      label: "Sunrise",
      kicker: "Breakfast",
      icon: iconoDesayuno,
      /** Sun position on the arc, in degrees (0 = noon). */
      angle: -66,
      photo: photos.en.ritualBreakfast,
      lettering: { src: fraseBreakfastTaco, alt: "Home of the breakfast taco" },
      text: "A warm, homemade start to your day, fresh and easy to grab on the go.",
    },
    {
      id: "mediodia",
      label: "Noon",
      kicker: "Lunch",
      icon: iconoPlato,
      angle: -22,
      photo: photos.en.ritualLunch,
      lettering: { src: fraseHomeMade, alt: "Home made, good food" },
      text: "A midday break. Prices that feel right with the speed you need and never losing the homemade flavor.",
    },
    {
      id: "atardecer",
      label: "Sunset",
      kicker: "Dinner",
      icon: iconoTenedor,
      angle: 22,
      photo: photos.en.ritualDinner,
      lettering: { src: fraseTuCasaAlwaysColor, alt: "Tu casa always" },
      text: "Bring everyone to the table for a comforting meal, made to share.",
    },
    {
      id: "en-familia",
      label: "As familia",
      kicker: "Catering",
      icon: iconoCaja,
      angle: 66,
      photo: photos.en.cateringTray,
      lettering: { src: fraseFromOurCocina, alt: "From our cocina to your familia" },
      text: "Pull up the red crate. We’ll bring the homemade Tex-Mex that gets everyone around the table.",
    },
  ],
};

export const pillars: Record<string, { lettering: Lettering; text: string; icon: StaticImageData; photo: Photo }> = {
  Faith: {
    lettering: { src: fraseHechoConFe, alt: "Hecho con fe" },
    text: "Our faith is at the heart of our family and the way we begin each day—with gratitude, hope, and trust in God.",
    icon: iconoSol,
    photo: photos.en.faithFatherSon,
  },
  Service: {
    lettering: { src: fraseMadeWithCarino, alt: "Made with cariño" },
    text: "We believe care shows in the little things: the hands that make your food, the welcome you receive, and the way we look after one another.",
    icon: iconoPlato,
    photo: photos.en.dough,
  },
  Familia: {
    lettering: { src: fraseTasteLikeFamilia, alt: "Sunrise taste like familia" },
    text: "Sunrise started with family, and we want everyone who walks in to feel there’s a place for them at our table.",
    icon: iconoSombrero,
    photo: photos.en.familyDinner,
  },
};

export const story = {
  eyebrow: "Our story",
  title: "Our Recipe for Good Days",
  photos: { main: photos.en.storyCook, detail: photos.en.tortillas },
  years: "+35",
  yearsLabel: "years of history",
  manifesto: [
    "Some stories begin with a grand plan. Ours begins with a red milk crate and the belief that every sunrise can change the direction of a life. One taught us to make room; the other taught us to begin again.",
    "Since 1988, Sunrise Taquitos has been rooted in faith, familia, and the homemade flavors of El Valle. Like the red crate at a family gathering—used as a seat when the chairs ran out, a table when one was needed, or a tiendita in a child’s imagination—Sunrise has always been about adapting, serving, and making room for one more.",
    "Our family found Sunrise after our children’s autism diagnoses rerouted our lives. Here, we discovered more than a restaurant: a place where our children could grow, our employees became family, and others could feel welcomed exactly as they are.",
    "As Sunrise grew, we invited other families who shared our faith and values to join the journey. Together, we continue a story built by many hands and carried from one generation to the next.",
    "That is our recipe for good days: homemade food, people who serve with cariño, and moments that bring us back around the table.",
    "Because at Sunrise, every person matters—the one who arrives, the one who serves, and the one who keeps coming back.",
    "One table. Many stories. A new sunrise every day.",
  ],
  signature: { src: fraseTuCasaAlways, alt: "Tu casa always" } satisfies Lettering,
  /** Endpoints of the manifesto timeline ("Est. 1988"). */
  timeline: { start: "1988", end: "Today" },
  sunIcon: iconoSol,
  whyHeadline: "To make room for one more.",
  why: "We believe a restaurant can do more than serve food. It can make people feel seen, welcomed, and part of a family. The red crate reminds us to adapt, share what we have, and always create space for someone else at the table.",
};

export const principles = {
  eyebrow: "How we do it",
  title: "Seven principles, one growing table",
  texture: texturaCrimson,
  items: [
    { title: "Fe guides us", text: "Every new beginning is built with gratitude, purpose, and trust in God.", icon: iconoSol },
    { title: "Familia first", text: "Our guests, employees, and partner families are all part of the table we’re building together.", icon: iconoPlato },
    { title: "Homemade, every day", text: "Real hands crack every egg, prepare every tortilla, and bring every Sunrise recipe to life.", icon: iconoFuego },
    { title: "Serve with cariño", text: "We care about the person behind every order—their routine, their family, and how we make them feel.", icon: iconoCuchara },
    { title: "Part of your day", text: "From the first breakfast taco to lunch, dinner, and family celebrations, Sunrise is here for the everyday moments.", icon: iconoTaza },
    { title: "Make room for one more", text: "Inspired by the red crate, we adapt and create space so every family feels welcomed, understood, and at ease.", icon: iconoCaja },
    { title: "Grow together", text: "We create opportunities, strengthen our community, and carry the Sunrise story into the next generation.", icon: iconoCactus },
  ],
};

export const closing = {
  title: { src: fraseHaveAGreatDia, alt: "Have a great día" } satisfies Lettering,
  text: "Whether you’re stopping in for breakfast, taking a lunch break, or gathering for dinner, we’ll save you a seat.",
  icons: [iconoTaco, iconoAguacate, iconoChile, iconoHuevo],
  photo: photos.en.sharedTable,
};

/** Brand film (hosted outside the repo). */
/** Misc text from home components (buttons, accessibility labels, metadata). */
export const homeUi = {
  /** Description for search engines on home (title is the brand name). */
  metaTitle: "Sunrise Taquitos · Breakfast Tacos in Houston & Spring, TX",
  metaDescription:
    "Good taquitos, good days. Homemade Tex-Mex breakfast tacos, plates, and catering in Houston and Spring, TX. Made en familia since 1988.",
  menuCta: "See the menu",
  learnMore: "Learn about us",
  close: "Close",
  marquee: "Our personality",
  ritualTabs: "Moments of the day",
  pillarsEyebrow: "The Heart of Sunrise",
  purposeTitle: "What moves us",
  mission: "Our Mission",
  vision: "Our Vision",
  why: "Our Why",
  sequenceNext: (nav: string) => `Next phase: ${nav}`,
  sequenceKeepScrolling: "Keep scrolling",
  sequenceChapters: "Chapters",
  sequenceGoTo: (position: number, title: string) => `Go to chapter ${position}: ${title}`,
};

export const film = {
  eyebrow: "The Sunrise Way",
  title: "Come spend a day at Sunrise.",
  text: "A little look at the people, food, and familiar moments that make it feel like home.",
  src: "https://static.spotapps.co/website_videos/Sunrise_Taquitos_Film_Vimeo720p30.mp4",
  label: "Sunrise Taquitos video",
  badge: iconoSol,
  photos: [photos.en.counterFamily, photos.en.friends, photos.en.regulars, photos.en.familyEggs, photos.en.kidTaco, photos.en.aerial],
  carousel: {
    carousel: "Sunrise video and photos",
    previous: "Previous",
    next: "Next",
    goTo: "Go to slide {position} of {total}",
  },
  lettering: { src: fraseGoodTaquitos, alt: "Good taquitos, good days" } satisfies Lettering,
};
