"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import logo from "@brand/logos/svg/logo-principal-full-color.svg";
import iconoSol from "@brand/iconos/icono-sol.svg";
import type { SocialLink } from "@/core/domain/restaurant/restaurant";
import type { Locale } from "@/core/domain/shared/locale";
import { LanguageSwitch } from "@/presentation/components/language-switch";
import { MobileMenuButton, MobileMenuPanel, type PhoneLine } from "@/presentation/components/mobile-menu";
import { Magnetic } from "@/presentation/components/motion/pointer-fx";
import { siteContent } from "@/presentation/components/site-content";
import { isCurrent, localizeLinks } from "@/presentation/components/site-links";
import { telHref } from "@/presentation/format/location";
import { localizeHref, publicPathname } from "@/presentation/i18n/href";

/** A partir de cuántos px de scroll el header se compacta y puede ocultarse. */
const COMPACT_AT = 16;
const HIDE_AFTER = 480;

/**
 * Header del sitio.
 * - Barra superior con datos de la marca (solo escritorio); al bajar se desliza fuera.
 * - Navegación con una pastilla que sigue al cursor y descansa en la página actual.
 * - Se oculta al bajar y reaparece al subir. Usa `transform` (no cambia el alto del
 *   documento, así el contenido no salta).
 * - En móvil y tablet, botón que abre el menú a pantalla completa.
 */
export function SiteHeader({
  phones,
  socials,
  email,
  locale,
}: {
  phones: readonly PhoneLine[];
  socials: readonly SocialLink[];
  email: string;
  locale: Locale;
}) {
  const pathname = publicPathname(usePathname());
  const { header, menuLink, navLinks } = siteContent[locale];
  const links = localizeLinks(locale, navLinks);
  const menuHref = localizeHref(locale, menuLink.href);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > COMPACT_AT);
        if (Math.abs(y - last) > 6) {
          setHidden(y > last && y > HIDE_AFTER);
          last = y;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const offscreen = hidden && !menuOpen && !focused;
  const position = offscreen ? "-translate-y-full" : scrolled && !menuOpen ? "lg:-translate-y-9" : "";

  return (
    <header
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      className={`sticky top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${position}`}
    >
      {/* Barra superior (escritorio): marca a la izquierda, servicios al centro, contacto a la derecha. */}
      <div className="hidden h-9 bg-charcoal text-xs font-bold uppercase tracking-[0.2em] text-white lg:block">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-6 px-4">
          <p className="flex items-center gap-2 whitespace-nowrap">
            <span className="grid size-5 place-items-center rounded-full bg-white">
              <Image src={iconoSol} alt="" className="h-auto w-3.5" />
            </span>
            {header.brand}
          </p>
          {/* Los teléfonos de cada sucursal ocupan el espacio de los servicios (no caben los tres). */}
          <div className="flex items-center gap-5 whitespace-nowrap">
            {phones.length > 0 ? (
              <p className="flex items-center gap-5">
                <span className="text-white/75">{header.callUs}</span>
                {phones.map(({ name, phone }) => (
                  <a
                    key={name}
                    href={telHref(phone)}
                    aria-label={header.callBranch(name, phone)}
                    className="flex items-center gap-2 transition-colors hover:text-aqua"
                  >
                    <span aria-hidden className="size-1.5 rounded-full bg-aqua" />
                    {name} · {phone}
                  </a>
                ))}
              </p>
            ) : (
              <>
                <p className="text-white/75">{header.services}</p>
                <Link
                  href={localizeHref(locale, "/contact#form")}
                  className="group flex items-center gap-1.5 transition-colors hover:text-aqua"
                >
                  {header.writeUs}
                  <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
              </>
            )}
            <span aria-hidden className="h-3.5 w-px bg-white/25" />
            <LanguageSwitch locale={locale} />
          </div>
        </div>
      </div>

      {/* Barra principal */}
      <div
        className={`border-b transition-[background-color,box-shadow,border-color] duration-500 ${
          scrolled || menuOpen
            ? "border-charcoal/10 bg-white/90 shadow-[0_0.75rem_2rem_-1rem] shadow-charcoal/25 backdrop-blur-md"
            : "border-transparent bg-white"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-2">
          <Link
            href={localizeHref(locale, "/")}
            aria-label={header.home}
            onClick={() => setMenuOpen(false)}
            className="group shrink-0 rounded-full"
          >
            {/* w-[4.75rem] = 76 px: por encima del mínimo de 75.6 px del logo. */}
            <Image
              src={logo}
              alt=""
              preload
              className="h-auto w-[4.75rem] transition-transform duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] group-hover:-rotate-6"
            />
          </Link>

          <DesktopNav pathname={pathname} links={links} label={header.mainNav} />

          <div className="flex items-center gap-3">
            {/* En móvil el CTA vive dentro del menú; aquí aparece desde `sm`. */}
            <div className="hidden sm:block">
            <Magnetic>
              <Link
                href={menuHref}
                aria-current={pathname === menuHref ? "page" : undefined}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-crimson px-6 py-3 font-bold text-white shadow-lg shadow-crimson/25 transition hover:shadow-xl hover:shadow-crimson/35"
              >
                <span
                  aria-hidden
                  className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 transition-[left] duration-700 ease-out group-hover:left-[120%]"
                />
                {menuLink.label}
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </Magnetic>
            </div>
            <MobileMenuButton open={menuOpen} onToggle={() => setMenuOpen((value) => !value)} locale={locale} />
          </div>
        </div>
      </div>

      {/* Fuera de la barra principal: su `backdrop-blur` rompería el `position: fixed` del panel. */}
      <MobileMenuPanel open={menuOpen} onClose={closeMenu} pathname={pathname} phones={phones} socials={socials} email={email} locale={locale} />
    </header>
  );
}

/** Lleva la pastilla bajo el enlace `index` de la lista (o la oculta si no hay). */
function placePill(list: HTMLUListElement | null, pill: HTMLSpanElement | null, index: number) {
  if (!list || !pill) return;
  const link = list.querySelectorAll<HTMLAnchorElement>("a")[index];
  pill.style.opacity = link ? "1" : "0";
  if (!link) return;
  // `offsetLeft` es relativo a la lista (los `li` no están posicionados).
  pill.style.width = `${link.offsetWidth}px`;
  pill.style.transform = `translateX(${link.offsetLeft}px)`;
}

/**
 * Navegación de escritorio: una pastilla suave se desliza bajo el enlace con el cursor
 * y vuelve a la página actual al salir. Se mueve con estilos directos (sin re-render).
 */
function DesktopNav({
  pathname,
  links,
  label,
}: {
  pathname: string;
  links: readonly { href: string; label: string }[];
  label: string;
}) {
  const list = useRef<HTMLUListElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const current = links.findIndex(({ href }) => isCurrent(pathname, href));
  const moveTo = (index: number) => placePill(list.current, pill.current, index);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const sync = () => placePill(el, pill.current, current);
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => observer.disconnect();
  }, [current]);

  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul ref={list} onPointerLeave={() => moveTo(current)} className="relative flex items-center gap-1 rounded-full bg-charcoal/[0.04] p-1.5">
        <span
          ref={pill}
          aria-hidden
          className="absolute inset-y-1.5 left-0 rounded-full bg-white opacity-0 shadow-md shadow-charcoal/15 ring-1 ring-charcoal/5 transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        />
        {links.map(({ href, label }, index) => {
          const on = index === current;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={on ? "page" : undefined}
                onPointerEnter={() => moveTo(index)}
                onFocus={() => moveTo(index)}
                className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 font-medium transition-colors duration-300 ${
                  on ? "text-crimson" : "text-charcoal hover:text-crimson"
                }`}
              >
                {/* Punto aqua: marca la página actual sin depender solo del color. */}
                <span
                  aria-hidden
                  className={`size-1.5 rounded-full bg-aqua transition-[scale,opacity] duration-300 ${on ? "" : "scale-0 opacity-0"}`}
                />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
