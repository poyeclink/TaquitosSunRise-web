import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLocale, type Locale } from "@/core/domain/shared/locale";

/**
 * Idioma de la petición, leído del segmento `[lang]` de la raíz. Solo Server Components:
 * los Client Components lo reciben por prop y las Server Actions no lo necesitan.
 * Un valor inválido responde 404.
 */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!value || !isLocale(value)) notFound();
  return value;
}
