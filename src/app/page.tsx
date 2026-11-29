import Image from "next/image";

/**
 * Pantalla principal mientras el sitio está en preparación. Vive fuera de `(site)` para no mostrar
 * header ni footer. Las demás páginas siguen en `(site)`, sin enlaces desde aquí.
 */
export default function HomePage() {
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
