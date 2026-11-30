"use client";

import Image from "next/image";
import iconoSol from "@brand/iconos/icono-sol.svg";
import { smoothScrollTo } from "@/presentation/components/motion/smooth-scroll";

/** "Volver arriba": el sol sube y gira al pasar el cursor. Devuelve el foco al inicio. */
export function BackToTop() {
  const onClick = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) window.scrollTo(0, 0);
    else smoothScrollTo(0);
    document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-3 rounded-full border border-white/30 py-1.5 pl-1.5 pr-5 text-sm font-bold uppercase tracking-[0.2em] transition hover:border-white hover:bg-white hover:text-crimson focus-visible:outline-white"
    >
      <span className="grid size-9 place-items-center rounded-full bg-white transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:rotate-90">
        <Image src={iconoSol} alt="" className="h-auto w-6" />
      </span>
      Volver arriba
    </button>
  );
}
