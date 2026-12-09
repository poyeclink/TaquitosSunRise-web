"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/core/domain/shared/locale";
import { siteContent } from "@/presentation/components/site-content";
import { switchLocaleHref } from "@/presentation/i18n/href";

/**
 * Enlace a la misma página en el otro idioma. Es un enlace (no un botón): cambia la URL,
 * así cada idioma se puede compartir e indexar. Sin cookies ni detección automática.
 */
export function LanguageSwitch({
  locale,
  className,
  onClick,
}: {
  locale: Locale;
  className?: string;
  onClick?: () => void;
}) {
  const pathname = usePathname();
  const { target, label } = siteContent[locale].languageSwitch;

  return (
    <Link
      href={switchLocaleHref(pathname, target)}
      hrefLang={target}
      lang={target}
      onClick={onClick}
      className={className}
    >
      {label}
    </Link>
  );
}
