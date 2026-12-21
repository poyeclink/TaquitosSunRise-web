"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import fraseTheHomemadeWay from "@brand/frases/frase-the-homemade-way-blanco.svg";
import texturaCrimson from "@brand/texturas/textura-crimson.svg";
import type { SocialLink } from "@/core/domain/restaurant/restaurant";
import type { Locale } from "@/core/domain/shared/locale";
import { LanguageSwitch } from "@/presentation/components/language-switch";
import { siteContent } from "@/presentation/components/site-content";
import { EmailLink, SocialLinks } from "@/presentation/components/social-links";
import { isCurrent, localizeLinks } from "@/presentation/components/site-links";
import { telHref } from "@/presentation/format/location";
import { localizeHref } from "@/presentation/i18n/href";

/** Teléfono de una sucursal, con su nombre para saber a cuál se llama. */
export interface PhoneLine {
  readonly name: string;
  readonly phone: string;
}

const PANEL_ID = "menu-movil";
const pad = (value: number) => String(value).padStart(2, "0");

/** Botón de tres líneas que se convierte en X (móvil y tablet). */
export function MobileMenuButton({ open, onToggle, locale }: { open: boolean; onToggle: () => void; locale: Locale }) {
  const { mobileMenu } = siteContent[locale];
  return (
    <button
      type="button"
      data-menu-button
      aria-expanded={open}
      aria-controls={PANEL_ID}
      aria-label={open ? mobileMenu.close : mobileMenu.open}
      onClick={onToggle}
      className="relative grid size-12 shrink-0 place-items-center rounded-full bg-crimson text-white shadow-lg shadow-crimson/30 transition-transform active:scale-95 lg:hidden"
    >
      {[-6, 0, 6].map((y, index) => (
        <span
          key={y}
          aria-hidden
          className="absolute h-0.5 rounded-full bg-current transition-[translate,rotate,opacity,width] duration-300 motion-reduce:transition-none"
          style={{
            width: !open && index === 1 ? "0.875rem" : "1.25rem",
            translate: `${!open && index === 1 ? "-0.1875rem" : "0"} ${open ? 0 : y}px`,
            rotate: open ? (index === 0 ? "45deg" : index === 2 ? "-45deg" : "0deg") : "0deg",
            opacity: open && index === 1 ? 0 : 1,
          }}
        />
      ))}
    </button>
  );
}

/**
 * Menú a pantalla completa: se abre como un círculo que crece desde el botón.
 * Bloquea el scroll de la página, enfoca el primer enlace, se cierra con Escape
 * (devolviendo el foco al botón) y deja el resto de la página inerte mientras está abierto.
 */
export function MobileMenuPanel({
  open,
  onClose,
  pathname,
  phones,
  socials,
  email,
  locale,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
  phones: readonly PhoneLine[];
  socials: readonly SocialLink[];
  email: string;
  locale: Locale;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const { mobileMenu, menuLink, navLinks } = siteContent[locale];
  const links = localizeLinks(locale, navLinks);
  const menuHref = localizeHref(locale, menuLink.href);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const outside = [...document.querySelectorAll<HTMLElement>("main, footer")];
    root.dataset.scrollLock = "true";
    root.style.overflow = "hidden";
    outside.forEach((el) => (el.inert = true));
    panel.current?.querySelector<HTMLAnchorElement>("a")?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      onClose();
      document.querySelector<HTMLButtonElement>("[data-menu-button]")?.focus();
    };
    // Si la pantalla crece hasta escritorio, el menú ya no aplica.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => desktop.matches && onClose();

    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      delete root.dataset.scrollLock;
      root.style.overflow = "";
      outside.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open, onClose]);

  const item = (index: number) =>
    ({
      transitionDelay: open ? `${180 + index * 60}ms` : "0ms",
      opacity: open ? 1 : 0,
      translate: open ? "0 0" : "0 1.25rem",
    }) as CSSProperties;

  return (
    <div
      ref={panel}
      id={PANEL_ID}
      inert={!open}
      className={`fixed inset-0 -z-10 overflow-y-auto bg-crimson pt-28 text-white transition-[clip-path,visibility] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:hidden ${
        open ? "visible [clip-path:circle(150%_at_calc(100%_-_2.5rem)_3rem)]" : "invisible [clip-path:circle(0_at_calc(100%_-_2.5rem)_3rem)]"
      }`}
    >
      <Image src={texturaCrimson} alt="" fill sizes="100vw" className="-z-10 object-cover" />

      <div className="mx-auto flex min-h-full max-w-6xl flex-col px-4 pb-10">
        <nav aria-label={mobileMenu.nav}>
          <ul className="border-t border-white/20">
            {links.map(({ href, label }, index) => {
              const on = isCurrent(pathname, href);
              return (
                <li
                  key={href}
                  className="border-b border-white/20 transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none"
                  style={item(index)}
                >
                  <Link
                    href={href}
                    onClick={onClose}
                    aria-current={on ? "page" : undefined}
                    className="group flex items-center gap-4 py-4 text-3xl font-bold sm:py-5 sm:text-4xl"
                  >
                    <span className="w-8 text-sm font-bold tabular-nums tracking-[0.2em] text-white/70">{pad(index + 1)}</span>
                    <span className="flex-1">{label}</span>
                    {on && <span aria-hidden className="size-2.5 rounded-full bg-aqua" />}
                    <span aria-hidden className="text-2xl transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-8 transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none" style={item(links.length)}>
          <Link
            href={menuHref}
            onClick={onClose}
            aria-current={pathname === menuHref ? "page" : undefined}
            className="flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-lg font-bold text-crimson shadow-xl shadow-charcoal/30"
          >
            {menuLink.label}
            <span aria-hidden>→</span>
          </Link>
          <div className="mt-4 flex justify-center">
            <LanguageSwitch locale={locale} size="lg" onClick={onClose} />
          </div>
          {phones.length > 0 ? (
            <div className="mt-6 text-center text-sm font-bold uppercase tracking-[0.2em] text-white/85">
              <p className="text-xs text-white/70">{mobileMenu.callUs}</p>
              <ul className="mt-2 grid gap-2">
                {phones.map(({ name, phone }) => (
                  <li key={name}>
                    <a href={telHref(phone)} aria-label={mobileMenu.callBranch(name, phone)} className="underline-offset-4 hover:underline">
                      {name} · {phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="mt-6 text-center text-sm font-bold uppercase tracking-[0.2em] text-white/85">{mobileMenu.brand}</p>
          )}
          <div className="mt-6 flex flex-col items-center gap-2">
            <SocialLinks socials={socials} locale={locale} className="justify-center" />
            <EmailLink email={email} locale={locale} />
          </div>
        </div>

        <div className="mt-auto flex justify-center pt-10 transition-opacity duration-700 motion-reduce:transition-none" style={item(links.length + 1)}>
          <Image src={fraseTheHomemadeWay} alt={mobileMenu.letteringAlt} className="h-auto w-52" />
        </div>
      </div>
    </div>
  );
}
