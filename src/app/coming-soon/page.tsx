import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: { absolute: "Sunrise Taquitos · Coming soon" },
};

/**
 * Portada "Coming Soon". Vive fuera de `(site)` para no mostrar header ni footer.
 * No se enlaza desde ningún lado: `src/proxy.ts` reescribe aquí todas las rutas del dominio propio
 * mientras `COMING_SOON=true`. En `*.vercel.app` el sitio completo sigue visible.
 */
export default function ComingSoonPage() {
  return (
    <main className="grid min-h-dvh flex-1 place-items-center bg-crimson">
      <Image
        src="/coming-soon-cover.svg"
        alt="Sunrise Taquitos, próximamente. Good taquitos, good days. Est. 1988."
        width={1600}
        height={900}
        priority
        className="h-auto max-h-dvh w-full object-contain"
      />
    </main>
  );
}
