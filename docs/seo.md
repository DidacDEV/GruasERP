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

# Estado actual (2026-10-03)

Repaso SEO completo antes del lanzamiento (2026-09-23), versión en catalán (2026-09-26) y ficha de
Google enlazada (2026-10-03). Detalle de los cambios en `docs/CHANGELOG.md`.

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
| Datos estructurados: negocio local (`AutomotiveBusiness`) con dirección, teléfono, horario 24/7, zona de servicio, formas de pago, los 5 servicios (con la URL de su página en el idioma de la página) y la ficha de Google (`sameAs`); y `WebSite` (nombre del sitio en Google) | `app/components/StructuredData.tsx` |
| Botón "Déjanos tu reseña en Google" en la sección de opiniones de la portada (2026-10-03). Sustituye al formulario de reseñas de la web, que no contaba para Google Maps | `ReviewsCarousel.tsx`; el enlace, en `company.reviewUrl` (`app/lib/company.ts`) |
| Aviso legal (LSSI-CE), política de privacidad (RGPD) con apartado de cookies, e información básica de protección de datos en el formulario de contacto, en los dos idiomas | `app/(es)/aviso-legal`, `app/(es)/politica-de-privacidad`, `app/ca/avis-legal`, `app/ca/politica-de-privacitat`, `ContactForm.tsx` |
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
- **Enlaces de la ficha de Google**, en `app/lib/company.ts`: `company.reviewUrl` (abre "Escribir una
  reseña"; lo usan el botón de la portada y "Pedir reseña por WhatsApp" de `/admin`) y
  `company.googleProfileUrl` (la ficha en Google Maps, para `sameAs`). Si la ficha cambia, solo se
  cambian ahí.
- Validar los datos estructurados tras cada cambio en https://search.google.com/test/rich-results.
- **Si cambia el logo** (`public/images/Logo.png`): el icono de iPhone, los de la app del panel y la
  imagen de vista previa salen de él solos al compilar, pero `app/favicon.ico` es un archivo fijo
  (Next.js no deja generarlo con código) y hay que rehacerlo: rellenar de blanco el interior del
  hexágono (lo de fuera, transparente), dejarlo cuadrado y exportarlo en 16, 32, 48 y 256 px.
  Google tarda de días a semanas en cambiar el icono de sus resultados; para acelerarlo, solicitar
  la indexación de la portada en Search Console.

---

# SEO fuera de la web (revisado el 2026-09-30)

La web ya está bien hecha. Para salir arriba en "grúa(s) + Lleida o un pueblo" lo que más pesa
ahora está fuera de ella: la **ficha de Google Maps**, sus **reseñas**, que el negocio salga **con
los mismos datos** en los sitios donde la gente busca y los **enlaces** desde webs de la zona. Aquí
se explica cómo hacerlo; las tareas pendientes, por orden, están en `docs/backlog.md` (sección 2).

## Cómo estamos (comprobado el 2026-09-30; la ficha de Google, el 2026-10-03)

| Qué | Estado |
|---|---|
| Google (resultados normales) | Ya indexa las páginas nuevas (portada, servicios, contacto...). En "grúa Linyola" la web sale **la primera**; en "grúas lleida" y "grúa Mollerussa", todavía no sale en la primera página |
| Google Maps | **La ficha existe** (2026-10-03): nombre "Grúas Sánfer", categoría "Servicio de grúa", web, teléfono, abierta 24 horas, descripción y dirección oculta, todo igual que en la web. Todavía sin fotos ni reseñas. **A corregir**: el punto de la ficha sale en Bujaraloz (Zaragoza), a 90 km de Linyola (Paso 1, punto 12). Al buscar "grúa" en el mapa alrededor de Linyola no sale entre los primeros; y buscando "grúas sánfer" desde el Pla d'Urgell, la web sale la primera, pero en el mapa salen otras empresas "Sanfer", entre ellas la de Asturias (ver "El dominio tuvo otro dueño") |
| Bing | No tiene **ninguna** página de la web. Sus resultados los usan también Copilot y DuckDuckGo, y es una de las fuentes de ChatGPT |
| Datos estructurados | Válidos en la prueba de resultados enriquecidos de Google ("Empresas locales" y "Organización"). Solo avisa de que falta `priceRange`, que es opcional y no hace falta |
| Velocidad (PageSpeed, móvil) | Rendimiento 96, accesibilidad 94, prácticas recomendadas 96 y SEO 92. Al SEO le resta un enlace "Más información" hacia la política de privacidad, que no afecta al posicionamiento |

## Qué decide quién sale arriba

- **El mapa** (las 3 empresas con estrellas de arriba; en el móvil es casi todo lo que se ve) lo
  decide:
  - la **distancia** entre quien busca y el negocio. No se puede cambiar: la ficha estará en
    Linyola, así que ganará antes en el Pla d'Urgell y alrededores que en la ciudad de Lleida;
  - lo **relevante** que es la ficha, sobre todo su categoría principal;
  - la **fama**: número de reseñas, nota, respuestas y presencia en otros sitios.
- **La competencia es floja**. En "grúas lleida", el primero del mapa tiene 3 reseñas. En la zona
  de Mollerussa, la que más tiene es un desguace con 157 reseñas, que no sale entre los 3 primeros
  al buscar "grúa". Con la ficha bien hecha y reseñas constantes, el top 3 de la comarca es
  realista; en la ciudad de Lleida costará más por la distancia.
- **Los resultados normales** (debajo del mapa): cuentan la web y los enlaces desde otras webs,
  sobre todo de la zona. También salen directorios: en "grúas lleida", QDQ, Empresite y Páginas
  Amarillas están en la primera página, así que estar en ellos es otra forma de aparecer.

## El dominio tuvo otro dueño

De 2013 a 2023, `gruassanfer.es` fue la web de **Grúas y Talleres Sanfer**, una grúa y taller de
Infiesto (Asturias) que ahora usa `gruassanfer.com`. Su ficha de Google tiene 64 reseñas y enlaza a
su `.com`, no a nuestra web.

- Buscando el nombre ("Grúas Sanfer"), los buscadores todavía enseñan la empresa de Asturias. Se
  corrige con nuestra ficha de Google, Bing y los directorios.
- Algunos directorios antiguos siguen enlazando a `gruassanfer.es` con los datos de Asturias. No hay
  que hacer nada. Si llama alguien buscando aquel taller, su teléfono es el 985 71 17 39.
- **Si al crear una ficha o un alta el sitio pregunta "¿es esta tu empresa?" y enseña Grúas y
  Talleres Sanfer, contestar que no y crear una nueva.** Nunca reclamar ni editar la suya.
- No hay ninguna marca "Sanfer" registrada para grúas o transporte (clase 39) en España ni en la UE
  (TMview, 2026-09-30). Registrar "Grúas Sánfer" en la OEPM es opcional (backlog, sección 5).

## Datos que se copian igual en todas partes

Google compara los datos de la ficha con los de la web y los directorios: si coinciden, se fía más.
Copiar siempre estos, sin variaciones:

| Campo | Valor |
|---|---|
| Nombre | Grúas Sánfer (así, sin añadir "Lleida", "24h" ni nada más) |
| Dirección | C/ Clot de la Llacuna 1/8, 25240 Linyola (Lleida) |
| Teléfono y WhatsApp | 682 41 53 69 (con prefijo, +34 682 41 53 69) |
| Correo | gruassanfer@gmail.com |
| Web | https://gruassanfer.es |
| Horario | Abierto 24 horas, todos los días |
| Actividad | Grúa y asistencia en carretera |
| Fecha de fundación | En blanco: Jorge no quiere que se vea |

Los textos siguientes solo usan datos confirmados por Jorge (`docs/company_information.md`): sin
tiempos de llegada ni aseguradoras. Cada párrafo va en una sola línea para copiarlo tal cual.

**Descripción corta** (141 caracteres; sirve donde piden hasta 160):

```text
Grúa 24 horas en Linyola (Lleida): auxilio en carretera, batería, ruedas, transporte y baja de vehículos. Toda España. WhatsApp 682 41 53 69.
```

En catalán:

```text
Grua 24 hores a Linyola (Lleida): auxili en carretera, bateria, rodes, transport i baixa de vehicles. Tot Espanya. WhatsApp 682 41 53 69.
```

**Descripción larga** (691 caracteres; la ficha de Google admite 750):

```text
Grúas Sánfer es una empresa familiar de grúa y asistencia en carretera de Linyola (Pla d'Urgell, Lleida). Trabajamos las 24 horas, los 365 días del año, en toda la provincia de Lleida, Cataluña, el resto de España y el extranjero, sin límite de distancia.

Auxilio en carretera, arranque de batería, cambio de ruedas, transporte de vehículos en grúa y baja de vehículos con traslado al centro autorizado. Llevamos coches, 4x4, motos, quads, furgonetas y maquinaria: hasta 3 vehículos a la vez. En la cabina caben 2 acompañantes, también con mascota.

Pide tu grúa por WhatsApp: mándanos tu ubicación y cuéntanos qué le pasa al vehículo. Tratamos cada vehículo como nuestra joya más preciada.
```

**Servicios** (para la ficha de Google y los directorios que los piden; la ficha admite 300
caracteres por servicio):

```text
Auxilio en carretera: Si tu vehículo se avería y no puede seguir, vamos a donde estés a cualquier hora, festivos incluidos. Si la avería se puede resolver en el sitio, lo hacemos allí mismo; si no, lo llevamos con la grúa al taller o al lugar que nos digas.

Arranque de batería: ¿El vehículo no arranca por la batería? Vamos a donde esté, comprobamos la batería y lo ponemos en marcha allí mismo con cables de arranque profesionales. Si aun así no arranca, lo llevamos con la grúa al taller que elijas.

Cambio de ruedas: Pinchazo o rueda dañada: acudimos a tu ubicación y cambiamos la rueda allí mismo, con una revisión rápida antes de que sigas el viaje. Si no se puede cambiar en el sitio, llevamos el vehículo con la grúa al taller que elijas.

Transporte de vehículos: Llevamos tu vehículo a cualquier punto de España o del extranjero: carga, transporte y descarga. Hasta 3 vehículos a la vez (coches, 4x4, motos, quads, furgonetas y maquinaria) de hasta 7 m y 3.500 kg. Caben 2 acompañantes, también con mascota.

Baja de vehículos: Tramitamos la baja de tu vehículo y lo llevamos con la grúa a un centro autorizado de reciclaje o destrucción, aunque ya no pueda circular. Te ahorras gestiones y desplazamientos.
```

## Paso 1. Ficha de Google (Perfil de Empresa)

La crea Jorge, que es el titular y quien tiene que verificarla, con la cuenta de Google del negocio
(gruassanfer@gmail.com). Después puede añadir como administrador a quien lleve la web.

1. Entrar en https://business.google.com/create con esa cuenta.
2. Nombre: "Grúas Sánfer". Si Google propone "Grúas y Talleres Sanfer" (Asturias), no es la
   nuestra: seguir y crear una nueva.
3. Categoría principal: **Servicio de grúa**. Después, en Editar perfil → Categorías adicionales:
   **Servicio de remolque** y, si aparece al escribir "transporte de vehículos", **Agencia de
   transporte de vehículos**.
   - Por qué: en la versión española de Google, "Servicio de grúa" es en realidad la categoría de
     las grúas de obra (en inglés, *crane service*) y "Servicio de remolque" la de grúa para
     vehículos (*towing service*). Pero la gente busca "grúa", y las tres fichas que salen arriba en
     "grúas lleida" usan "Servicio de grúa" como principal; las de "Servicio de remolque" salen más
     abajo, alguna con más reseñas. Con las dos, la ficha encaja con las dos formas de buscar.
   - Si con el tiempo llegan llamadas de grúas de obra, se puede invertir el orden. No cambiar la
     principal a menudo: cada cambio puede mover la posición unos días.
4. ¿Atiendes a los clientes en tu dirección? Si no van a C/ Clot de la Llacuna (lo normal en una
   grúa), contestar **que no**: la ficha será de "zona de servicio" y la dirección no se verá.
   Google la sigue usando para saber dónde está el negocio, así que no se pierde posición. Si algún
   cliente va allí (a dejar un vehículo, por ejemplo), contestar que sí.
5. Zonas de servicio (hasta 20): Linyola, Mollerussa, Bellvís, Balaguer, Tàrrega, Lleida, Pla
   d'Urgell, Segrià, Noguera, Urgell, Garrigues, Segarra y provincia de Lleida. No sirve de nada
   poner "España": Google no posiciona por las zonas que se escriben, sino por dónde está el negocio.
6. Teléfono 682 41 53 69 y web https://gruassanfer.es.
7. **Verificación**: Google suele pedir un vídeo grabado con el móvil, de un tirón y sin cortes, que
   enseñe:
   1. dónde está el negocio: las calles, el cartel del pueblo o algún sitio reconocible de Linyola;
   2. la grúa, a ser posible con el nombre o el teléfono rotulados;
   3. que Jorge la gestiona: abrir la grúa con las llaves y enseñar los papeles de la grúa o una
      factura a su nombre.

   Si lo rechazan, se puede repetir.
8. Completar la ficha (se puede hacer mientras se verifica):
   - horario: **Abierto 24 horas**, los 7 días;
   - descripción: la larga de arriba;
   - servicios: los 5 de arriba, con su texto;
   - atributos: marcar los que sean ciertos (por ejemplo, "servicios en el lugar");
   - si en los datos de contacto aparece la opción de chat o de WhatsApp: `https://wa.me/34682415369`;
   - logo (`frontend/public/images/Logo.png`) y foto de portada (la grúa);
   - fecha de apertura: en blanco.
9. **Fotos**: al principio, al menos 10 reales; después, alguna nueva cada una o dos semanas. La
   grúa por delante, de lado y por detrás; cargando un coche; con 2 coches en la plataforma; Jorge
   junto a la grúa (una cara da confianza); la cabina, con la mascota si la hay; de noche, con las
   luces encendidas. Nada de fotos de internet, y las matrículas y caras de los clientes, tapadas.
10. **Novedades** (publicaciones): una cada una o dos semanas, con foto. Por ejemplo, un traslado
    hecho ("Hoy, una furgoneta de Linyola a Zaragoza"), un consejo ("Si se te descarga la
    batería...") o el recordatorio de que se trabaja en festivos.
11. **Enlace para pedir reseñas** (inicio de la ficha → "Pedir reseñas"): hecho el 2026-10-03. Es
    `https://g.page/r/CeJxwa270y3JEBM/review` y está en `company.reviewUrl`.
12. **Comprobar dónde pone Google el negocio**: abrir la ficha en Google Maps
    (https://www.google.com/maps?cid=14496475578602975714) y mirar dónde sale el punto. Tiene que
    estar en Linyola o cerca, porque el mapa ordena sobre todo por la distancia. Si sale lejos (el
    2026-10-03 salía en Bujaraloz, Zaragoza), revisar la dirección y las zonas de servicio (puntos 4
    y 5): en las fichas sin dirección visible, Google suele poner el punto en el centro de las zonas
    de servicio, y pide que no pasen de unas 2 horas en coche.

## Paso 2. Reseñas

Junto con la distancia y la categoría, es lo que más pesa en el mapa, y lo único que se puede
mejorar cada semana.

- Pedirla a **cada cliente**, el mismo día, por WhatsApp. El botón "Pedir reseña por WhatsApp" de
  cada servicio completado en `/admin` lo hace con un toque, con este texto y el enlace de la ficha
  (se puede retocar antes de enviarlo):

  ```text
  Hola, [nombre]. Gracias por confiar en Grúas Sánfer. ¿Nos dejarías tu opinión en Google? Nos ayuda mucho a que otros conductores de la zona nos encuentren: [enlace]
  ```

  En catalán (el botón lo escribe en castellano; para los clientes que hablan catalán, se cambia a
  mano antes de enviarlo):

  ```text
  Hola, [nom]. Gràcies per confiar en Grúas Sánfer. Ens deixaries la teva opinió a Google? Ens ajuda molt que altres conductors de la zona ens trobin: [enllaç]
  ```

- Pedírsela a todos, no solo a los contentos: Google prohíbe pedir reseñas solo a quien ha quedado
  satisfecho, así que el mensaje no debe decir "si te ha gustado".
- Se puede sugerir que cuenten qué servicio fue y dónde ("me llevaron el coche de Bellvís a
  Lleida"), porque ayuda, pero sin dictarles el texto.
- Responder a **todas**, buenas y malas, en pocos días, con educación y sin datos del cliente.
- Prohibido: pagar o hacer descuentos a cambio de reseñas, pedírselas a familiares o amigos que no
  han sido clientes, escribirlas uno mismo, o que el cliente la escriba con el móvil de Jorge. Google
  las borra y puede castigar la ficha, y además son una práctica comercial prohibida por ley.
- En la web, la sección "Opiniones" de la portada tiene el botón "Déjanos tu reseña en Google".
- Una tarjeta o una pegatina en la grúa con un código QR del enlace
  (`https://g.page/r/CeJxwa270y3JEBM/review`) ayuda a que no se olvide.

## Paso 3. Search Console, Bing y Apple

- **Google Search Console** (en marcha desde el 2026-09-25): si la propiedad es de tipo "Dominio",
  se verificó con un registro TXT en el DNS de IONOS que no hay que borrar (tampoco el TXT
  `v=spf1` del correo). En Sitemaps debe figurar `https://gruassanfer.es/sitemap.xml` con estado
  "Correcto".
- **Bing Webmaster Tools** (https://www.bing.com/webmasters): entrar con una cuenta de Microsoft o
  de Google → "Importar desde Google Search Console". Comprobar que en Sitemaps está el sitemap y, en
  "Inspección de URL", pedir que rastree la portada.
- **Bing Places** (https://www.bingplaces.com), después de comprobar la ubicación de la ficha de
  Google (Paso 1, punto 12): "Importar desde Google Business Profile". Copia los datos y suele
  darla por verificada.
- **Apple Business Connect** (https://businessconnect.apple.com), con un Apple ID: es lo que ven los
  iPhone en Mapas, Siri y CarPlay. Añadir el negocio con los mismos datos, la categoría de grúa o
  remolque, el horario de 24 horas y las fotos. Apple lo verifica con una llamada al teléfono del
  negocio o con un documento.

## Paso 4. Directorios

Solo los que la gente usa de verdad o que salen en la primera página de Google para "grúa + zona"
(comprobado el 2026-09-30): mejor pocos y bien hechos que cien de relleno. En todos, los datos de
arriba tal cual, una de las dos descripciones, el horario de 24 horas y 3-5 fotos. Darse de alta
siempre con gruassanfer@gmail.com y guardar cada contraseña en un gestor de contraseñas.

| Prioridad | Directorio | Alta gratuita | Categoría | Por qué |
|---|---|---|---|---|
| Alta | Páginas Amarillas | https://www.beedigital.es/paginas-amarillas/ | Grúas para vehículos / Servicio de grúa en carretera 24 horas | Primera página en "grúas lleida", "grúa linyola" y "grúa mollerussa" |
| Alta | QDQ | https://www.qdq.com/registro/gratuito/step1 | Grúas para vehículos | Primera página en las tres |
| Alta | Infoisinfo | https://www.infoisinfo.es/micuenta/registroempresa | Grúas | Primera página en "grúa linyola" y "grúa mollerussa" |
| Alta | Empresite | https://empresite.eleconomista.es/Publicar_Empresa | Grúas / Servicio de grúa 24 horas | Primera página en "grúas lleida". Pide el NIF (ya es público en el aviso legal) |
| Media | Vulka | https://www.vulka.es/registro.php | Auto-grúas y servicios de asistencia | Primera página en "grúa mollerussa" |
| Media | Wallapop | En la app: subir un anuncio en Servicios | Servicios | Primera página en "grúa mollerussa", y mucha gente busca servicios allí. Título como "Grúa 24 horas: Linyola, Pla d'Urgell y toda Lleida" |
| Baja | Cylex | https://www.cylex.es | Grúas | Un sitio más con los mismos datos |

- Páginas Amarillas y QDQ suelen llamar después para vender planes de pago: el alta gratuita basta.
- Casi todos piden confirmar el correo: mirar la bandeja de gruassanfer@gmail.com, también el spam.
- Apuntar cada alta (sitio, usuario y enlace a la ficha) para poder cambiar los datos si algún día
  cambian.

## Paso 5. Enlaces desde webs de la zona

Un enlace desde una web de Lleida vale más que muchos directorios.

- **Ajuntament de Linyola**: su guía "Comprar, menjar i dormir"
  (https://www.ajuntamentdelinyola.cat/comprar-menjar-i-dormir/) enlaza a las webs de los negocios
  del pueblo y tiene un apartado de "Tallers". Escribir a info@ajuntamentdelinyola.cat:

  ```text
  Bon dia. Sóc Jorge Sánchez, titular de Grúas Sánfer, una empresa de grua i assistència en carretera de Linyola. Us volia demanar si podríeu afegir el negoci a la guia "Comprar, menjar i dormir" del web de l'Ajuntament, a l'apartat de tallers o en un de nou de grues. Dades: telèfon i WhatsApp 682 41 53 69, web https://gruassanfer.es, servei 24 hores, 365 dies l'any. Moltes gràcies.
  ```

- **Consell Comarcal del Pla d'Urgell** (consell@plaurgell.cat, 973 71 13 13): su área de
  promoción económica apoya a los negocios nuevos. Preguntar si pueden darlo a conocer en su web,
  sus redes o su boletín.
- **Prensa de la comarca y de Lleida** (Segre, La Manyana, las radios locales...): una empresa
  familiar nueva en Linyola, abierta 24 horas, es una noticia que suelen publicar. Si sale, pedir
  que enlacen a la web.
- **Negocios con los que se trabaja**: talleres de la zona, los centros a los que se llevan las
  bajas, gestorías... Pedirles que mencionen la grúa con un enlace en su web (por ejemplo, en
  "colaboradores"), si tienen.
- **Patrocinios pequeños** (el club de fútbol del pueblo, la fiesta mayor): suelen poner el logo con
  un enlace en su web. Opcional, porque cuesta dinero.

## Paso 6. Redes sociales

Facebook e Instagram (previstas en `docs/company_information.md`): el mismo nombre, teléfono, web y
horario, la descripción corta y las mismas fotos que en la ficha de Google. En Facebook, la
categoría que más se parezca a grúa o remolque. Cuando existan, pasar los enlaces a la IA para
añadirlos como `sameAs` en `StructuredData.tsx`.

## Qué no hacer

- Añadir palabras al nombre de la ficha ("Grúas Sánfer - Grúa 24h Lleida"): Google puede
  suspenderla.
- Crear una segunda ficha, por ejemplo en Lleida con una dirección prestada o una oficina virtual:
  está prohibido y Google puede suspender las dos.
- Reseñas falsas, compradas o a cambio de descuentos.
- Comprar enlaces o "packs" de cientos de directorios: Google los detecta y pueden hundir la web.
- Reclamar o editar la ficha de Grúas y Talleres Sanfer (Asturias).
- Poner datos distintos en cada sitio (otro teléfono, otra forma del nombre...).

## Cómo medirlo y qué esperar

- **Cada mes**: en la ficha de Google, "Rendimiento" (llamadas, clics a la web, rutas y búsquedas
  por las que sale); en Search Console, "Rendimiento" (búsquedas por las que sale la web y en qué
  posición). Está en el mantenimiento periódico del backlog.
- Plazos orientativos, que dependen sobre todo de las reseñas:
  - **2-4 semanas**: ficha creada y verificada; empieza a salir en el mapa en Linyola y alrededores.
  - **1-3 meses**: con 10-20 reseñas, entre los 3 primeros del mapa en el Pla d'Urgell al buscar
    "grúa" y parecidas.
  - **3-6 meses o más**: competir en "grúas lleida" desde la ciudad, que depende de la distancia, de
    seguir sumando reseñas y de los enlaces de la zona.
