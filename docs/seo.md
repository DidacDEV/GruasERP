# SEO

Main objective

Appear in local Google searches.

Examples

- Tow truck
- Roadside assistance
- Vehicle recovery

combined with the service area.

---

# Website Goals

Generate trust.

Show services clearly.

Make contacting the company easy.

Rank well locally.

---

# Technical SEO

Use semantic HTML.

Optimize images.

Generate metadata.

Use structured data when appropriate.

Prioritize performance.

---

# Estado actual (2026-09-26)

Repaso SEO completo antes del lanzamiento (2026-09-23) y versión en catalán (2026-09-26). Detalle
de los cambios en `docs/CHANGELOG.md`.

## Qué está implementado

| Qué | Dónde |
|---|---|
| URLs en español (`/servicios`, `/sobre-nosotros`, `/contacto`, `/aviso-legal`, `/politica-de-privacidad`); las antiguas en inglés redirigen con 308 | carpetas de `app/(es)/` + `redirects()` en `next.config.ts` |
| **Versión en catalán** de toda la web pública (2026-09-26), con direcciones en catalán: `/ca`, `/ca/serveis`, `/ca/serveis/auxili-en-carretera`..., `/ca/pressupostos`, `/ca/qui-som`, `/ca/contacte`, `/ca/avis-legal`, `/ca/politica-de-privacitat`. Botón ES \| CA en el menú, que lleva a la misma página en el otro idioma | carpetas de `app/ca/`; direcciones en `pagePaths` de `app/lib/i18n.ts` |
| `<html lang="es">` o `<html lang="ca">` según la página: un layout raíz por idioma | `app/(es)/layout.tsx`, `app/ca/layout.tsx` y lo común en `app/components/SiteShell.tsx` |
| Etiquetas `hreflang` en cada página (versión `es`, `ca` y `x-default` = castellano), para que Google relacione cada página con su traducción y enseñe la de tu idioma | `alternates` de cada `page.tsx` (`pageAlternates` y `serviceAlternates` de `app/lib/i18n.ts`) |
| Una página por servicio (`/servicios/[slug]` y `/ca/serveis/[slug]`), generada como HTML estático, con título, descripción, h1, presentación y preguntas frecuentes propios | `app/views/ServiceView.tsx`; contenido en `services` y `servicesCa` de `app/lib/company.ts` |
| Título y descripción propios en cada página pública y en cada idioma, orientados a búsquedas locales ("grúa 24 horas", "Lleida", "Linyola", nombre de cada servicio) | `metadata` de cada `page.tsx` (`generateMetadata` en las de servicio) |
| h1 y encabezados principales con las palabras clave (marca + "Grúa y auxilio en carretera en Lleida" en la portada, etc.) | las vistas de `app/views/` y `Hero.tsx`, `MainServices.tsx`, `CoverageArea.tsx` |
| URL canónica en cada página pública (evita duplicados como `/contacto?servicio=...`) | `alternates.canonical` de cada `page.tsx` |
| Enlaces internos a cada servicio desde la portada, la página de servicios, el pie y las demás páginas de servicio | `MainServices.tsx`, `app/views/ServicesView.tsx`, `Footer.tsx`, `ServiceView.tsx` |
| Vista previa al compartir (WhatsApp, redes): título y descripción de la propia página + imagen de marca con el subtítulo en su idioma | `siteMetadata()` de `SiteShell.tsx` (`openGraph`/`twitter` comunes) + `opengraph-image.tsx` y `twitter-image.tsx` de `app/(es)/` y `app/ca/` |
| `sitemap.xml` (las 12 páginas en los dos idiomas, 24 direcciones, cada una con sus versiones `hreflang`) y `robots.txt` generados a partir de `company.domain` | `app/sitemap.ts`, `app/robots.ts` |
| Datos estructurados: negocio local (`AutomotiveBusiness`) con dirección, teléfono, horario 24/7, zona de servicio, formas de pago y los 5 servicios (con la URL de su página en el idioma de la página); y `WebSite` (nombre del sitio en Google) | `app/components/StructuredData.tsx` |
| Aviso legal (LSSI-CE), política de privacidad (RGPD) con apartado de cookies, e información básica de protección de datos en los formularios de contacto y reseñas, en los dos idiomas | `app/(es)/aviso-legal`, `app/(es)/politica-de-privacidad`, `app/ca/avis-legal`, `app/ca/politica-de-privacitat`, `ContactForm.tsx`, `ReviewForm.tsx` |
| Todo el contenido público llega en el HTML inicial (incluido el formulario de contacto) | — |
| Página 404 propia (bilingüe) para las direcciones que no existen | `app/global-not-found.tsx` |
| Favicon con el logo (pestaña del navegador y resultados de Google) e icono de iPhone | `app/favicon.ico`, `app/apple-icon.tsx` |
| Portada: poblaciones de Lleida y alrededores agrupadas por comarca (57) y preguntas frecuentes generales (2026-09-26) | `CoverageArea.tsx` y `townGroups` en `app/lib/company.ts`; `HomeFaq.tsx` |

**El dominio real se cambia en un único sitio**: `company.domain` en `frontend/app/lib/company.ts`
(`https://gruassanfer.es`, elegido el 2026-09-23 y en funcionamiento desde el 2026-09-25).
Canónicas, sitemap, robots, Open Graph y datos estructurados salen de ahí.

## Palabras clave por página

| Página | Búsqueda principal |
|---|---|
| `/` | grúa 24 horas Lleida, auxilio en carretera Lleida, grúa Linyola, grúa + pueblo o comarca (Mollerussa, Balaguer, Tàrrega, Segrià...) |
| `/servicios` | servicios de grúa y asistencia en carretera |
| `/servicios/auxilio-en-carretera` | auxilio en carretera 24 horas Lleida |
| `/servicios/arranque-de-bateria` | arranque de batería / batería descargada Lleida |
| `/servicios/cambio-de-ruedas` | cambio de ruedas en carretera, pinchazo Lleida |
| `/servicios/transporte-de-vehiculos` | transporte de vehículos en grúa, traslado de coches Lleida |
| `/servicios/baja-de-vehiculos` | baja de vehículos, desguace Lleida |
| `/presupuestos` | presupuesto / precio de grúa, transporte de vehículos |
| `/sobre-nosotros` | empresa de grúas familiar Linyola (Lleida) |
| `/contacto` | teléfono / WhatsApp de grúa 24 horas |

Las páginas en catalán apuntan a las mismas búsquedas hechas en catalán: "grua 24 hores Lleida",
"auxili en carretera", "transport de vehicles", "baixa de vehicles", "grua + poble"...

## Reglas para mantenerlo

- **Todo va en los dos idiomas.** Cada componente tiene sus textos en castellano (`es`) y en
  catalán (`ca`) juntos, al principio del archivo; si se cambia uno, hay que cambiar el otro
  (TypeScript avisa si al catalán le falta o le sobra algún texto). Los textos legales son dos
  archivos, uno por idioma. Los textos en catalán conviene que los revise alguien que lo hable.
- **Página pública nueva**: su dirección en los dos idiomas en `pagePaths` (`app/lib/i18n.ts`);
  el contenido en una vista de `app/views/` que reciba el idioma; y dos `page.tsx`, en
  `app/(es)/<ruta>/` y en `app/ca/<ruta>/`, cada uno con su `title` sin la marca (el layout añade
  " | Grúas Sánfer"), su `description` de 120-155 caracteres y
  `alternates: pageAlternates("<página>", "<idioma>")`. Después, añadirla a `app/sitemap.ts`.
- **Servicio nuevo**: añadirlo a `services` y a `servicesCa` en `app/lib/company.ts` (mismo `id`, cada
  uno con su `slug` y sus textos), a `ServiceId` en el mismo archivo, al `ServiceType` del backend
  (`backend/app/schemas.py`) y su icono en `app/components/serviceIcons.ts`: las páginas, el
  sitemap, los enlaces y los datos estructurados salen solos. Si se cambia el `slug` de un servicio
  ya publicado, añadir una redirección en `next.config.ts` desde la URL antigua.
- **Textos de los servicios**: salen de `docs/company_information.md`. No añadir datos (precios,
  tiempos de llegada, marcas...) que el propietario no haya confirmado. Lo mismo para las preguntas
  frecuentes de la portada (`HomeFaq.tsx`).
- **Poblaciones de la portada** (`townGroups` en `app/lib/company.ts`): se pueden cambiar, pero sin
  convertirlas en una lista larga. Google pone como ejemplo de relleno de palabras clave (spam) los
  bloques de nombres de pueblos; por eso van agrupadas por comarca y solo con las capitales y los
  pueblos más grandes. Para salir en "grúa + pueblo" pesa mucho más la ficha de Google.
- **No definir `openGraph` dentro de una página**: Next.js no lo fusiona con el común
  (`siteMetadata()` en `SiteShell.tsx`), lo sustituye entero y la página se quedaría sin imagen de
  vista previa. El título y la descripción de
  la vista previa ya se rellenan solos con los de la página.
- **No añadir valoraciones (`AggregateRating`) de las reseñas de la propia web a los datos
  estructurados**: Google no muestra estrellas para reseñas que publica el propio negocio sobre sí
  mismo y puede considerarlo marcado engañoso. Las reseñas que cuentan para Google Maps son las de
  Google.
- Validar los datos estructurados tras cada cambio en https://search.google.com/test/rich-results.
- **Si cambia el logo** (`public/images/Logo.png`): el icono de iPhone, los de la app del panel y la
  imagen de vista previa salen de él solos al compilar, pero `app/favicon.ico` es un archivo fijo
  (Next.js no deja generarlo con código) y hay que rehacerlo: rellenar de blanco el interior del
  hexágono (lo de fuera, transparente), dejarlo cuadrado y exportarlo en 16, 32, 48 y 256 px.
  Google tarda de días a semanas en cambiar el icono de sus resultados; para acelerarlo, solicitar
  la indexación de la portada en Search Console.

## Checklist del lanzamiento (fuera del código)

Lo que más pesa para salir el primero en "grúa + zona" no es la web, sino la ficha de Google Maps.
Aquí se explica cada punto; lo que queda por hacer se sigue en `docs/backlog.md` (sección 2).

1. ✅ **Dominio** `gruassanfer.es`: comprado en IONOS y conectado el 2026-09-25
   (`docs/deployment_checklist.md`, sección 6).
2. **Perfil de Empresa de Google (Google Business Profile)**: crearlo y verificarlo con el mismo
   nombre, dirección y teléfono que la web; categoría principal "Servicio de grúa"; horario 24 horas;
   zona de servicio; fotos reales de la grúa; enlace a la web.
3. **Google Search Console y Bing Webmaster Tools**: verificar el dominio y enviar
   `https://gruassanfer.es/sitemap.xml`. En Search Console, la propiedad de tipo "Dominio" se
   verifica con un registro TXT que se añade en el DNS de IONOS (sin tocar el TXT `v=spf1` que ya
   existe). Bing permite importar el sitio desde Search Console.
4. **Reseñas en Google**: pedírselas a cada cliente satisfecho (enlace directo a la reseña de la
   ficha). Es el factor más influyente en el mapa de Google después de la distancia.
5. **Mismos datos (nombre, dirección, teléfono) en directorios**: Apple Maps (Apple Business
   Connect), Bing Places, Páginas Amarillas, etc., y en las redes sociales cuando existan.
6. Cuando existan perfiles sociales o la ficha de Google, añadirlos como `sameAs` en
   `StructuredData.tsx`.
