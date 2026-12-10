# Arquitectura — Sunrise Taquitos Web

Next.js 16 (App Router, Turbopack, Cache Components) + TypeScript estricto + Tailwind CSS 4, organizado con **Clean Architecture**.

## Por qué

El objetivo final es que el menú y las órdenes vivan en **Toast POS**. Si la lógica del sitio depende directamente de la API de Toast, cualquier cambio en Toast (o cambiar de POS) obliga a reescribir la UI. Con capas, Toast es solo un **adaptador**: se conecta en un lugar y el resto del código no se entera.

## Capas y regla de dependencias

Las dependencias apuntan **hacia adentro**. Una capa interna nunca importa una externa.

```
app (rutas Next.js) ──► di (composition root) ──► infrastructure ──► application ──► domain
        │                                                                 ▲              ▲
        └──────────────► presentation (componentes UI) ───────────────────┴──────────────┘
```

| Capa | Carpeta | Qué contiene | Puede importar |
|---|---|---|---|
| **Domain** | `src/core/domain/` | Entidades, value objects y reglas de negocio puras (`Menu`, `Money`, `toPublicMenu`) | Nada (ni Next, ni React) |
| **Application** | `src/core/application/` | Casos de uso (`GetPublicMenu`) y **puertos** (interfaces como `MenuRepository`) | `domain` |
| **Infrastructure** | `src/infrastructure/` | Implementaciones de los puertos: repos estáticos hoy, Toast, base de datos, etc. | `domain`, `application`, Next (`use cache`, `fetch`) |
| **DI** | `src/di/container.ts` | Composition root: elige qué implementación usa cada caso de uso. Solo servidor (`server-only`) | Todo lo anterior |
| **Presentation** | `src/presentation/` | Componentes y formateadores de UI. Reciben datos por props | `domain` (tipos) |
| **App** | `src/app/` | Rutas, layouts, metadata, Route Handlers y Server Actions. Llama casos de uso desde `@/di/container` | `di`, `presentation`, `domain` |

La regla se **hace cumplir con ESLint** (`no-restricted-imports` en `eslint.config.mjs`). Si alguien importa infraestructura desde una página, o Next.js desde el dominio, `npm run lint` falla con un mensaje que explica qué hacer.

## Flujo de una petición

`/menu` → `app/[lang]/(site)/menu/page.tsx` → `getPublicMenu.execute(locale)` (de `di/container`) → `MenuRepository.getMenu()` (hoy `StaticMenuRepository`) → si el idioma no es inglés, `MenuTranslationRepository.getTranslation(locale)` + `translateMenu()` → `toPublicMenu()` aplica reglas → `<MenuView menu={…} />` renderiza.

## Estructura

```
src/
  app/
    globals.css           # Tailwind + tokens de marca
    icon.svg, apple-icon.png
    [lang]/               # `en` | `es` (ver "Idiomas (i18n)")
      layout.tsx          # html lang, fuente League Spartan, metadata global
      coming-soon/page.tsx  # portada "Coming Soon" sin header ni footer (ver "Dominios y Coming Soon")
      (site)/             # sitio público: header + footer
        page.tsx          # inicio: hero, misión, visión
        about/page.tsx    # historia de la familia, propósito, cocina y comunidad
        contact/          # formulario (Server Action en actions.ts), ubicación y catering
        menu/page.tsx
    # Próximamente: (admin)/ para el panel, api/webhooks/toast/route.ts
  proxy.ts                # decide qué ve cada dominio (Coming Soon / sitio completo)
  core/
    domain/{shared,menu,restaurant,contact}/
    application/{menu,restaurant,contact}/
  infrastructure/{menu,restaurant,contact}/
  di/container.ts
  presentation/{components,format}/
    components/motion/    # efectos compartidos: scroll suave, revelados, tilt, barra de lectura
```

Alias: `@/*` → `src/*` y `@brand/*` → `brand-assets/*`. Los logos y frases se importan directo desde `brand-assets` (sin copiarlos a `public/`), así hay una sola copia de cada archivo.

## Dominios y Coming Soon

`src/proxy.ts` (el Middleware de Next 16) lee el header `host`:

| Dominio | Qué muestra |
|---|---|
| `thesunrisetaquitos.com` y `www.` con `COMING_SOON=true` | `/coming-soon` en cualquier ruta (rewrite: la URL no cambia) |
| `thesunrisetaquitos.com` y `www.` sin `COMING_SOON` o en `false` | Sitio completo |
| `*.vercel.app` (producción y previews) | Sitio completo + `X-Robots-Tag: noindex` |

El matcher deja fuera `_next/` y cualquier archivo con extensión, así los assets cargan igual. `COMING_SOON` se cambia en Vercel → Settings → Environment Variables y requiere un redeploy para aplicarse.

## Idiomas (i18n)

Inglés por defecto; español opcional. Sin librería: `src/core/domain/shared/locale.ts` define `LOCALES`, `DEFAULT_LOCALE` e `isLocale`.

- **URLs:** el inglés no lleva prefijo (`/`, `/about`, `/menu`, `/contact`); el español lleva `/es` (`/es`, `/es/about`…). Mismos slugs en ambos. `next.config.ts` redirige (308) `/nosotros` → `/about`, `/contacto` → `/contact` y `/ubicaciones` → `/locations`. Una URL que no existe cae en `[lang]/(site)/[...rest]` y muestra la 404 con header, footer e idioma.
- **Proxy (`src/proxy.ts`):** `/en…` → 308 a la URL sin prefijo; `/es…` pasa; lo demás se reescribe a `/en…` (la URL no cambia). Con `COMING_SOON` en el dominio propio se reescribe a `/{es|en}/coming-soon`. En `*.vercel.app` toda respuesta lleva `X-Robots-Tag: noindex`.
- **Rutas:** todo vive bajo `src/app/[lang]/`. `generateStaticParams` devuelve ambos idiomas (Cache Components lo exige para parámetros raíz; `dynamicParams` no está disponible, así que un `lang` inválido responde 404 vía `getLocale()`).
- **Leer el idioma:** los Server Components llaman `getLocale()` (`src/presentation/i18n/locale.ts`, usa `next/root-params`). Los Client Components reciben `locale` por prop. `next/root-params` no funciona en Client Components ni en Server Actions (la Server Action del contacto no depende del idioma: devuelve códigos de error).
- **Enlaces:** todo enlace interno pasa por `localizeHref(locale, href)` (`src/presentation/i18n/href.ts`); `switchLocaleHref` arma el selector de idioma del header y del menú móvil. Los hrefs en los módulos de contenido van sin prefijo.
- **Textos:** un módulo por idioma junto a cada componente: `X-content.es.ts`, `X-content.en.ts` (mismas claves) y un índice `X-content.ts` con `{ en, es } satisfies Record<Locale, typeof es>`. Header, footer y menú móvil usan `components/site-content.*`. Las fotos usan `photos.en.*` / `photos.es.*` (misma imagen, `alt` distinto).
- **Agregar un texto:** escríbelo en `X-content.es.ts` y `X-content.en.ts`; el componente lo lee de `content[locale]`. Si falta una clave en un idioma, TypeScript falla.
- **Metadata:** cada página tiene `generateMetadata` con `pageMetadata()` (`presentation/i18n/metadata.ts`): canónico y `alternates.languages` (`en`, `es`, `x-default`).
- **Datos del negocio:** `GetRestaurantProfile.execute(locale)` devuelve el perfil en el idioma pedido.
- **Menú:** el menú base está en inglés (`sunrise-menu-data.ts`, como en el tablero y, después, en Toast). El español es una **capa de traducción por id** (`MenuTranslation` en `core/domain/menu/menu-translation.ts`): nombres y descripciones de categorías y platillos, grupos de opciones por id, opciones por nombre original y tamaños por etiqueta. Lo que no tenga traducción se muestra en inglés, así que un producto nuevo aparece de inmediato y se traduce cuando se pueda. Precios, ids y reglas nunca se traducen.
  - Hoy las traducciones viven en `infrastructure/menu/sunrise-menu-translations.ts` detrás del puerto `MenuTranslationRepository`. Cuando el menú venga de Toast o de un panel de administración, basta un adaptador nuevo (por ejemplo, una tabla `menu_translations(locale, item_id, name, description)`) y el cambio en `di/container.ts`; la UI no cambia.
  - Agregar un idioma: sumar el código a `LOCALES`, los módulos `*.xx.ts` de contenido y su traducción del menú.

## SEO y datos estructurados

- **Dominio y páginas indexables:** `src/presentation/seo/site.ts` (`SITE_URL`, `INDEXED_PAGES`). Una página nueva se agrega ahí para que entre al sitemap.
- **Metadata por página:** `pageMetadata()` (`src/presentation/i18n/metadata.ts`) arma título, descripción, canonical, hreflang y la tarjeta para compartir (Open Graph y X). Títulos y descripciones viven en los módulos de contenido (`*Meta`, `homeUi.metaTitle`).
- **Archivos para buscadores:** `src/app/sitemap.ts`, `src/app/robots.ts` y `src/app/manifest.ts`. El Coming Soon y la 404 llevan `noindex`.
- **Imagen para compartir:** `public/og/sunrise-taquitos.jpg` (1200 × 630, logo + foto del hero).
- **Datos estructurados (schema.org):** `src/presentation/seo/structured-data.ts`. El layout público publica la marca y cada sucursal (`Restaurant` con dirección, teléfono, horario y coordenadas); el menú publica `Menu` con platillos y precios. Si una sucursal no tiene teléfono u horario, el campo se omite: nunca se inventa.
- **Validar:** [Rich Results Test](https://search.google.com/test/rich-results) y [Schema Markup Validator](https://validator.schema.org/) con la URL publicada.

## Cómo agregar una funcionalidad

1. **Domain:** modela la entidad y sus reglas puras. Agrega tests junto al archivo (`*.test.ts`).
2. **Application:** define el puerto (interface) y el caso de uso que lo consume.
3. **Infrastructure:** implementa el puerto.
4. **DI:** conecta la implementación en `src/di/container.ts`.
5. **App / Presentation:** la ruta llama al caso de uso y pasa el resultado a un componente.

## Caché y renderizado

`cacheComponents` está activo. Hoy todas las rutas se prerenderizan como estáticas. Cuando los datos vengan de Toast:

- `'use cache'` + `cacheLife()` + `cacheTag('menu')` van **en el adaptador de infraestructura** (es una directiva de Next.js, no pertenece al core).
- Un webhook de Toast (`app/api/webhooks/toast/route.ts`) llamará a `revalidateTag('menu')` para refrescar el menú sin redeploy.
- Lo que dependa de la petición (sesión del admin, carrito) va dentro de `<Suspense>`.

Antes de usar una API de Next.js, revisa la guía en `node_modules/next/dist/docs/`: esta versión cambia bastante respecto a Next 13–15.

## Hoja de ruta de Toast POS

| Fase | Qué | Cambio en el código |
|---|---|---|
| 1 · Bases (actual) | Sitio, menú estático con los datos del cliente, perfil del restaurante | — |
| 2 · Menú desde Toast | Leer menú y precios de la API de menús de Toast | `ToastMenuRepository` + cliente HTTP con autenticación en `infrastructure/toast/`; mapeo Toast → dominio; cambio en `di/container.ts` |
| 3 · Panel de administración | Login del dueño; disponibilidad, fotos y descripciones | Grupo de rutas `(admin)`, Server Actions, nuevos casos de uso |
| 4 · Órdenes | Carrito y envío de órdenes a Toast | Entidad `Order`, puerto `OrderGateway`, adaptador de la API de órdenes de Toast |

Las credenciales van en variables de entorno (ver `.env.example`). Acceso a la API pendiente: `docs/brand/05-pendientes.md`.
