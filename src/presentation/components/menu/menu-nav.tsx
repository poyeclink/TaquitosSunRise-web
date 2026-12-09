"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/core/domain/shared/locale";
import { menuContent } from "@/presentation/components/menu/menu-content";
import { smoothScrollTo } from "@/presentation/components/motion/smooth-scroll";

interface NavItem {
  readonly id: string;
  readonly label: string;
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

  // El nav se pega justo debajo del header sticky, sea cual sea su alto.
  useEffect(() => {
    const nav = navRef.current;
    const header = document.querySelector("header");
    if (!nav || !header) return;
    const place = () => {
      nav.style.top = `${header.getBoundingClientRect().height}px`;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(header);
    return () => observer.disconnect();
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
      className="sticky top-[5.75rem] z-40 -mx-4 border-b border-charcoal/10 bg-white/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-white/85"
    >
      <ul ref={trackRef} className="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map(({ id, label }) => {
          const on = id === active;
          return (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                onClick={(event) => go(event, id)}
                aria-current={on ? "true" : undefined}
                className={`block rounded-full border-2 px-4 py-1.5 text-sm font-bold uppercase tracking-[0.12em] transition-colors ${
                  on ? "border-crimson bg-crimson text-white" : "border-charcoal/15 text-charcoal hover:border-crimson hover:text-crimson"
                }`}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
