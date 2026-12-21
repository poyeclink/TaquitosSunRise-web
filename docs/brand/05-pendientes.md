# 05 · Pendientes y decisiones abiertas

Estos puntos se validan con el cliente o el diseñador antes de usarlos en producción.

## Licencias

- [ ] **Brownist:** uso comercial vía Creative Fabrica. Confirmar que hay licencia (en la web solo se usa dentro del logo SVG).
- [ ] **LosLana Niu Pro:** Adobe Fonts. Si se quiere en titulares web, se necesita un kit web de Adobe Fonts.
- [ ] **Fotos de stock del guideline:** el paquete no incluye 6 imágenes (Familia cocina, Obrero, Medical personal, Familia abrazo 2, Familia americana, Screenshot). Confirmar origen y licencia antes de usar fotos similares.
- [ ] **Tarjetas de los círculos del hero:** el texto de cada ingrediente (taco, aguacate, huevo, chile, limón) y del sello es una propuesta según la guía de voz (`hero.orbit` y `hero.sealReveal` en `home-content.ts`). Validarlo con el cliente.
- [ ] **Secuencia de scroll del home:** es un render 3D propio hecho en Blender (ver `docs/referencias/secuencia-scroll.md`). Validar con el cliente el copy de los capítulos y si quiere más secuencias (tortilla, taquito).
- [ ] **Imagen generada con IA:** `ChatGPT Image 20 ago 2026` está dentro de los mockups. Confirmar si se puede usar públicamente.

## Contenido del negocio (no inventar)

- [x] Sucursales, teléfonos y horarios: Spring y Copperfield, confirmados en dic 2026 con sus perfiles de pedidos en Toast, el Facebook oficial y prensa local (la de Memorial Dr. cerró en feb 2026). Viven en `LOCATIONS` de `static-restaurant-repository.ts`; cada sucursal tiene su propio teléfono y horario.
- [ ] **Teléfono de Copperfield:** el sitio usa (281) 656-8679 (Toast y listados). En la puerta del local, en las fotos de la sesión (`dsc08978`, `dji-0191`), se lee **281-656-8659**. Confirmar con el cliente cuál es el correcto.
- [ ] **Fotos por sucursal (`/ubicaciones`):** la sesión de fotos es del local de Copperfield (se ven el 8552, la suite 400 y MOD Pizza al lado). Falta una sesión de Spring (fachada e interior); mientras tanto, Spring se muestra con fotos de la cocina y un TODO visible (`branchPhotos` en `locations-content.ts`).
- [x] Coordenadas de las sucursales para el mapa: tomadas de OpenStreetMap (`coordinates` en `LOCATIONS`).
- [ ] **Sucursal Westheimer (9327 Westheimer Rd, Houston, TX 77063):** el cliente la envió en dic 2026 como enlace de Google con solo la dirección (no hay ficha de negocio). Ya está en el sitio, en el mapa y en todos los listados; faltan **teléfono y horario** (se muestran como TODO; mientras tanto no aparece en "Llámanos" ni lleva "Abierto ahora"). También faltan sus fotos (se muestra con fotos de la cocina). Confirmar si ya abrió o si se anuncia como "próximamente".
- [ ] **Enlace de Copperfield:** de los tres enlaces que mandó el cliente, el primero abre "Carmelita's Kitchen – Copperfield" (8604 Hwy 6 N, otro restaurante), no Sunrise Taquitos. El cliente confirmó (dic. 2026) que Copperfield se muda a 8604 Hwy 6 N (relocating, abre pronto); el sitio ya usa esa dirección con la insignia. Falta ajustar las coordenadas del mapa y confirmar teléfono y horario del nuevo local.
- [x] Redes sociales: Facebook (enlace que mandó la clienta en dic 2026, `facebook.com/share/18opWZNKEi/`, que lleva al perfil `profile.php?id=61597789564708`), Instagram y TikTok (`@sunrisetaquitos` en ambas), en `SOCIALS` de `static-restaurant-repository.ts`. Se muestran en el footer, el menú móvil y la página de contacto, y van en `sameAs` del JSON-LD.
- [x] Correo oficial de contacto: `homemade@thesunrisetaquitos.com` (dic 2026), en `EMAIL` de `static-restaurant-repository.ts`. Se muestra en los mismos lugares que las redes y va en el JSON-LD.
- [ ] **Actividad en redes:** Facebook no publica desde abril de 2026 e Instagram tiene 0 publicaciones (dic 2026). Por eso el sitio solo enlaza; no muestra un feed. Revisar cuando Instagram tenga contenido constante.
- [ ] **Año de fundación:** el sitio usa *Est. 1988*, pero el Houston Chronicle (feb 2026) dice que el primer Sunrise abrió en 1983 (Bellaire y Gessner) y Yelp habla de "Taquito Joe's" en 1988. Confirmar con el cliente.
- [ ] **Sitio actual del cliente:** `sunrisetaquitostx.com` responde con un certificado SSL de otro dominio (los navegadores muestran advertencia). Avisar al cliente.
- [ ] Menú y precios: hoy salen del PDF del cliente (SEP 2024) en `src/infrastructure/menu/sunrise-menu-data.ts`; el cliente confirmó que siguen vigentes por ahora. Vendrán de Toast POS.
- [x] Dominio definitivo: `https://thesunrisetaquitos.com` (confirmado por el cliente).
- [x] Idioma o idiomas del sitio: **inglés por defecto, español opcional** (decidido en dic 2026). Ver `docs/arquitectura.md`, "Idiomas (i18n)". El menú (`sunrise-menu-data.ts`) queda en un solo idioma (nombres en inglés, como en el tablero y, después, en Toast POS) hasta que se decida cómo lo maneja Toast.
- [ ] Detalles del servicio de catering (menú, mínimo de personas, anticipación): la página `/contact` muestra un TODO.
- [ ] **Formulario de contacto:** a dónde llegan los mensajes (correo, CRM o Toast). Hoy `UnconfiguredContactInbox` responde "no disponible" y la página ofrece llamar o visitar; no se pierde ningún mensaje en silencio. Al conectarlo: nuevo adaptador en `src/infrastructure/contact/`, credenciales en variables de entorno y cambio en `di/container.ts`.
- [x] **Página "Nosotros" (`/about`):** la línea de tiempo y los fundadores se reemplazaron por la historia de la clienta (`docs/brand/06-historia-nosotros.md`, texto tal cual). Nada pendiente. Ojo: las cifras "+35 años" del hero y de las cifras son anteriores a la historia, que dice "más de 30 años"; confirmar con la clienta cuál usar.
- [ ] **Traducciones al inglés:** los `*.en.ts`, los `alt` en inglés de `photos.ts`, el perfil `en` del restaurante y las descripciones del menú siguen en español como marcador (salvo la historia de "Nosotros").

## Integración con Toast POS

- [ ] Acceso a la API de Toast: credenciales del restaurante (client ID / secret, GUID) o registro como integración. Primero en sandbox.
- [ ] Confirmar qué se administra desde el sitio y qué sigue en Toast (precios, disponibilidad, fotos, descripciones).
- [ ] Alcance de órdenes en línea: pickup, delivery, catering; cómo se cobra.

## Assets

- [ ] `sello-est-1988` solo existe en blanco, negro y rojo; no hay versión full-color ni gris.
- [ ] Los PNG de `logos/png/` son de 504 × 504 px. Para Open Graph o redes conviene exportarlos de nuevo en mayor tamaño.
- [ ] El paquete del guideline marca la fuente AlbertSans como faltante. Confirmar si se usa en algo.

## Ya resuelto

- Fotos temporales de Unsplash reemplazadas por fotografía propia del negocio (`src/presentation/media/photos.ts`).
- Colores de los SVG cambiados al hex oficial (`#bb162c` → `#bb0d2f`, `#444343` → `#3f4443`, `#3b927c` → `#2ea589`).
- Nombres de archivo en kebab-case y frases nombradas según su texto real.
- `viewBox` de logos y frases recortado al contenido.
