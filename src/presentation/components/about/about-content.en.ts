/**
 * Copy and assets for "About". Story comes from docs/brand/06-historia-nosotros.md
 * (client text); rest from docs/brand/ (concept, voice, manifesto).
 * Business data (contact, pillars, mission) come via props from restaurant profile:
 * if missing, UI shows visible TODO.
 * Same keys in both `about-content.en.ts` and `about-content.es.ts`.
 */
import type { StaticImageData } from "next/image";
import type { Lettering } from "@/presentation/components/home/home-content";
import { photos, type Photo } from "@/presentation/media/photos";

import fraseFromOurCocinaBlanco from "@brand/frases/frase-from-our-cocina-blanco.svg";
import fraseTheHomemadeWay from "@brand/frases/frase-the-homemade-way-full-color.svg";
import fraseTuCasaAlways from "@brand/frases/frase-tu-casa-always-rojo.svg";

import iconoAguacate from "@brand/iconos/icono-aguacate.svg";
import iconoCaja from "@brand/iconos/icono-caja.svg";
import iconoChile from "@brand/iconos/icono-chile.svg";
import iconoCuchara from "@brand/iconos/icono-cuchara.svg";
import iconoDesayuno from "@brand/iconos/icono-desayuno.svg";
import iconoFuego from "@brand/iconos/icono-fuego.svg";
import iconoHuevo from "@brand/iconos/icono-huevo.svg";
import iconoMoler from "@brand/iconos/icono-moler.svg";
import iconoPlato from "@brand/iconos/icono-plato.svg";
import iconoSol from "@brand/iconos/icono-sol.svg";
import iconoSombrero from "@brand/iconos/icono-sombrero.svg";
import iconoTaco from "@brand/iconos/icono-taco.svg";
import iconoTaza from "@brand/iconos/icono-taza.svg";

import texturaCrimson from "@brand/texturas/textura-crimson.svg";

/** Metadata de la página (título, con la plantilla "· Sunrise Taquitos", y descripción). */
export const aboutMeta = {
  title: "About Us: Family Tex-Mex Since 1988",
  description:
    "The story of Sunrise Taquitos: a family restaurant with more than 30 years of history, homemade Tex-Mex, and a table that keeps growing.",
};

/** Misc text for About components (buttons and accessibility labels). */
export const aboutUi = {
  hoursAndMap: "Hours and map",
  menuCta: "See the menu",
  factsLabel: "Sunrise Taquitos by the numbers",
  mission: "Mission",
  vision: "Vision",
  missionVisionLabel: "Mission and vision",
  kitchenTrackLabel: "Steps of our cocina",
  kitchenPrev: "Previous step",
  kitchenNext: "Next step",
  kitchenHint: "Keep scrolling",
  visitUs: "Visit us",
  address: "Address",
  hours: "Hours",
  phone: "Phone",
};

export const aboutHero = {
  eyebrow: "About us · Est. 1988",
  title: "A Red Crate.",
  titleAccent: "A Story Still Growing.",
  lettering: { src: fraseFromOurCocinaBlanco, alt: "From our cocina to your familia" } satisfies Lettering,
  lead: "Humble beginnings, generations of memories, faith through change, and a table that keeps growing.",
  /** Links to story section (`#story`). */
  cta: "Our story",
  photo: photos.en.interior,
  years: "+35",
  yearsLabel: "years of history",
  sunIcon: iconoSol,
  /** Icons floating around the seal that follow the cursor (`depth` = movement intensity). */
  floaters: [
    { src: iconoTaco, position: "left-[2%] top-[12%]", size: "size-16", depth: 22 },
    { src: iconoAguacate, position: "right-[0%] top-[4%]", size: "size-14", depth: -18 },
    { src: iconoChile, position: "bottom-[6%] left-[8%]", size: "size-14", depth: -26 },
    { src: iconoHuevo, position: "bottom-[2%] right-[10%]", size: "size-[4.5rem]", depth: 16 },
  ],
};

/** Giant scrolling text ribbon (decorative). */
export const band = {
  /** First row is completed with pillars from profile. */
  second: ["The homemade way", "Est. 1988", "Tu casa always"],
  icon: iconoSol,
};

/** Stats strip under hero. Numbers animate when entering viewport. */
export const facts = {
  years: { value: 35, prefix: "+", label: "Years of history" },
  founded: { label: "Year founded" },
  pillars: { label: "Our pillars" },
  services: { value: "Breakfast · Lunch · Catering", label: "All day long" },
};

export interface StoryChapter {
  readonly eyebrow: string;
  readonly title: string;
  readonly text: string;
  /** Chapters without photo display in a more understated design. */
  readonly photo?: Photo;
}

/** La historia de la familia (docs/brand/06-historia-nosotros.md), en cinco capítulos. */
export const story = {
  eyebrow: "Our story",
  title: "Our path to Sunrise",
  chapters: [
    {
      eyebrow: "Where it started",
      title: "One Crate, One Family",
      text: "In our family, a red milk crate was never just a crate. At reunions, when the chairs ran out, someone pulled it close and made room. It became a table, a place to carry what mattered, or a pretend taquería in the hands of a child. Without realizing it, the crate taught us something we would carry through life: family adapts, family finds a way, and family always makes room for one more.",
      photo: photos.en.familyEggs,
    },
    {
      eyebrow: "Our faith",
      title: "An Unexpected Path",
      text: "Our path to Sunrise was unexpected. Our first son's autism diagnosis brought us to Houston in search of support. After two more of our children were diagnosed, what we thought would be a temporary stay became a new chapter. Through every change, our faith reminded us that God can give purpose to the roads we never planned to take.",
    },
    {
      eyebrow: "30+ years of history",
      title: "A Legacy We Honor",
      text: "That road led us to Sunrise Taquitos—a family restaurant with more than 30 years of history, built on hard work, homemade Tex-Mex, and the flavors of El Valle. We felt called to honor that legacy while helping it grow.",
      photo: photos.en.counterFamily,
    },
    {
      eyebrow: "Families who believe",
      title: "Building More Than a Team",
      text: "We knew we couldn't build the next chapter alone, so we invited other families who share our faith and values to join the journey. They believed in the vision and made it their own. Our employees became more than a team; they became family, each carrying a part of Sunrise forward.",
    },
    {
      eyebrow: "Room for all",
      title: "A Table for Everyone",
      text: "Sunrise has also become a place where our children can build confidence and practice social skills. We understand how difficult it can be to enjoy a restaurant when you worry your autistic child may be judged. Here, families can breathe, share a meal, and know there is room for them exactly as they are.",
      photo: photos.en.kidTaco,
    },
  ] satisfies readonly StoryChapter[],
  /** La caja roja como corazón de Sunrise: cita grande tras los capítulos. */
  statement: "The red crate now represents the heart of Sunrise: humble beginnings, generations of memories, faith through change, and a table that keeps growing.",
  /** Ícono de los capítulos sin foto. */
  crateIcon: iconoCaja,
};

export const purpose = {
  eyebrow: "Who we are",
  title: "The ritual of the day, made en familia",
  lead: "It's not just the start of the day › it's the whole rhythm.",
  /** What · Why · How (docs/brand/01-concepto.md). */
  items: [
    {
      label: "What we do",
      text: "We are a family Tex-Mex brand, built on closeness, consistency, and food made with cariño.",
      icon: iconoTaco,
      photo: photos.en.fajitaTaco,
      tags: ["Tex-Mex", "Familia", "Made with cariño"],
    },
    {
      label: "Why we do it",
      text: "Because food made at home has the power to unite families and turn small daily rituals into memorable moments.",
      icon: iconoSol,
      photo: photos.en.familyKid,
      tags: ["Unite families", "Daily rituals"],
    },
    {
      label: "How we do it",
      text: "With close and consistent experiences that keep rhythm with your day: speed, homemade food, and human care.",
      icon: iconoCuchara,
      photo: photos.en.masaHusk,
      tags: ["Speed", "Homemade food", "Human care"],
    },
  ],
  /** Icons for mission and vision (in that order). */
  statementIcons: [iconoPlato, iconoSol],
};

export interface KitchenStep {
  readonly title: string;
  readonly text: string;
  readonly icon: StaticImageData;
  readonly photo: Photo;
}

export const kitchen = {
  eyebrow: "Behind the comal",
  title: "That's how it's done, the homemade way",
  lettering: { src: fraseTheHomemadeWay, alt: "The homemade way" } satisfies Lettering,
  steps: [
    {
      title: "Hands in the dough",
      text: "That's how our tortillas start: by hand, the way it's done at home.",
      icon: iconoMoler,
      photo: photos.en.dough,
    },
    {
      title: "Straight to the comal",
      text: "From comal to your plate, warm and with its familiar flavor.",
      icon: iconoFuego,
      photo: photos.en.tortillas,
    },
    {
      title: "Homemade seasoning",
      text: "Stews made without shortcuts, with the patience that good food deserves.",
      icon: iconoCuchara,
      photo: photos.en.filling,
    },
    {
      title: "Fresh to order",
      text: "Eggs in the pan for those who start their day early.",
      icon: iconoHuevo,
      photo: photos.en.eggs,
    },
    {
      title: "Served with cariño",
      text: "And finally, the most important: bringing it to your table with a warm welcome.",
      icon: iconoPlato,
      photo: photos.en.breakfastPlate,
    },
  ] satisfies readonly KitchenStep[],
};

export const community = {
  eyebrow: "Our community",
  title: "Here, each person matters",
  texture: texturaCrimson,
  people: [
    {
      title: "Who arrives",
      text: "We welcome you as part of the familia from your first visit.",
      icon: iconoSombrero,
      photo: photos.en.friends,
    },
    {
      title: "Who works",
      text: "Hands that work with cariño, with honesty and kindness.",
      icon: iconoMoler,
      photo: photos.en.kneading,
    },
    {
      title: "Who comes back",
      text: "For those who make us part of their routine: your place is always here.",
      icon: iconoTaza,
      photo: photos.en.regulars,
    },
  ],
  early: {
    title: "For those who start early",
    text: "We accompany the people who get the day moving early, and the families who gather around the table.",
    icon: iconoDesayuno,
    /** Core audience (docs/brand/01-concepto.md). */
    groups: ["Construction workers", "Gardeners", "Nannies", "Medical staff", "Families"],
  },
};

export const aboutClosing = {
  lettering: { src: fraseTuCasaAlways, alt: "Tu casa always" } satisfies Lettering,
  text: "Come for the fluffy flour tortillas and homemade classics. Stay because here, you're family.",
  photo: photos.en.aerial,
  icon: iconoCaja,
};
