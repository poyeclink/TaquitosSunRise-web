"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LOCALES, type Locale } from "@/core/domain/shared/locale";
import { siteContent } from "@/presentation/components/site-content";
import { switchLocaleHref } from "@/presentation/i18n/href";

/** Cada idioma se nombra en su propio idioma, para que lo reconozca quien lo habla. */
const NAMES: Record<Locale, { readonly short: string; readonly name: string }> = {
  en: { short: "EN", name: "English" },
  es: { short: "ES", name: "Español" },
};

/**
 * `sm`: barra superior (carbón), el riel se pinta de carmesí del lado del español.
 * `lg`: menú móvil (carmesí), ahí el acento es aqua para que se distinga del fondo.
 */
const SIZES = {
  sm: { gap: "gap-2.5 text-xs", track: "h-[1.375rem] w-10", knob: "size-4 top-[3px] left-[3px]", move: "translate-x-[1.125rem]", on: "bg-crimson" },
  lg: { gap: "gap-4 text-base", track: "h-8 w-14", knob: "size-6 top-1 left-1", move: "translate-x-6", on: "bg-aqua" },
} as const;

/**
 * Switch de idioma de toda la vida: EN ◯ ES. La perilla está del lado del idioma actual
 * y el nombre de ese lado queda en blanco; el otro, al 80 % (contraste AA sobre carbón y carmesí).
 *
 * Con dos idiomas, todo el switch es un solo enlace a la misma página en el otro idioma
 * (no un botón): cambia la URL, así cada idioma se puede compartir e indexar. Sin cookies
 * ni detección automática. Al tocarlo, la perilla se mueve de inmediato mientras carga la página.
 */
export function LanguageSwitch({
  locale,
  size = "sm",
  className = "",
  onClick,
}: {
  locale: Locale;
  size?: keyof typeof SIZES;
  className?: string;
  onClick?: () => void;
}) {
  const pathname = usePathname();
  const [pending, setPending] = useState<Locale | null>(null);
  const { label, switchTo } = siteContent[locale].languageSwitch;
  const target = LOCALES.find((option) => option !== locale) ?? locale;
  const shown = pending ?? locale;
  const right = LOCALES.indexOf(shown) === 1;
  const [left, end] = LOCALES;
  const s = SIZES[size];

  const name = (option: Locale) => (
    <span
      aria-hidden
      className={`font-bold tracking-[0.16em] transition-colors duration-300 ${shown === option ? "text-white" : "text-white/80 group-hover/lang:text-white"}`}
    >
      {NAMES[option].short}
    </span>
  );

  return (
    <Link
      href={switchLocaleHref(pathname, target)}
      hrefLang={target}
      lang={target}
      title={`${switchTo} ${NAMES[target].name}`}
      onClick={() => {
        setPending(target);
        onClick?.();
      }}
      className={`group/lang inline-flex items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${s.gap} ${className}`}
    >
      <span className="sr-only">
        {label}: {NAMES[locale].name}. {switchTo} <span lang={target}>{NAMES[target].name}</span>
      </span>
      {name(left)}
      <span
        aria-hidden
        className={`relative shrink-0 rounded-full transition-colors duration-300 ${s.track} ${right ? s.on : "bg-white/20 group-hover/lang:bg-white/30"}`}
      >
        <span
          className={`absolute rounded-full bg-white shadow-md shadow-charcoal/30 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${s.knob} ${right ? s.move : ""}`}
        />
      </span>
      {name(end)}
    </Link>
  );
}
