import { serializeJsonLd } from "@/presentation/seo/structured-data";

/** Datos estructurados de la página (schema.org) en un `<script type="application/ld+json">`. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
