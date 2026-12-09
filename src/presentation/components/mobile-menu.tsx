"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import fraseTheHomemadeWay from "@brand/frases/frase-the-homemade-way-blanco.svg";
import texturaCrimson from "@brand/texturas/textura-crimson.svg";
import { isCurrent, MENU_LINK, NAV_LINKS } from "@/presentation/components/site-links";
import { telHref } from "@/presentation/format/location";

/** Teléfono de una sucursal, con su nombre para saber a cuál se llama. */
export interface PhoneLine {
  readonly name: string;
  readonly phone: string;
}

const PANEL_ID = "menu-movil";
const pad = (value: number) => String(value).padStart(2, "0");

/** Botón de tres líneas que se convierte en X (móvil y tablet). */
export function MobileMenuButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      data-menu-button
      aria-expanded={open}
      aria-controls={PANEL_ID}
      aria-label={open ? "Cerrar navegación" : "Abrir navegación"}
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
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
  phones: readonly PhoneLine[];
}) {
  const panel = useRef<HTMLDivElement>(null);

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
        <nav aria-label="Principal (móvil)">
          <ul className="border-t border-white/20">
            {NAV_LINKS.map(({ href, label }, index) => {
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

        <div className="mt-8 transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none" style={item(NAV_LINKS.length)}>
          <Link
            href={MENU_LINK.href}
            onClick={onClose}
            aria-current={pathname === MENU_LINK.href ? "page" : undefined}
            className="flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-lg font-bold text-crimson shadow-xl shadow-charcoal/30"
          >
            {MENU_LINK.label}
            <span aria-hidden>→</span>
          </Link>
          {phones.length > 0 ? (
            <div className="mt-6 text-center text-sm font-bold uppercase tracking-[0.2em] text-white/85">
              <p className="text-xs text-white/70">Llámanos</p>
              <ul className="mt-2 grid gap-2">
                {phones.map(({ name, phone }) => (
                  <li key={name}>
                    <a
                      href={telHref(phone)}
                      aria-label={`Llamar a Sunrise Taquitos ${name}: ${phone}`}
                      className="underline-offset-4 hover:underline"
                    >
                      {name} · {phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="mt-6 text-center text-sm font-bold uppercase tracking-[0.2em] text-white/85">
              Est. 1988 · Tex-Mex familiar
            </p>
          )}
        </div>

        <div className="mt-auto flex justify-center pt-10 transition-opacity duration-700 motion-reduce:transition-none" style={item(NAV_LINKS.length + 1)}>
          <Image src={fraseTheHomemadeWay} alt="The homemade way" className="h-auto w-52" />
        </div>
      </div>
    </div>
  );
}
