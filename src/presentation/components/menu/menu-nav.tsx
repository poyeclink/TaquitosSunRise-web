"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/core/domain/shared/locale";
import { menuContent } from "@/presentation/components/menu/menu-content";
import { smoothScrollTo } from "@/presentation/components/motion/smooth-scroll";

interface NavItem {
  readonly id: string;
  readonly label: string;
  readonly icon?: StaticImageData;
}

/**
 * Chips fijos bajo el header: llevan a cada sección y marcan la que se está viendo.
 * En pantallas angostas se desplazan en horizontal.
 */
export function MenuNav({ items, locale }: { items: readonly NavItem[]; locale: Locale }) {
  const { menuCopy } = menuContent[locale];
  const navRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(items[0]?.id);

  // El nav se pega justo debajo del header sticky y lo sigue cuando el header se esconde
  // (al bajar) o se compacta (sin la barra superior): calcula dónde termina el header ya movido.
  useEffect(() => {
    const nav = navRef.current;
    const header = document.querySelector("header");
    if (!nav || !header) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const place = () => {
      const height = header.offsetHeight;
      const classes = header.className;
      const visible = classes.includes("-translate-y-full")
        ? 0
        : desktop.matches && classes.includes("lg:-translate-y-9")
          ? height - 36
          : height;
      nav.style.top = `${visible}px`;
    };
    place();
    const resize = new ResizeObserver(place);
    resize.observe(header);
    const classes = new MutationObserver(place);
    classes.observe(header, { attributes: true, attributeFilter: ["class"] });
    desktop.addEventListener("change", place);
    return () => {
      resize.disconnect();
      classes.disconnect();
      desktop.removeEventListener("change", place);
    };
  }, []);

  // Sección visible: la que cruza el tercio superior de la pantalla.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    items.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [items]);

  // Mantiene el chip activo a la vista dentro de la barra horizontal.
  useEffect(() => {
    const track = trackRef.current;
    const chip = track?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!track || !chip) return;
    track.scrollTo({ left: chip.offsetLeft - (track.clientWidth - chip.clientWidth) / 2, behavior: "smooth" });
  }, [active]);

  const go = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    event.preventDefault();
    const covered = (navRef.current?.getBoundingClientRect().bottom ?? 0) + 12;
    smoothScrollTo(section.getBoundingClientRect().top + window.scrollY - covered);
    history.replaceState(null, "", `#${id}`);
    setActive(id);
  };

  return (
    <nav
      ref={navRef}
      aria-label={menuCopy.nav}
      className="sticky top-[5.75rem] z-40 border-b transition-[top] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none border-charcoal/10 bg-white/95 shadow-[0_0.75rem_1.5rem_-1.25rem] shadow-charcoal/30 backdrop-blur supports-[backdrop-filter]:bg-white/85"
    >
      <ul
        ref={trackRef}
        className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] md:justify-center [&::-webkit-scrollbar]:hidden"
      >
        {items.map(({ id, label, icon }) => {
          const on = id === active;
          return (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                onClick={(event) => go(event, id)}
                aria-current={on ? "true" : undefined}
                className={`group flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-sm font-bold uppercase tracking-[0.12em] transition ${
                  on
                    ? "bg-crimson text-white shadow-lg shadow-crimson/30"
                    : "bg-charcoal/[0.05] text-charcoal hover:bg-crimson/10 hover:text-crimson"
                }`}
              >
                {icon && (
                  <span
                    className={`grid size-7 place-items-center rounded-full bg-white transition-transform duration-500 ${
                      on ? "rotate-0" : "group-hover:-rotate-12"
                    }`}
                  >
                    <Image src={icon} alt="" className="h-auto w-4" />
                  </span>
                )}
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
