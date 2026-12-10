import type { NextConfig } from "next";

const tailwind = ["@tailwindcss/turbopack"];
const cssModule = /\.module\.css$/;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 75 es el valor por defecto (íconos, texturas); 90 se usa en las fotos para que
    // la segunda compresión de next/image sobre los WebP no deje artefactos.
    qualities: [75, 90],
  },
  async headers() {
    return [
      {
        // Seguridad básica para todo el sitio (HSTS lo agrega Vercel en los dominios con HTTPS).
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        ],
      },
      {
        // Frames de la secuencia del inicio e imagen para compartir: no llevan hash en el nombre,
        // así que se guardan un día y se revalidan en segundo plano durante una semana.
        source: "/:dir(secuencias|og)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
  // Los slugs eran en español; ahora son iguales en inglés y en español (`/es/about`).
  async redirects() {
    return [
      { source: "/nosotros", destination: "/about", permanent: true },
      { source: "/contacto", destination: "/contact", permanent: true },
      { source: "/ubicaciones", destination: "/locations", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      // Tailwind procesa todo el CSS. Los `.module.css` necesitan su propia regla:
      // con `as: "*.css"` se convertían en CSS global y perdían el scope del módulo.
      "*.css": [
        { condition: { not: { path: cssModule } }, loaders: tailwind, as: "*.css" },
        { condition: { path: cssModule }, loaders: tailwind, as: "*.module.css" },
      ],
    },
  },
};

export default nextConfig;
