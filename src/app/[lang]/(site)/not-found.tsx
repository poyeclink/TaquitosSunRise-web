import type { Metadata } from "next";
import { notFoundContent } from "@/presentation/components/not-found/not-found-content";
import { NotFoundView } from "@/presentation/components/not-found/not-found-view";
import { getLocale } from "@/presentation/i18n/locale";

/** Título y descripción propios (si no, la 404 mostraba el título del inicio). */
export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = notFoundContent[await getLocale()].notFoundMeta;
  return { title, description };
}

/**
 * 404 del sitio, dentro del layout público (header y footer) y en el idioma de la URL:
 * lo usan `notFound()` y las rutas que no existen (`[...rest]`). Next.js agrega `noindex`.
 */
export default async function NotFound() {
  return <NotFoundView locale={await getLocale()} />;
}
