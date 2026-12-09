/**
 * Copy and assets for Contact. Text follows docs/brand/03-voz-y-mensajes.md.
 * Business data (address, phone, hours) come via props from profile;
 * if missing, UI shows visible TODO.
 */
import type { StaticImageData } from "next/image";
import type { ContactError, ContactField, ContactTopic } from "@/core/domain/contact/contact-message";
import type { Lettering } from "@/presentation/components/home/home-content";
import { photos } from "@/presentation/media/photos";

import fraseHaveAGreatDia from "@brand/frases/frase-have-a-great-dia-full-color.svg";
import fraseTuCasaAlways from "@brand/frases/frase-tu-casa-always-rojo.svg";

import iconoAguacate from "@brand/iconos/icono-aguacate.svg";
import iconoCaja from "@brand/iconos/icono-caja.svg";
import iconoChile from "@brand/iconos/icono-chile.svg";
import iconoCuchara from "@brand/iconos/icono-cuchara.svg";
import iconoSol from "@brand/iconos/icono-sol.svg";
import iconoSombrero from "@brand/iconos/icono-sombrero.svg";
import iconoTaco from "@brand/iconos/icono-taco.svg";
import iconoTaza from "@brand/iconos/icono-taza.svg";

import isotipoBlanco from "@brand/logos/svg/isotipo-blanco.svg";
import texturaCrimson from "@brand/texturas/textura-crimson.svg";

/** Page metadata (title with "· Sunrise Taquitos" template, and description). */
export const contactMeta = {
  title: "Contact",
  description:
    "Write, call, or visit us. Questions, feedback, and catering from Sunrise Taquitos: Tex-Mex food made en familia since 1988.",
};

/** Misc text for Contact components (data labels and accessibility). */
export const contactUi = {
  writeUs: "Write us",
  quickCardsLabel: "Contact info",
  visitUs: "Visit us",
  address: "Address",
  hours: "Hours",
  phone: "Phone",
  social: "Social media",
  /** Accessible label for the pin when it opens Google Maps. */
  pinLink: (pin: string) => `${pin}: open Sunrise Taquitos on Google Maps`,
  /** Label for the honeypot field for bots (invisible to people). */
  honeypot: "Do not fill",
};

export const contactHero = {
  eyebrow: "Contact",
  title: ["Let's talk,", "like familia."],
  lead: "Have a question, a catering order, or just want to say hello? Write, call, or visit us: there's always room for you here.",
  /** "Ask us about…" + rotating word (documented brand services). */
  askPrefix: "Ask us about",
  askWords: ["breakfast", "lunch", "catering", "your next event"],
  texture: texturaCrimson,
  isotipo: isotipoBlanco,
  /** Text that rotates around the seal. */
  ring: "Write us · Call us · Visit us · ",
  floaters: [
    { src: iconoTaco, position: "left-[0%] top-[14%]", size: "size-16", depth: 22 },
    { src: iconoAguacate, position: "right-[2%] top-[2%]", size: "size-14", depth: -18 },
    { src: iconoChile, position: "bottom-[4%] right-[6%]", size: "size-16", depth: 26 },
  ],
};

export interface QuickCard {
  readonly key: "phone" | "address" | "hours";
  readonly label: string;
  readonly icon: StaticImageData;
  readonly todo: string;
}

/** Quick cards under hero. `key` indicates which profile data they show. */
export const quickCards: readonly QuickCard[] = [
  { key: "phone", label: "Call us", icon: iconoTaza, todo: "client phone" },
  { key: "address", label: "Visit us", icon: iconoSombrero, todo: "client address" },
  { key: "hours", label: "Hours", icon: iconoSol, todo: "client hours" },
];

export const formCopy = {
  eyebrow: "Write us",
  title: "Tell us what you need",
  lead: "Leave us your info and message. We're happy to help, like familia.",
  topics: [
    { value: "general", label: "General question", icon: iconoTaza },
    { value: "catering", label: "Catering", icon: iconoCaja },
    { value: "comentarios", label: "Feedback", icon: iconoCuchara },
  ] satisfies readonly { value: ContactTopic; label: string; icon: typeof iconoTaza }[],
  labels: {
    topic: "How can we help?",
    name: "Your name",
    reply: "Email or phone",
    replyHint: "So we can get back to you.",
    message: "Your message",
  },
  /** Starter phrases to begin the message with style, based on reason chosen. */
  starters: {
    general: ["Hi, I'd like to know…", "Can you help me with…?"],
    catering: ["I'd like a quote for catering for [number] people.", "The date would be [date].", "It's for a work meeting."],
    comentarios: ["I want to compliment the team for…", "I have a suggestion:"],
  } satisfies Record<ContactTopic, readonly string[]>,
  startersLabel: "Ideas to get started",
  progress: {
    icon: iconoSol,
    label: (done: number, total: number) => `${done} of ${total} ready`,
    ready: "All set to send!",
  },
  submit: "Send message",
  sending: "Sending…",
  success: {
    lettering: { src: fraseHaveAGreatDia, alt: "Have a great día" } satisfies Lettering,
    title: "Thanks for writing!",
    text: "We got your message. We'll reply through the contact method you gave us.",
    again: "Send another message",
  },
  unavailable: {
    title: "The form isn't active yet",
    text: "Your message didn't send. While we're setting it up, call or visit us and we'll be happy to help.",
    todo: "connect form to client email or CRM",
  },
};

/** Text for each validation error (codes come from domain). */
export const errorText: Record<ContactField, Partial<Record<ContactError, string>>> = {
  name: {
    required: "Tell us your name.",
    "too-short": "Your name looks too short.",
    "too-long": "Max 80 characters.",
  },
  reply: {
    required: "Leave us an email or phone so we can reply.",
    invalid: "Check the email or phone.",
  },
  topic: { required: "Pick a reason.", invalid: "Pick a reason." },
  message: {
    required: "Tell us how we can help.",
    "too-short": "Write a bit more (at least 10 characters).",
    "too-long": "Max 1000 characters.",
  },
};

export const visitCard = {
  title: "We're waiting for you",
  photo: photos.en.dining,
  lettering: { src: fraseTuCasaAlways, alt: "Tu casa always" } satisfies Lettering,
};

export const location = {
  eyebrow: "Find us",
  title: "Come by for breakfast",
  photo: photos.en.aerial,
  facade: photos.en.sunrise,
  directions: "Directions",
  /** Label for the pin marking the location in the aerial photo. */
  pin: "We're here",
  pinIcon: iconoTaco,
};

export const catering = {
  eyebrow: "Catering",
  title: "An event, meeting, or team gathering?",
  text: "With our catering service, homemade flavor comes to your table to share.",
  cta: "Build my message",
  /** Planner: draft a message (doesn't promise prices or minimums). */
  planner: {
    title: "Build your quote",
    eventLabel: "Type of event",
    events: [
      { label: "Work meeting", phrase: "a work meeting" },
      { label: "Family celebration", phrase: "a family celebration" },
      { label: "Other event", phrase: "an event" },
    ],
    guestsLabel: "People (approx.)",
    guests: { min: 5, max: 150, step: 5, initial: 25 },
    preview: "Here's how your message will look:",
    message: (phrase: string, guests: number, max: number) =>
      `Hi, I'd like a quote for catering for ${phrase} of approximately ${guests}${guests >= max ? " or more" : ""} people.`,
  },
  photo: photos.en.cateringTray,
  icon: iconoCaja,
  todo: "catering details: menu, minimum guests, and notice required",
};
