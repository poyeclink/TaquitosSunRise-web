/**
 * Copy y assets de "Nosotros" en español. La historia sale de docs/brand/06-historia-nosotros.md
 * (texto de la clienta); el resto, de docs/brand/ (concepto, voz y manifiesto).
 * Los datos del negocio (contacto, pilares, misión) llegan por props desde el perfil del
 * restaurante: si faltan, la UI muestra un TODO visible.
 * Mismo contenido (mismas claves) en `about-content.en.ts`.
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
  title: "Nosotros: Tex-Mex familiar desde 1988",
  description:
    "La historia de Sunrise Taquitos: un restaurante familiar con más de 30 años de historia, Tex-Mex casero y una mesa que sigue creciendo.",
};

/** Textos sueltos de los componentes de "Nosotros" (botones y etiquetas de accesibilidad). */
export const aboutUi = {
  menuCta: "Ver el menú",
  hoursAndMap: "Horarios y mapa",
  factsLabel: "Sunrise Taquitos en cifras",
  mission: "Misión",
  vision: "Visión",
  missionVisionLabel: "Misión y visión",
  kitchenTrackLabel: "Pasos de nuestra cocina",
  kitchenPrev: "Paso anterior",
  kitchenNext: "Paso siguiente",
  kitchenHint: "Sigue bajando",
  visitUs: "Visítanos",
  address: "Dirección",
  hours: "Horario",
  phone: "Teléfono",
};

export const aboutHero = {
  eyebrow: "Nosotros · Est. 1988",
  title: "Una caja roja.",
  titleAccent: "Una historia que sigue creciendo.",
  lettering: { src: fraseFromOurCocinaBlanco, alt: "From our cocina to your familia" } satisfies Lettering,
  lead: "Inicios humildes, generaciones de recuerdos, fe en medio de los cambios y una mesa que sigue creciendo.",
  /** Lleva a la sección de la historia (`#story`). */
  cta: "Nuestra historia",
  photo: photos.es.interior,
  years: "+35",
  yearsLabel: "años de trayectoria",
  sunIcon: iconoSol,
  /** Íconos que flotan alrededor del sello y siguen al cursor (`depth` = cuánto se mueven). */
  floaters: [
    { src: iconoTaco, position: "left-[2%] top-[12%]", size: "size-16", depth: 22 },
    { src: iconoAguacate, position: "right-[0%] top-[4%]", size: "size-14", depth: -18 },
    { src: iconoChile, position: "bottom-[6%] left-[8%]", size: "size-14", depth: -26 },
    { src: iconoHuevo, position: "bottom-[2%] right-[10%]", size: "size-[4.5rem]", depth: 16 },
  ],
};

/** Cinta de texto gigante que se desplaza con el scroll (decorativa). */
export const band = {
  /** La primera fila se completa con los pilares del perfil. */
  second: ["The homemade way", "Est. 1988", "Tu casa always"],
  icon: iconoSol,
};

/** Cifras de la franja bajo el hero. Las numéricas cuentan al entrar en pantalla. */
export const facts = {
  years: { value: 35, prefix: "+", label: "Años de trayectoria" },
  founded: { label: "Año de fundación" },
  pillars: { label: "Nuestros pilares" },
  services: { value: "Desayuno · Almuerzo · Catering", label: "Para todo el día" },
};

export interface StoryChapter {
  readonly eyebrow: string;
  readonly title: string;
  readonly text: string;
  /** Los capítulos sin foto se muestran con un diseño más sobrio. */
  readonly photo?: Photo;
}

/** La historia de la familia (docs/brand/06-historia-nosotros.md), en cinco capítulos. */
export const story = {
  eyebrow: "Nuestra historia",
  title: "Nuestro camino a Sunrise",
  chapters: [
    {
      eyebrow: "Dónde empezó",
      title: "Una caja, una familia",
      text: "En nuestra familia, una caja roja de leche nunca fue solo una caja. En las reuniones, cuando se acababan las sillas, alguien la acercaba y hacía espacio. Se convertía en mesa, en el lugar para cargar lo que importaba o en una taquería de juguete en las manos de un niño. Sin darnos cuenta, esa caja nos enseñó algo que llevaríamos toda la vida: la familia se adapta, la familia encuentra la manera y la familia siempre hace espacio para uno más.",
      photo: photos.es.familyEggs,
    },
    {
      eyebrow: "Nuestra fe",
      title: "Un camino inesperado",
      text: "Nuestro camino a Sunrise fue inesperado. El diagnóstico de autismo de nuestro primer hijo nos trajo a Houston en busca de apoyo. Cuando diagnosticaron a dos de nuestros otros hijos, lo que creíamos que sería una estancia temporal se convirtió en un nuevo capítulo. En cada cambio, nuestra fe nos recordó que Dios puede dar propósito a los caminos que nunca planeamos tomar.",
    },
    {
      eyebrow: "Más de 30 años",
      title: "Un legado que honramos",
      text: "Ese camino nos llevó a Sunrise Taquitos, un restaurante familiar con más de 30 años de historia, construido con trabajo duro, Tex-Mex casero y los sabores de El Valle. Sentimos el llamado a honrar ese legado y, al mismo tiempo, ayudarlo a crecer.",
      photo: photos.es.counterFamily,
    },
    {
      eyebrow: "Familias que creen",
      title: "Más que un equipo",
      text: "Sabíamos que no podíamos construir el siguiente capítulo solos, así que invitamos a otras familias que comparten nuestra fe y nuestros valores a sumarse al camino. Creyeron en la visión y la hicieron suya. Nuestros empleados se volvieron más que un equipo: se volvieron familia, y cada uno lleva una parte de Sunrise hacia adelante.",
    },
    {
      eyebrow: "Espacio para ti",
      title: "Una mesa para todos",
      text: "Sunrise también se ha convertido en un lugar donde nuestros hijos pueden ganar confianza y practicar sus habilidades sociales. Sabemos lo difícil que puede ser disfrutar un restaurante cuando te preocupa que juzguen a tu hijo autista. Aquí, las familias pueden respirar, compartir una comida y saber que hay lugar para ellas, tal como son.",
      photo: photos.es.kidTaco,
    },
  ] satisfies readonly StoryChapter[],
  /** La caja roja como corazón de Sunrise: cita grande tras los capítulos. */
  statement: "Hoy, la caja roja representa el corazón de Sunrise: inicios humildes, generaciones de recuerdos, fe en medio de los cambios y una mesa que sigue creciendo.",
  /** Ícono de los capítulos sin foto. */
  crateIcon: iconoCaja,
};

export const purpose = {
  eyebrow: "Quiénes somos",
  title: "El ritual del día, hecho en familia",
  lead: "No es solo el inicio del día › es el ritmo completo.",
  /** What · Why · How (docs/brand/01-concepto.md). */
  items: [
    {
      label: "Qué hacemos",
      text: "Somos una marca Tex-Mex familiar, construida desde la cercanía, la constancia y la comida hecha con cariño.",
      icon: iconoTaco,
      photo: photos.es.fajitaTaco,
      tags: ["Tex-Mex", "Familiar", "Hecho con cariño"],
    },
    {
      label: "Por qué",
      text: "Porque la comida hecha en casa tiene el poder de unir a las familias y de convertir los pequeños rituales diarios en momentos memorables.",
      icon: iconoSol,
      photo: photos.es.familyKid,
      tags: ["Unir a las familias", "Rituales diarios"],
    },
    {
      label: "Cómo",
      text: "Con experiencias cercanas y consistentes que acompañan el ritmo del día: rapidez, comida casera y trato humano.",
      icon: iconoCuchara,
      photo: photos.es.masaHusk,
      tags: ["Rapidez", "Comida casera", "Trato humano"],
    },
  ],
  /** Íconos de misión y visión (en ese orden). */
  statementIcons: [iconoPlato, iconoSol],
};

export interface KitchenStep {
  readonly title: string;
  readonly text: string;
  readonly icon: StaticImageData;
  readonly photo: Photo;
}

export const kitchen = {
  eyebrow: "Detrás del comal",
  title: "Así se hace, the homemade way",
  lettering: { src: fraseTheHomemadeWay, alt: "The homemade way" } satisfies Lettering,
  steps: [
    {
      title: "Manos en la masa",
      text: "Así empiezan nuestras tortillas: con las manos, como se hace en casa.",
      icon: iconoMoler,
      photo: photos.es.dough,
    },
    {
      title: "Directo al comal",
      text: "Del comal a tu plato, calientitas y con su sabor de siempre.",
      icon: iconoFuego,
      photo: photos.es.tortillas,
    },
    {
      title: "Sazón casera",
      text: "Guisos hechos sin atajos, con la paciencia que pide la buena comida.",
      icon: iconoCuchara,
      photo: photos.es.filling,
    },
    {
      title: "Al momento",
      text: "Huevos al sartén para quienes empiezan su día muy temprano.",
      icon: iconoHuevo,
      photo: photos.es.eggs,
    },
    {
      title: "Servido con cariño",
      text: "Y al final, lo más importante: llevarlo a tu mesa con buen trato.",
      icon: iconoPlato,
      photo: photos.es.breakfastPlate,
    },
  ] satisfies readonly KitchenStep[],
};

export const community = {
  eyebrow: "Nuestra comunidad",
  title: "Aquí, cada persona importa",
  texture: texturaCrimson,
  people: [
    {
      title: "Quien llega",
      text: "Te recibimos como parte de la familia desde la primera visita.",
      icon: iconoSombrero,
      photo: photos.es.friends,
    },
    {
      title: "Quien trabaja",
      text: "Manos que trabajan con cariño, con honestidad y buen trato.",
      icon: iconoMoler,
      photo: photos.es.kneading,
    },
    {
      title: "Quien vuelve",
      text: "Para quienes nos hacen parte de su rutina: aquí siempre está tu lugar.",
      icon: iconoTaza,
      photo: photos.es.regulars,
    },
  ],
  early: {
    title: "Para quienes empiezan temprano",
    text: "Acompañamos a la gente que mueve el día desde muy temprano, y a las familias que se reúnen alrededor de la mesa.",
    icon: iconoDesayuno,
    /** Público principal (docs/brand/01-concepto.md). */
    groups: ["Trabajadores de la construcción", "Jardineros", "Niñeras", "Personal médico", "Familias"],
  },
};

export const aboutClosing = {
  lettering: { src: fraseTuCasaAlways, alt: "Tu casa always" } satisfies Lettering,
  text: "Ven por las tortillas de harina esponjositas y los clásicos caseros. Quédate porque aquí eres familia.",
  photo: photos.es.aerial,
  icon: iconoCaja,
};
