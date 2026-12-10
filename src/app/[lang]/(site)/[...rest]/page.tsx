import type { Metadata } from "next";
import { notFoundContent } from "@/presentation/components/not-found/not-found-content";
import { getLocale } from "@/presentation/i18n/locale";
import { notFound } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = notFoundContent[await getLocale()].notFoundMeta;
  return { title, description };
}

/** Cualquier URL que no sea una página del sitio muestra la 404 con header, footer e idioma. */
export default function UnknownPage(): never {
  notFound();
}
