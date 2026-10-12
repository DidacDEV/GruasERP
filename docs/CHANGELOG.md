# Changelog

## Calculadora: sin tarifas por km ni desglose por tramos (2026-10-12)

Petición de Jorge sobre el cambio del 2026-10-09: está bien cobrar la salida desde Linyola y la
vuelta, pero no quiere que la web enseñe las tarifas por km ni el precio desglosado por tramos. La
tarifa no cambia (0,70 €/km sin cargar y 0,80 €/km cargado): solo cambia lo que se ve.

- `TransportQuoteForm.tsx`: el resultado ya no tiene el "Recorrido de la grúa" (los 3 tramos con sus
  km y su tarifa). Enseña la distancia total, con la nota "Con la salida y la vuelta a Linyola" para
  que no extrañe que sea mayor que el viaje del vehículo, y el precio estimado. El mensaje de
  "Confirmar por WhatsApp" no cambia: lleva esa distancia total y el precio.
- `/api/route-distance`: calcula el precio en el servidor y devuelve solo la distancia total y el
  precio, en vez de los km de cada tramo. Así las tarifas y los tramos no llegan al navegador; antes
  se podían ver en el código de la página y en la respuesta de la API.
- `/presupuestos` (`BudgetView.tsx`), en los dos idiomas:
  - paso 3: "Te mostramos al momento un precio orientativo" (antes hablaba de cada tramo, sin cargar
    y cargado);
  - "¿Cómo se calcula el precio?" se queda, sin los €/km: "Por los kilómetros que hace la grúa: sale
    de Linyola, va a recoger tu vehículo, lo lleva a la entrega y vuelve a Linyola".
- `lib/company.ts`: un comentario en `pricing` avisa de que las tarifas no se enseñan y de que no hay
  que importarlas en un componente de cliente.
- `docs/company_information.md` (Tarifas): la petición de Jorge.

Solo cambia la web: sin cambios en el backend ni en la base de datos. Publicado el mismo día.

Verificado en local:
- `npm run lint` y `npm run build` sin avisos (42 páginas).
- En el JavaScript que descarga el navegador (`.next/static`) ya no están las tarifas (`pricing`)
  ni los textos de los tramos. Las coordenadas de la sede (`company.baseLocation`) sí llegan, como
  antes de este cambio, porque van dentro de `company`: son las de la calle de la dirección que la
  web ya publica, no un dato de precios.
- La API, con `next start`, da los mismos km y el mismo precio que con el desglose: Mollerussa →
  Tàrrega, 65,5 km y 48,30 €; Mollerussa → Lleida, 68,6 km y 50,54 €.
- En el navegador (Playwright), `/presupuestos` a 390 px y `/ca/pressupostos` a 1280 px enseñan la
  distancia total con su nota y el precio. No queda ningún "€/km" ni ningún tramo en la página, no
  hay desbordes ni errores de consola, y el mensaje de WhatsApp lleva la distancia total y el precio.

En producción, tras el push (Render publicó la web en menos de 2 minutos):
- la calculadora publicada devuelve solo la distancia total y el precio (Mollerussa → Tàrrega,
  65,5 km y 48,30 €);
- `/presupuestos` y `/ca/pressupostos` llevan el paso 3 y la respuesta sobre el precio nuevos, sin
  ningún "€/km" ni desglose;
- ninguno de los 14 archivos de JavaScript de `/presupuestos` lleva las tarifas ni los textos de los
  tramos;
- en el navegador (Playwright, 390 px), el resultado y el mensaje de WhatsApp salen como en local,
  sin errores de consola.

## Formulario que avisa al momento, avisos push que no se pierden y precio con ida y vuelta (2026-10-09)

Dos peticiones del propietario, más una mejora que aprobó el mismo día al revisarlas. Probado en
local y publicado el mismo día.

Se probó también hacer opcional el correo del formulario, y se descartó antes de publicar: necesitaba
una migración de la base de datos de producción, y el propietario prefiere no tocarla. El correo
sigue siendo obligatorio, como antes.

**El formulario dice que avisa al conductor al momento.** Los clientes casi no usan el formulario de
contacto, y la sospecha es que lo toman por uno de esos formularios que nadie lee. Este sí: cada
envío manda un aviso push al móvil del conductor (desde el 2026-09-21). Ahora la web lo cuenta:

- `ContactForm.tsx`: encima de los campos, un recuadro con una campana: "Aviso al momento en el
  móvil del conductor. Este formulario no se queda en un buzón: en cuanto lo envías, al conductor le
  llega un aviso al móvil con tu solicitud, a cualquier hora, y te contesta él mismo".
  - El botón pasa a ser "Enviar y avisar al conductor" ("Avisando al conductor..." mientras se
    envía).
  - Al terminar: "¡Enviado! El conductor ya tiene el aviso en el móvil y te contestará al
    {teléfono} por WhatsApp o por teléfono". Antes decía "Nos pondremos en contacto contigo
    pronto", la frase típica de los formularios que nadie lee. El teléfono se repite para que el
    cliente vea si lo escribió mal.
- `/contacto` ya no dice que WhatsApp es "la forma más rápida", que dejaba al formulario como la
  opción lenta: "Escríbenos por WhatsApp o déjanos tus datos en el formulario: los dos le llegan al
  momento al móvil del conductor, a cualquier hora".
- La misma idea en la pregunta "¿Cómo pido una grúa?" de la portada y en una línea bajo los botones
  de cada página de servicio ("El formulario le llega al conductor al momento, con un aviso en el
  móvil").
- Todo en castellano y en catalán. No se promete ningún tiempo de respuesta, solo lo que hace el
  sistema: que el aviso llega al momento.

**Avisos push que no se pierden** (aprobado el mismo día). `pywebpush` envía con caducidad 0 si no se
le dice otra cosa: si el móvil no estaba conectado justo en ese momento (sin cobertura, en ahorro de
batería...), el servicio push de Google descartaba el aviso, y el formulario solo se veía al abrir el
panel. `push.py` envía ahora:

- con una caducidad de 24 horas (`PUSH_TTL_SECONDS`): el aviso espera a que el móvil vuelva a
  conectarse;
- con prioridad alta (`Urgency: high`): Android lo entrega al momento aunque el móvil esté en reposo.

**Calculadora: el precio cuenta el recorrido completo de la grúa.** Tarifa nueva del propietario: la
grúa sale de la sede (Linyola), va a la recogida, lleva el vehículo a la entrega y vuelve a la sede.
Los kilómetros sin cargar cuestan 0,70 €/km y los kilómetros con el vehículo cargado, 0,80 €/km.
Sustituye a los 0,90 €/km provisionales, que solo contaban de la recogida a la entrega.

- `lib/company.ts`: `pricing.emptyPricePerKm` y `pricing.loadedPricePerKm`, la función
  `transportPrice()` y `company.baseLocation`, las coordenadas de la sede (la calle C/ Clot de la
  Llacuna en OpenStreetMap). `lib/photon.ts` usa esas mismas coordenadas para priorizar las
  direcciones cercanas, en vez de tener las suyas (las del centro del pueblo, a 700 m).
- `/api/route-distance`: una sola ruta de OSRM con los 4 puntos (sede → recogida → entrega → sede),
  que devuelve los kilómetros de cada tramo.
- `TransportQuoteForm.tsx`: el resultado enseña el "Recorrido de la grúa", con los kilómetros y la
  tarifa de cada tramo, la distancia total y el precio. El mensaje de "Confirmar por WhatsApp" lleva
  la distancia total "con la salida y la vuelta a Linyola".
- Textos de `/presupuestos` (pasos 2 y 3 y una pregunta nueva, "¿Cómo se calcula el precio?") y la
  respuesta sobre el precio de la página de transporte, en los dos idiomas.
- Límite conocido: OSRM busca la ruta más rápida, no la más corta, y en algún caso sale más larga de
  lo esperado. Por ejemplo, de Linyola a Bellvís calcula 21,8 km por la A-2, cuando la vuelta por el
  Poal son 12 km. A Lleida, Mollerussa, Balaguer y el Poal sale lo mismo a la ida y a la vuelta. El
  precio es orientativo y el final lo confirma Jorge.

Verificado en local:

- `npm run lint` y `npm run build` sin avisos (42 páginas). El backend importa sin errores. Sin
  cambios en la base de datos: no hay migración nueva.
- Calculadora en el navegador (Playwright), en escritorio y a 390 px, en los dos idiomas: Mollerussa
  → Tàrrega da 10,2 + 24,5 + 30,8 = 65,5 km y 48,30 € (41 km × 0,70 € + 24,5 km × 0,80 €), y el
  mensaje de WhatsApp lleva esa distancia total y ese precio; con las direcciones escritas a mano,
  sin elegir sugerencia, también calcula.
- Formulario enviado desde `/contacto`: se guarda, sale el mensaje final con el teléfono, y el aviso
  push llega de verdad a través del servicio de Google (FCM), con la caducidad y la prioridad nuevas
  y el botón "Ocupado". Sin correo, el navegador no deja enviarlo, como antes. Datos de prueba
  borrados.
- `/contacto`, `/ca/contacte`, la página de transporte y la portada, a 390 px: sin desbordes ni
  errores de consola.

En producción, tras el push (Render publicó la web en unos 90 s), sin enviar ningún formulario real:
- `/contacto`, `/ca/contacte`, `/presupuestos` y la página de transporte enseñan los textos nuevos, y
  `/contacto` ya no dice "la forma más rápida";
- el correo sigue siendo obligatorio: el campo lleva `required` y la API responde 422 a un formulario
  sin correo, sin guardarlo ni avisar a Jorge;
- la calculadora publicada devuelve los tres tramos (Mollerussa → Lleida: 10,2 + 25,2 + 33,2 km);
- falta comprobar el aviso en el móvil de Jorge (`docs/backlog.md`, sección 1).

## Mapas sin pulsar nada, Google Analytics conectado y NIF sin guion (2026-10-03)

Tres cambios que pidió el propietario el mismo día:

- **Los mapas se cargan solos** (portada y `/contacto`, `GoogleMapEmbed.tsx`). Desde el 2026-09-26
  solo salían si se aceptaban las cookies o se pulsaba "Ver el mapa", y el propietario quiere que
  funcionen sin activarlos.
  - Antes de cambiarlo se comprobó en Chrome (Playwright), con un navegador limpio: el mapa de
    Google no instala cookies ni guarda nada en el navegador (ni `localStorage` ni IndexedDB),
    tampoco al moverlo o ampliarlo. Lo único es que, si el visitante ya tiene cookies de Google (por
    ejemplo, con sesión iniciada), el navegador se las envía a Google. El de OpenStreetMap, probado
    también, no hace nada de eso, pero se descartó para no cambiar de mapa.
  - `GoogleMapEmbed.tsx` queda en un iframe con carga diferida (`loading="lazy"`): sin botón, sin
    textos y sin `'use client'`. Ya no recibe el idioma.
  - El aviso de cookies (`Analytics.tsx`) solo habla de Google Analytics, y `lib/cookieConsent.ts`
    ya no tiene que ver con el mapa.
  - Política de privacidad (castellano y catalán), apartado de cookies: el mapa se carga con la
    página, con el interés legítimo como base legal, y se explica qué recibe Google y cómo
    evitarlo. Última actualización: 3 de octubre de 2026.
  - `docs/decisions.md` ("Mapa de Google Maps"): la decisión nueva, con lo comprobado y las
    alternativas.
- **Google Analytics 4**: el ID de medición (`G-2SW5WWRGD4`) va en `render.yaml`, no en el panel de
  Render. No es secreto (Google lo enseña en cada página), y así queda en el repositorio con el resto
  de la configuración. Llega a Render con el próximo push. El aviso y la carga con permiso ya
  existían (2026-09-26): el fragmento de `gtag.js` que da Google es el mismo que carga
  `Analytics.tsx` después de "Aceptar", así que no hay que pegarlo en ningún sitio.
- **NIF**: `43541586X`, sin guion (`company.legal.taxId` y `docs/company_information.md`). Sale así
  en el aviso legal, en la política de privacidad y en las facturas.

Verificado:
- `npm run lint` y `npm run build` sin avisos.
- Con `next start` y un ID de Analytics de prueba, en el navegador (Playwright) y sin elegir nada en
  el aviso: los mapas de la portada y de `/contacto` se cargan solos, en castellano y en catalán, sin
  botón; el aviso sale con el texto nuevo; y Google Analytics no se carga hasta pulsar "Aceptar"
  (después, sí). A 390 px, el mapa y el aviso se ven bien.
- El aviso legal y la política de privacidad enseñan "NIF: 43541586X".
- En producción, tras el push (Render lo publicó en menos de 2 minutos): el ID de Analytics está en
  el JavaScript publicado (la sincronización de `render.yaml` funcionó); en un navegador limpio sale
  el aviso con el texto nuevo, el mapa de `/contacto` carga solo, Analytics no se carga antes de
  "Aceptar" y no se instala ninguna cookie de Google. También están en línea el botón de reseñas,
  el NIF sin guion y el `sameAs`. Falta ver una visita en Tiempo real de Analytics (backlog,
  sección 1).

## Ficha de Google: botón de reseñas, mensaje de /admin y datos estructurados (2026-10-03)

Jorge ya tiene la ficha de Google (Perfil de Empresa). Era la tarea urgente de la sección 1 del
backlog, con la propuesta 10 (aprobada el 2026-09-25): las reseñas se piden ahora en Google, que son
las que cuentan para salir en Google Maps.

- **Enlaces** (`lib/company.ts`). Los dos que pasó el propietario llevan a la misma ficha:
  - `company.reviewUrl` = `https://g.page/r/CeJxwa270y3JEBM/review`, el de "Pedir reseñas", que abre
    directamente "Escribir una reseña". Antes llevaba a las reseñas de la portada (`/#resenas`);
  - `company.googleProfileUrl` (nuevo) = `https://www.google.com/maps?cid=14496475578602975714`, el
    enlace fijo de la ficha en Google Maps. El de compartir (`share.google/...`) lleva a una búsqueda
    de Google que enseña la misma ficha, y el `cid` es el que va dentro del enlace de reseñas;
  - `company.domain` vuelve a escribirse dentro de `company`: la constante aparte solo hacía falta
    para el enlace de reseñas antiguo.
- **Portada** (`ReviewsCarousel.tsx`): el formulario de reseñas de la web se sustituye por un texto y
  el botón "Déjanos tu reseña en Google" ("Deixa'ns la teva ressenya a Google"), que abre la ficha en
  otra pestaña. El texto se dirige a todos los clientes, no solo a los contentos, como pide Google.
  - El carrusel sigue saliendo si hay reseñas de la web publicadas en `/admin` (hoy, ninguna).
  - El ancla `#resenas` se mantiene, para los mensajes que ya se enviaron con ella.
  - `ReviewForm.tsx` se borra: ya no lo usaba nada.
- **`/admin`** ("Pedir reseña por WhatsApp", `ServiceExpediente.tsx`): el mensaje es ahora el de
  `docs/seo.md`: "Hola, {nombre}. Gracias por confiar en Grúas Sánfer. ¿Nos dejarías tu opinión en
  Google? Nos ayuda mucho a que otros conductores de la zona nos encuentren: {enlace}". Ya no empieza
  por "Si te ha gustado el servicio": Google prohíbe pedir reseñas solo a los clientes contentos.
- **Datos estructurados** (`StructuredData.tsx`): la ficha va en `sameAs`, en todas las páginas y en
  los dos idiomas. Así Google sabe que la web y la ficha son el mismo negocio.

Revisión de la ficha, desde fuera (Google y Google Maps):
- Bien: nombre "Grúas Sánfer", categoría "Servicio de grúa", web, teléfono, abierta 24 horas,
  descripción y dirección oculta (ficha de zona de servicio). Con el enlace de compartir sale el
  panel de la ficha.
- Falta: fotos (no se ve ninguna) y reseñas (ninguna todavía).
- **A corregir**: Google Maps pone el punto de la ficha en Bujaraloz (Zaragoza), a 90 km de Linyola.
  Al buscar "grúa" en el mapa alrededor de Linyola no sale entre los primeros, y buscando "grúas
  sánfer" desde el Pla d'Urgell salen en el mapa otras empresas "Sanfer" (entre ellas la de
  Asturias), aunque la web sale la primera. Lo más probable es que las zonas de servicio sean
  demasiado amplias o que falte la dirección. Tarea para Jorge en el backlog (sección 2); cómo
  comprobarlo, en `docs/seo.md` (Paso 1, punto 12).

Nuevo en el backlog: la propuesta 16 (quitar lo que queda de las reseñas de la web: carrusel, pestaña
de `/admin`, rutas del backend, tabla y textos legales) y las tareas de la ubicación y las fotos de
la ficha. Sale del backlog la creación de la ficha, ya hecha.

Verificado:
- `npm run lint` y `npm run build` sin avisos (42 páginas).
- Con `next start`: las portadas en castellano y en catalán llevan el texto y el botón con el enlace
  de reseñas, ya sin el formulario, y todas las páginas llevan la ficha en `sameAs`. La versión
  compilada de `/admin` lleva el mensaje nuevo con `company.reviewUrl`.
- En el navegador (Playwright), en escritorio y a 390 px: la sección se ve bien y sin desbordes.
- El enlace de reseñas abre "Escribir una reseña" de Grúas Sánfer (pide iniciar sesión con una
  cuenta de Google) y el del `cid` abre la ficha en Google Maps.

## SEO fuera de la web: comprobación y guía paso a paso (2026-09-30)

Sin cambios en el código. Objetivo: salir lo más arriba posible en "grúas Lleida" y en "grúa +
pueblo". Se comprobó desde fuera cómo ven la web Google, Google Maps y Bing, y se escribió la guía
de todo lo que hay que hacer fuera de ella: `docs/seo.md` → "SEO fuera de la web", con los textos
listos para copiar. Las tareas, por orden, están en `docs/backlog.md` (sección 2).

Lo encontrado:
- **Google** ya indexa las páginas nuevas. En "grúa Linyola" la web sale la primera; en "grúas
  lleida" y "grúa Mollerussa", todavía no sale en la primera página.
- **No hay ficha en Google Maps.** Buscando "Grúas Sánfer Linyola", Google lleva a Grúas y Talleres
  Sanfer, de Infiesto (Asturias).
- **El dominio tuvo otro dueño**: de 2013 a 2023, `gruassanfer.es` fue la web de esa empresa de
  Asturias, que ahora usa `gruassanfer.com` (Wayback Machine). Su ficha de Google ya enlaza a su
  `.com`. No hay ninguna marca "Sanfer" registrada para grúas o transporte (TMview).
- **Bing** no tiene ninguna página de la web.
- La competencia del mapa en Lleida y el Pla d'Urgell tiene pocas reseñas (el primero en "grúas
  lleida", 3).
- En "grúas lleida", "grúa linyola" y "grúa mollerussa" salen en la primera página Páginas Amarillas,
  QDQ, Infoisinfo, Empresite, Vulka y Wallapop: son los directorios que recomienda la guía.
- **Datos estructurados validados** en la prueba de resultados enriquecidos de Google (tarea del
  backlog hecha): "Empresas locales" y "Organización" válidos; solo falta `priceRange`, opcional.
- **PageSpeed en móvil**: rendimiento 96, accesibilidad 94, prácticas recomendadas 96 y SEO 92
  (por un enlace "Más información", sin efecto en el posicionamiento).

Correcciones a la guía anterior:
- La categoría principal de la ficha sigue siendo "Servicio de grúa", pero ahora se explica que en
  la versión española de Google es la de grúas de obra (*crane service*), y se añade "Servicio de
  remolque" (*towing service*) como adicional. Comprobado con las fichas de la competencia vistas en
  inglés.
- El mensaje del botón "Pedir reseña por WhatsApp" de `/admin` empieza por "Si te ha gustado el
  servicio", y Google prohíbe pedir reseñas solo a los clientes contentos. Se corregirá junto con el
  enlace de la ficha (backlog, sección 1).

Nuevo en el backlog: la propuesta 15 (páginas por población, para decidir más adelante con datos) y,
como opción para Jorge, registrar la marca en la OEPM.

## Botón "Ocupado" en la notificación de un formulario nuevo (2026-09-26)

Si Jorge no puede atender en ese momento, con un toque el cliente sabe que se le contestará. La
notificación de un formulario nuevo de la web trae ahora un botón **Ocupado**, como el "Marcar como
leído" de WhatsApp. Al pulsarlo, se abre WhatsApp en el chat del cliente con este
mensaje ya escrito y sin enviar:

> Hola, {nombre}. Somos Grúas Sánfer y hemos recibido tu solicitud. Ahora mismo estamos atendiendo
> otro servicio: en cuanto terminemos, te escribimos.

Jorge solo tiene que darle a enviar, o retocarlo antes. Si toca la notificación en sí, se abre el
panel, como antes.

- **`backend/app/whatsapp.py`** (nuevo): arma ese enlace de WhatsApp. El texto del mensaje está
  aquí; para cambiarlo basta con desplegar el backend. El número se prepara con la misma regla que
  `whatsappNumber()` de `frontend/app/lib/phone.ts`.
- **`push.py`**: `send_push_to_all` acepta `busy_url`, el enlace del botón. `routers/contact.py`
  se lo pasa con cada formulario nuevo. La notificación viaja cifrada: solo la pueden leer los
  dispositivos con las notificaciones del panel activadas.
- **`public/sw.js`**: muestra el botón cuando llega `busy_url` y, al pulsarlo, abre el enlace. Además,
  cada versión nueva de este archivo se activa en cuanto el móvil la descarga, sin tener que cerrar
  el panel.
- El botón solo sale en **Android** (el móvil de Jorge). En iPhone, las notificaciones de las web
  apps no admiten botones.

Las llamadas se cubrirán con un buzón de voz con un saludo propio, y los mensajes directos de
WhatsApp, pegando un texto preparado. Las dos cosas las hace Jorge en su móvil, sin cambios en el
código; los textos están en `docs/backlog.md`, sección 1.

Verificado:
- El backend importa sin errores.
- El número sale bien con "682 41 53 69", "682415369", "+34 …", "0034 …" y números extranjeros.
- La notificación de un formulario nuevo lleva `busy_url`, y el resto no.
- `npm run lint` y `npm run build` sin avisos.
- En Chrome (Playwright), enviando al service worker una notificación como las del servidor:
  - la de un formulario nuevo sale con el botón "Ocupado" y el enlace de WhatsApp con el mensaje
    correcto (tildes incluidas);
  - una notificación sin `busy_url` sale sin botón.
- Queda probar en el móvil de Jorge que el botón abre WhatsApp (`docs/backlog.md`, sección 1).

## Cookies: "Configurar cookies" y mapa de Google solo con permiso (2026-09-26)

Era la propuesta 14 del backlog, aprobada el mismo día junto con un cambio de la decisión del
2026-09-25 sobre el mapa (propuesta 6): ahora el mapa también espera al permiso.

- **"Configurar cookies"** (`CookieSettingsButton.tsx`; en catalán, "Configura les galetes"): en el
  pie de todas las páginas y en el apartado de cookies de la política de privacidad. Olvida la
  elección guardada y vuelve a enseñar el aviso para aceptar o rechazar otra vez. Así, retirar el
  consentimiento es tan fácil como darlo, como pide la guía de cookies de la AEPD.
- **Mapa de Google Maps** (portada y `/contacto`, `GoogleMapEmbed.tsx`): ya no se carga con la
  página, porque Google instala sus cookies al mostrarlo.
  - Se carga solo si se aceptaron las cookies, o al pulsar "Ver el mapa" ("Mostra el mapa").
  - "Ver el mapa" vale solo para esa vez y no activa Google Analytics.
  - Mientras tanto se ve un recuadro del mismo tamaño con Linyola, una nota y ese botón.
- **Aviso de cookies**: ahora nombra las dos cosas, Google Analytics y el mapa.
  - Google Analytics deja de enviar datos en el momento en que se retira el permiso, sin recargar
    la página.
  - Al rechazar, se borran las cookies `_ga` que hubiera.
- **`lib/cookieConsent.ts`**: antes, `Analytics.tsx` y el botón flotante de WhatsApp leían cada uno
  la elección por su cuenta. Ahora la comparten, desde un solo archivo, el aviso, el botón flotante,
  el mapa y "Configurar cookies", y todos se actualizan al momento cuando cambia.
- **Política de privacidad** (castellano y catalán): explica cuándo se carga el mapa y cómo cambiar
  la elección con "Configurar cookies".
- **`docs/decisions.md`**: se actualiza la decisión sobre el mapa.

Mientras no esté `NEXT_PUBLIC_GA_MEASUREMENT_ID` en Render (hoy no está), no salen ni el aviso ni
"Configurar cookies", porque no hay nada que aceptar. El mapa se ve pulsando "Ver el mapa".

Verificado:
- `npm run lint` y `npm run build` sin avisos.
- En el navegador (Playwright), sin ID de Google Analytics (como hoy en producción):
  - `/contacto` carga sin ninguna petición a Google, sin aviso y sin "Configurar cookies";
  - al pulsar "Ver el mapa" aparece el mapa y no se guarda ninguna elección.
- Con un ID de prueba, en castellano y en catalán:
  - al entrar sale el aviso con el texto nuevo, sin mapa ni Google Analytics, y el botón de
    WhatsApp se aparta para no taparlo;
  - "Aceptar" carga Google Analytics y el mapa sin recargar;
  - "Configurar cookies" vuelve a sacar el aviso, quita el mapa y para Google Analytics;
  - "Rechazar" borra las cookies `_ga` y el mapa sigue esperando al botón.

## La web, también en catalán (2026-09-26)

Era la propuesta 2 del backlog, aprobada el 2026-09-25 con "lo que sea mejor para el SEO": toda la
web pública en catalán, textos legales incluidos, con las direcciones traducidas. El castellano
sigue en las mismas URLs y `/admin` sigue solo en castellano.

- **Direcciones en catalán**: `/ca`, `/ca/serveis` y `/ca/serveis/auxili-en-carretera`,
  `arrencada-de-bateria`, `canvi-de-rodes`, `transport-de-vehicles` y `baixa-de-vehicles`;
  `/ca/pressupostos`, `/ca/qui-som`, `/ca/contacte`, `/ca/avis-legal` y
  `/ca/politica-de-privacitat`. Todas están en `pagePaths` (`app/lib/i18n.ts`).
- **Botón ES | CA** en el menú (y en el menú del móvil): lleva a la misma página en el otro idioma,
  también en las páginas de cada servicio. No sale en `/admin`.
- **Para Google**: cada página dice su idioma en `<html lang>` y enlaza su traducción con etiquetas
  `hreflang` (`x-default`, el castellano). El `sitemap.xml` lista las 24 direcciones, cada una con sus
  dos versiones. Títulos, descripciones, datos estructurados e imagen de vista previa, en el idioma
  de cada página.
- **Cómo está hecho**:
  - un layout raíz por idioma: `app/(es)/layout.tsx` (todas las páginas en castellano y `/admin`,
    movidas con `git mv` dentro del grupo `(es)`, que no forma parte de la URL) y
    `app/ca/layout.tsx`. Lo que comparten está en `components/SiteShell.tsx`;
  - el contenido de cada página vive en `app/views/` y lo usan las dos versiones; cada `page.tsx` solo
    lleva sus metadatos;
  - cada componente guarda sus textos en castellano y en catalán al principio del archivo.
    TypeScript avisa si al catalán le falta o le sobra alguno;
  - los servicios en catalán están en `servicesCa` (`lib/company.ts`), con el mismo `id` que los de
    castellano. Ese `id` es el que guarda el backend y el que usa el panel; el `slug` es solo la
    parte de la URL. Los textos de la empresa que cambian con el idioma (horario, cobertura, formas
    de pago) están en `companyTexts`;
  - los textos legales en catalán son dos archivos propios, traducción completa de los de
    castellano.
- **Página 404**: con un layout raíz por idioma, Next.js enseñaba su 404 genérica en inglés. Ahora
  hay una propia y bilingüe (`app/global-not-found.tsx`), con la opción `globalNotFound` de
  `next.config.ts`, que Next.js aún marca como experimental.
- **Cambios que también se ven en castellano**:
  - la calculadora escribe los números con coma decimal ("30,6 km", "27,54 €");
  - la barra de navegación, entre 768 y 1023 px, usa una letra algo más pequeña para que quepa el
    botón ES | CA;
  - la imagen de vista previa pasa a `/opengraph-image-35z9gd` (Next.js añade ese sufijo dentro de
    un grupo de rutas);
  - el formulario de contacto saca las opciones de servicio de la lista de servicios, en vez de
    tenerlas escritas a mano;
  - "Sobre nosotros" pinta sus tarjetas a partir de listas, en vez de repetir el mismo código seis
    veces;
  - la respuesta "¿Trabajáis con aseguradoras?" de `/presupuestos` escribía "bizum" en minúscula.
- Los textos en catalán los tradujo la IA: conviene que los revise alguien que hable catalán
  (`docs/backlog.md`, sección 5).

Verificado:
- `npm run lint` y `npm run build` sin avisos: 42 páginas, las dos portadas con caché de 10 minutos.
- Con `next start`, las 19 páginas públicas responden 200, cada una con su `lang`, `og:locale`,
  título, canónica, `hreflang` e imagen de vista previa.
- El sitemap tiene 24 direcciones con sus versiones.
- `/no-existe`, `/ca/no-existe`, `/servicios/no-existe` y `/ca/serveis/no-existe` dan 404 con la
  página bilingüe.
- Siguen funcionando las redirecciones antiguas en inglés y la de la dirección de Render.
- En el navegador (Playwright):
  - el botón ES | CA lleva de `/servicios/auxilio-en-carretera` a
    `/ca/serveis/auxili-en-carretera` y, desde el menú del móvil, de `/ca/qui-som` a
    `/sobre-nosotros`;
  - `/ca/contacte?servei=transport-de-vehicles` preselecciona el servicio;
  - la calculadora en catalán da "30,6 km" y "27,54 €", con el mensaje de WhatsApp en catalán;
  - la barra de navegación cabe en una línea a 768, 1024 y 1280 px en los dos idiomas;
  - `/admin` sigue en castellano y sin botón de idioma.

## Portada: poblaciones por comarca y preguntas frecuentes (2026-09-26)

Era la propuesta 1 del backlog (SEO local), aprobada el 2026-09-25. Jorge trabaja en cualquier sitio
y dejó elegir las poblaciones.

- **Poblaciones** (`CoverageArea.tsx`, debajo del mapa): "Poblaciones de Lleida y alrededores", 57
  agrupadas por comarca. Son las capitales de comarca de Lleida y sus pueblos más grandes, empezando
  por el Pla d'Urgell, más los cercanos de Aragón (Fraga, Binéfar, Monzón...). Termina con "¿No ves
  tu pueblo? También vamos: sin límite de distancia". La lista está en `townGroups`
  (`lib/company.ts`). No son los 231 municipios de la provincia: Google trata los bloques largos de
  nombres de pueblos como relleno de palabras clave (se explica en `docs/seo.md`).
- **Preguntas frecuentes** (`HomeFaq.tsx`, antes del bloque final): 7 preguntas generales (horario,
  hasta dónde llegamos, cómo pedir la grúa, precio, formas de pago, viajar con el vehículo y
  vehículos admitidos). Las respuestas salen solo de datos confirmados en
  `docs/company_information.md`: sin tiempos de llegada ni aseguradoras concretas.
- **`FaqList.tsx`**: las preguntas frecuentes tenían el mismo código copiado en las páginas de
  servicio y en `/presupuestos`. Ahora las tres páginas usan este componente. El tipo `ServiceFaq`
  pasa a llamarse `Faq`.

Verificado: `npm run lint` y `npm run build` sin avisos (la portada sigue estática, regenerándose
cada 10 minutos); en el navegador (Playwright), en escritorio y a 390 px, sin desbordes; las
preguntas de las páginas de servicio y de `/presupuestos` siguen saliendo en el HTML.

## Backlog: decididas las 12 propuestas (2026-09-26)

El 2026-09-25 se contestó a las 12 propuestas de `docs/backlog.md`. Las aprobadas y ya hechas tienen
su entrada en este changelog (3, 4, 7, 8, 9, 11 y 12). El resto:

- **Rechazadas**: la 5 (ocultar en `/sobre-nosotros` el visor 3D y las fotos "próximamente") y la 6
  (cargar el mapa de Google solo al pulsarlo; se acepta el riesgo bajo de la ley de cookies). Quedan
  en `docs/decisions.md` para no volver a proponerlas sin un motivo nuevo.
- **La 10** (botón "Déjanos tu reseña en Google") está aprobada, pero espera a que exista la ficha de
  Google para no enseñar un botón que no funciona. Pasa a la sección 1 del backlog como tarea
  urgente e importante, junto con poner el enlace de la ficha en `company.reviewUrl` y en los datos
  estructurados.
- **La 1 y la 2** (poblaciones en la portada y versión en catalán) están aprobadas y en curso.
- Nuevo en el backlog: un fallo de la cabecera de `/admin` en móviles estrechos (sección 3), la
  prueba de "Ver ruta" y de "Pedir reseña" en el móvil (sección 1) y, como opcional, quitar la
  dirección de Render de `CORS_ORIGINS`.

## La dirección de Render redirige a gruassanfer.es (2026-09-26)

Era la propuesta 9 del backlog, aprobada el 2026-09-25 con un cambio: en vez de desactivar
`gruassanfer-web.onrender.com` en Render (la dirección antigua habría dado error 404 y los enlaces
guardados se habrían roto), ahora redirige.

- `next.config.ts`: una redirección permanente (308) nueva, solo cuando la petición llega con el
  host `gruassanfer-web.onrender.com`. Lleva a la misma página y con los mismos parámetros en
  `company.domain` (`https://gruassanfer.es`). Así solo existe una copia de la web y Google se queda
  con el dominio. En local (`localhost`) y en el propio dominio no se aplica.
- `next.config.ts` importa `company` de `app/lib/company.ts`: el dominio sigue estando en un único
  sitio.
- `CORS_ORIGINS` del backend ya no necesita la dirección de Render; quitarla es opcional (se hace en
  el panel de Render, `docs/deployment_checklist.md`, sección 3).

Verificado con `next start` y la cabecera `Host` simulada: `/`, `/contacto?servicio=...`, una
página de servicio, una imagen de `public/` y una URL antigua en inglés redirigen con 308 a la misma
dirección en `gruassanfer.es`; `localhost` y el host `gruassanfer.es` responden 200 como antes.

## Calculadora: "Confirmar por WhatsApp" con los datos ya escritos (2026-09-26)

Era la propuesta 12 del backlog, aprobada el 2026-09-25. El botón abría WhatsApp sin texto, y el
cliente tenía que volver a escribir las direcciones. Ahora el mensaje lleva los datos del cálculo
(`TransportQuoteForm.tsx`):

> Hola, me gustaría pedir un transporte de vehículo.
> Recogida: Linyola, Pla d'Urgell
> Entrega: Tàrrega, Urgell
> Distancia: 30.6 km
> Precio estimado por la calculadora de la web: 27.54 €
> ¿Me podéis confirmar si es posible y el precio final? Gracias.

Como pidió el propietario, el precio va marcado como estimado y el mensaje termina con una pregunta:
es una consulta, no un precio cerrado que se exige. Las direcciones son las que ha entendido la
calculadora, las mismas que se ven en pantalla.

Verificado en el navegador (Playwright): Linyola → Tàrrega da 30,6 km y 27,54 €, y el enlace abre
`wa.me/34682415369` con el mensaje de arriba.

## "Pedir reseña por WhatsApp" en los servicios completados (2026-09-26)

Era la propuesta 11 del backlog, aprobada el 2026-09-25 aunque todavía no existe la ficha de Google.

- En el expediente de un servicio completado (se abre desde "Mis servicios", "Servicios" o la ficha
  del cliente), arriba del todo, un botón verde "Pedir reseña por WhatsApp", en el mismo sitio donde
  sale "Aceptar servicio" cuando está asignado. Abre WhatsApp con el cliente y este mensaje ya
  escrito (se puede retocar antes de enviarlo):

  > Hola, {nombre}. Muchas gracias por confiar en Grúas Sánfer.
  > Si te ha gustado el servicio, ¿nos dejarías una reseña? Nos ayuda mucho a que otras personas nos
  > conozcan: {enlace}

- **El enlace sale de `company.reviewUrl`** (`lib/company.ts`). De momento lleva a las reseñas de la
  portada (`https://gruassanfer.es/#resenas`, un ancla nueva en `ReviewsCarousel.tsx`), donde está
  el formulario. Cuando exista la ficha de Google, basta con poner ahí su enlace para escribir una
  reseña (tarea urgente en `docs/backlog.md`, sección 1).
- `whatsappNumber()` (`lib/phone.ts`) pasa el teléfono guardado al formato que pide WhatsApp: los
  números españoles de 9 cifras se completan con el 34; los que se escribieron con "+" o "00" ya
  llevan su prefijo.
- `company.domain` se define una sola vez en `company.ts` y el enlace de reseñas sale de él: el
  dominio sigue cambiándose en un único sitio.

Verificado en el navegador (Playwright, 390 px) con datos de prueba borrados después: el botón solo
sale en servicios completados y abre `https://wa.me/34600112233` (teléfono guardado como
"600 11 22 33") con el mensaje de arriba.

## "Ver ruta" pasa primero por la recogida (2026-09-26)

Era la propuesta 8 del backlog, aprobada el 2026-09-25. En `/admin` ("Mis servicios" y el
expediente), "Ver ruta" llevaba directamente a la entrega, sin pasar por donde está el vehículo.

- Ahora, con recogida y entrega, la ruta de Google Maps pasa primero por la recogida (como parada) y
  termina en la entrega.
- Cuando se registra la hora de llegada al cliente (Horarios → "Ahora"), la ruta va directa a la
  entrega: si se vuelve a abrir con el vehículo ya cargado, no manda de vuelta a la recogida.
- Sin entrega (p. ej. un arranque de batería), va a la recogida, como antes. Siempre en coche
  (`travelmode=driving`) y saliendo de donde esté el móvil.
- La función estaba copiada en `MyServicesSection.tsx` y en `ServiceExpediente.tsx`: queda una sola,
  en `ServiceExpediente.tsx`.
- Límite conocido: Google avisa de que alguna de sus apps puede ignorar las paradas. En ese caso la
  ruta va directa a la entrega, como antes. Conviene probarlo en el móvil de Jorge.

Verificado en el navegador (Playwright, 390 px) con datos de prueba en la base de datos local,
borrados después: transporte sin llegada → entrega con la recogida como parada; tras pulsar "Ahora"
en la hora de llegada → directa a la entrega; arranque de batería → a la recogida.

## Fuera de public/ los archivos que no se usaban (2026-09-26)

Era la propuesta 7 del backlog, aprobada el 2026-09-25. Nada del código hacía referencia a ellos;
`frontend/public` pasa de unos 115 MB a 19 MB.

- Los 3 modelos 3D provisionales (`grua.glb`, `grua completa.glb` y `grua1.glb`, 70 MB) se guardan
  fuera del repo, en `C:\Users\didac\Desktop\GruasERP-modelos-3d`, hasta que lleguen los
  definitivos. El visor de `/sobre-nosotros` sigue pausado (`ModelViewerComingSoon.tsx`) y
  `ThreeDModelViewer.tsx` se conserva para cuando lleguen.
- Borrados `public/media/00000.mp4` (10 MB) y la imagen de Gemini (`.jfif`, 2,6 MB).
- Todos siguen en el historial de git, así que se pueden recuperar. Por lo mismo, el repositorio no
  pesa menos: solo deja de copiarlos en cada compilación y despliegue.

## Portada en caché: se regenera cada 10 minutos en vez de en cada visita (2026-09-26)

Era la propuesta 4 del backlog, aprobada el 2026-09-25. La portada se generaba de nuevo en cada
visita porque pedía las reseñas al backend con `cache: 'no-store'`: cada visitante esperaba a esa
petición (hasta 3 s si el backend iba lento).

- `app/page.tsx`: `export const revalidate = 600` (ISR). La portada se sirve ya hecha, y como mucho
  cada 10 minutos se regenera en segundo plano con las reseñas nuevas. Si en ese momento el backend
  no responde, sale sin reseñas hasta la siguiente regeneración, igual que antes cuando estaba
  caído.
- `ReviewsCarousel.tsx`: la petición de reseñas ya no lleva `cache: 'no-store'`. Mantiene el límite
  de 3 s, que ahora protege la regeneración y el `npm run build`.
- `/admin → Reseñas` avisa de que la portada tarda hasta 10 minutos en reflejar lo que se publica u
  oculta.
- En Render, la compilación genera la portada con las reseñas de la API de producción. En local,
  sin el backend en marcha, se compila sin reseñas (no es un error).

Verificado: `npm run lint` y `npm run build` sin avisos; la build marca `/` como estática con
"Revalidate 10m", y `next start` la sirve desde la caché (`x-nextjs-cache: HIT`).

## Portada: vídeo 10 veces más ligero, imagen de portada y sin parpadeo del texto (2026-09-26)

Era la propuesta 3 del backlog, aprobada el 2026-09-25.

- **Vídeo**: `public/media/0711.mp4` (14 MB) pasa a `public/media/hero.mp4` (1,4 MB), con la
  misma resolución (1980×800) y duración (10 s). Se ha vuelto a comprimir (H.264, CRF 28) y se le
  ha quitado la pista de audio, que nunca sonaba porque el vídeo va silenciado. Además, empieza a
  reproducirse antes de descargarse entero (`faststart`). Comparando fotogramas a tamaño real no
  se ve diferencia. Cada visita a la portada gasta ahora 1,4 MB de los 5 GB/mes de Render, en vez
  de 14 MB.
- **Imagen de portada** (`public/media/hero-poster.jpg`, 97 KB): el primer fotograma del vídeo, en
  el atributo `poster`. Se ve mientras el vídeo carga o si el móvil no lo reproduce solo (p. ej.
  con el ahorro de batería), en vez del degradado gris.
- **Sin animación de entrada** (`Hero.tsx`): el texto llegaba visible en el HTML y, al cargar el
  JavaScript, GSAP lo escondía y lo volvía a mostrar (se veía aparecer, desaparecer y reaparecer).
  Sin la animación, `Hero.tsx` ya no necesita ser un componente de cliente y la portada carga
  menos JavaScript. GSAP se sigue usando en las demás secciones (`AnimatedFeatureSection.tsx`).

## Facturas: el año del número sale de la hora de España (2026-09-26)

`create_invoice` (`backend/app/crud.py`) tomaba el año del número de factura de la hora UTC del
servidor, que en invierno va una hora por detrás de la española: una factura emitida entre las
00:00 y la 01:00 del 1 de enero habría llevado el número del año anterior. Ahora el año sale de la
hora de España (`Europe/Madrid`, con el cambio de hora de verano incluido).

- `tzdata` pasa a `requirements.txt`: Windows no trae los datos de zonas horarias que usa
  `zoneinfo`. Hasta ahora estaba instalado solo porque lo arrastraba `psycopg` en Windows.

Verificado contra la base de datos local, con el reloj simulado y deshaciendo todo al terminar: el
31/12 a las 23:30 UTC (00:30 del 1 de enero en España) sale `2027-0001`; el 31/12 a las 22:30 UTC
(23:30 en España) sale `2026-0001`; en verano (2 h de diferencia) también cuadra. El backend
importa sin errores.

## Logo en blanco en el pie de página (2026-09-25)

El logo es negro y el pie de página, oscuro, así que casi no se veía (propuesta 13 del backlog,
aprobada el mismo día). `Footer.tsx` lo pinta ahora de blanco con `brightness-0 invert`, igual que
la portada (`Hero.tsx`). El resto de sitios donde aparece (barra de navegación, páginas de error y
404, factura) tienen fondo claro y no cambian.

Verificado: `npm run lint` y `npm run build` sin avisos, y en el navegador (Playwright, con
`next start`) en escritorio y móvil (390 px), sin errores de consola.

## Favicon propio: el logo en la pestaña y en Google (2026-09-25)

La pestaña del navegador enseñaba el icono de Vercel (un triángulo blanco en un círculo negro): era
el `app/favicon.ico` de la plantilla de Next.js, que nunca se había cambiado. En Google, junto al
resultado sale un mundo, el icono genérico que pone mientras no tiene el de una web (la web es
nueva). Cuando lo coja, ya será el logo y no el de Vercel.

- `app/favicon.ico` nuevo, hecho a partir de `public/images/Logo.png`, con los mismos tamaños que
  el anterior (16, 32, 48 y 256 px; 37 KB). En el PNG del logo, el interior del hexágono (la franja
  de las estrellas y la línea entre los dos bordes) es transparente: en el favicon se rellena de
  blanco, para que se vea igual que en la barra de navegación, y lo de fuera del hexágono queda
  transparente. Así se ve bien en pestañas claras y oscuras.
- Sin cambios de código: Next.js ya enlaza `app/favicon.ico` en todas las páginas, y la dirección
  del enlace cambia cuando cambia el archivo, así que los navegadores cogen el nuevo en vez del que
  tenían guardado (si alguno sigue enseñando el antiguo, basta con recargar con Ctrl+F5).
- Google cambia el icono de sus resultados cuando vuelve a rastrear la portada, y puede tardar de
  días a semanas. Para acelerarlo, solicitar la indexación de la portada en Search Console
  (`docs/backlog.md`, sección 2).
- Visto de paso: el logo negro casi no se ve sobre el fondo oscuro del pie de página (arreglado en
  la entrada de arriba).

Verificado: `npm run lint` y `npm run build` sin avisos; con `next start`, todas las páginas
enlazan el favicon nuevo y `/favicon.ico` sirve exactamente ese archivo; Chrome (Playwright) lo
decodifica y se ve bien a 16, 32 y 48 px sobre fondo oscuro, gris y blanco.

## Lista única de pendientes: docs/backlog.md (2026-09-25)

Lo que faltaba por hacer estaba repartido entre `current_state.md` ("What's Left"), `seo.md`,
`pre_launch_audit.md`, `roadmap.md` y notas sueltas en otros documentos. Ahora está todo en
`docs/backlog.md`, ordenado por prioridad y con quién hace cada tarea (una persona o la IA). Las
propuestas pendientes de decisión van numeradas para contestarlas con un sí o un no.

- Se añadió lo que no estaba en ninguna lista:
  - el formulario de presupuesto con marca, modelo, peso y longitud, pendiente de que Jorge lo pida;
  - confirmar la situación fiscal de Jorge antes de emitir facturas reales;
  - a nombre de quién está el dominio;
  - los pasos de Search Console, Bing y la ficha de Google;
  - la documentación desactualizada;
  - el mantenimiento periódico (copias de la base de datos, consumo de Render, renovación del
    dominio).
- Se borran las listas antiguas para no confundirse:
  - la sección "What's Left" de `current_state.md` (lo ya hecho se conserva en sus entradas
    fechadas y en este changelog);
  - las propuestas de `seo.md`;
  - `delivery_plan.txt`, el plan de despliegue del 2026-09-20, ya sustituido por
    `deployment_checklist.md`. Su única información que no estaba en otro sitio, la decisión de
    dejar el login de `/admin` sin límite de intentos, pasa a `decisions.md`.
- `pre_launch_audit.md` se conserva porque el código cita sus puntos, con un aviso de que es
  histórico. Los demás documentos remiten al backlog.
- La regla de no hacer nunca `git pull` ni merge desde una copia antigua del repo pasa a
  `deployment_checklist.md` (sección 7), y `AI_GUIDE.md` indica a la IA dónde apuntar lo pendiente.

## Calculadora: enseña las direcciones que ha entendido (2026-09-25)

La calculadora de `/presupuestos` solo mostraba los km y el precio. Cuando el cliente escribe una
dirección a mano sin elegir sugerencia, se usa el primer resultado de Photon, que no siempre es el
que el cliente quería decir. Por ejemplo, "Gran Via 1, Madrid" se entendía como "Avenida de la Gran
Vía del Este 1": el cliente veía un precio sin poder saber que la dirección estaba mal.

- El resultado (`TransportQuoteForm.tsx`) enseña ahora "Recogida" y "Entrega" tal como las ha
  entendido la calculadora, encima de la distancia y el precio y con el mismo estilo. Debajo va un
  consejo: si alguna no es la correcta, elegirla en la lista de sugerencias y volver a calcular.
- No hizo falta tocar la API: `/api/route-distance` ya devolvía `originLabel` y `destinationLabel`,
  pero la web no los mostraba.

Verificado con `npm run lint` y `npm run build` sin avisos y en el navegador (Playwright, con
`next start`) en escritorio y móvil (390 px), sin errores de consola. "Gran Via 1, Madrid" escrita a
mano muestra "Avenida de la Gran Vía del Este 1, Madrid" (486,9 km); eligiendo la sugerencia
"Gran Vía 1, Madrid" y volviendo a calcular, sale bien (492,7 km).

## Dominio propio: gruassanfer.es (2026-09-25)

La web de producción ya se sirve en `https://gruassanfer.es`. Solo hubo cambios de configuración,
no de código: `company.domain` apuntaba ya al dominio desde el 2026-09-23, así que las canónicas,
el sitemap, `robots.txt` y los datos estructurados ya eran correctos. Registros y avisos en
`docs/deployment_checklist.md` (sección 6).

- **DNS en IONOS** (donde se compró el dominio): el registro A del dominio principal apunta a Render
  (`216.24.57.1`), sin registro AAAA, y `www` es un CNAME a `gruassanfer-web.onrender.com`. El
  correo de IONOS (MX, SPF, `autodiscover`) no se tocó.
- **Render**: `gruassanfer.es` y `www.gruassanfer.es` añadidos a `gruassanfer-web`. Render emitió el
  certificado HTTPS y redirige `www` y `http` a `https://gruassanfer.es`.
- **Backend**: `CORS_ORIGINS` pasa a `https://gruassanfer.es,https://gruassanfer-web.onrender.com`.
  La API sigue en `gruassanfer-api.onrender.com`. Al guardar la variable, la API estuvo unos 20 s sin
  responder (502) mientras volvía a desplegarse, como ya advierte el checklist.

Verificado desde fuera: las redirecciones; las 12 URLs del sitemap con 200 y su canónica en el
dominio; las URLs antiguas en inglés con 308; `/admin` como única página con manifest; ninguna
página con el aviso amarillo; y el preflight CORS aceptado desde el dominio y rechazado desde otros
orígenes. Las pruebas funcionales con el móvil (panel instalado, notificaciones, formulario real y
foto) siguen pendientes y se harán ya en el dominio.

## Mapas en producción: identificación propia, Photon primero y respaldo con GPS (2026-09-24)

Tras el primer despliegue, la verificación en Render encontró dos funciones de mapas que fallaban
allí aunque en local funcionaban. La causa se comprobó con peticiones reales desde la Shell de
Render y desde local.

- **"Mi ubicación" fallaba** (502): Photon limita a ratos, con errores 503, las peticiones que
  llegan con el User-Agent genérico de Node, compartido por miles de aplicaciones. Medido en
  local: 3 fallos de 32 con el genérico y 0 de 32 con uno propio. Ahora **todas** las peticiones a
  los servicios de mapas (Photon, Nominatim y OSRM) se identifican como
  `GruasSanferWeb/1.0 (gruassanfer@gmail.com)` desde `lib/httpRetry.ts`, como piden sus normas de
  uso. Antes solo lo hacía Nominatim. De paso, la URL de búsqueda inversa pasa a la forma
  documentada por Photon (`/reverse`, sin barra final).
- **La calculadora con la dirección escrita a mano no calculaba nada** (acababa en "pídelo por
  WhatsApp"). Nominatim responde **429** a Render, con nuestra identificación o sin ella: sus IPs
  de salida son compartidas con otros clientes, que agotan el cupo gratuito, y eso no se puede
  arreglar desde el código. `/api/route-distance` busca ahora el texto libre con Photon (el mismo
  proveedor que el autocompletado) y deja Nominatim solo de reserva.
- **Respaldo con coordenadas GPS** (mejora aprobada): si el navegador da la ubicación pero no se
  encuentra el nombre de la calle, `AddressAutocomplete.tsx` rellena el campo con las coordenadas
  (`41.70940, 0.90860`) y un aviso en ámbar, en vez de mostrar un error y descartarlas. Google Maps
  las entiende igual que una dirección, así que "Ver ruta" lleva hasta el cliente. Afecta a los
  formularios de contacto, la calculadora y `/admin`, que comparten el componente.

Verificado en local: `npm run lint` y `npm run build` sin avisos; búsqueda inversa 10/10 y 12/12;
calculadora con texto libre (Linyola → Lleida, 31,7 km); en el navegador (Playwright, ubicación
simulada), caso normal ("Camí de Tàrrega, Linyola"), caso de fallo forzado (coordenadas y aviso) y
el aviso desaparece al escribir. Límite conocido: con texto libre, Photon se queda con su primer
resultado, que no siempre es el mejor (p. ej. "Gran Via 1, Madrid" → "Avenida de la Gran Vía del
Este 1"). La calculadora solo enseña los km y el precio, no la dirección que ha entendido
(propuesta pendiente en `docs/current_state.md`).

## Preparación del despliegue en Render (2026-09-24)

Día del despliegue: revisión previa, subida a GitHub y todo lo necesario para desplegar en Render.
Guía completa en `docs/deployment_checklist.md` (incluye cómo publicar cambios después), decisión
en `docs/decisions.md` ("Hosting").

- **GitHub al día**: `main` no se podía subir desde la reescritura del historial del 2026-08-28
  (GitHub conservaba el historial antiguo con `node_modules/`). Push forzado con
  `--force-with-lease` tras comprobar commit a commit que los 26 commits del remoto tenían el
  mismo contenido que sus equivalentes locales, salvo `node_modules/`. GitHub ya no tiene
  `node_modules/` en el historial.
- **`render.yaml` (Blueprint)**: las 3 piezas en Fráncfort (UE), en planes de pago: PostgreSQL 18
  sin acceso desde internet; backend con disco persistente de 5 GB montado en `backend/uploads/`
  y `alembic upgrade head` automático antes de cada despliegue; y la web Next.js. Los secretos y
  las URLs se piden al crear el Blueprint en vez de escribirse en el repo.
- **`DATABASE_URL` de Render**: Render la da como `postgresql://...` y, con ese prefijo,
  SQLAlchemy busca el driver `psycopg2`, que no está instalado, así que el backend no habría
  arrancado. `app/config.py` le añade el driver del proyecto (`postgresql+psycopg://`); la URL
  local no cambia.
- **Antispam detrás del proxy de Render**: uvicorn arranca con
  `--proxy-headers --forwarded-allow-ips='*'`. Sin eso, todas las peticiones parecerían venir de
  la IP privada del proxy, que el limitador exime, y el antispam no haría nada. Probado en local
  con el comando exacto: el 6.º envío de la misma IP pública recibe 429 y otra IP no se ve
  afectada.
- **Sin `/docs` en producción**: nuevo ajuste `ENABLE_API_DOCS` (`true` por defecto en local,
  `false` en `render.yaml`) que quita `/docs`, `/redoc` y `/openapi.json`.
- **Manifest de la PWA solo en `/admin`**: `app/manifest.ts` es un archivo especial que Next.js
  enlaza en todas las páginas, así que un cliente con Android podía instalar
  "Grúas Sánfer - Panel" desde la web pública. Pasa a `app/admin/manifest.webmanifest/route.ts`,
  enlazado solo desde `app/admin/page.tsx` (`metadata.manifest`). Mismo contenido.
- **Claves VAPID**: nuevo `backend/generate_vapid_keys.py`. `backend/.env.example` remitía a un
  comando "completo" en este changelog que nunca existió.
- **Política de privacidad**: nombra a Render (Render Services, Inc.) como proveedor que aloja la
  web, el servidor y la base de datos en Fráncfort, con las garantías de las transferencias
  internacionales (Marco de Privacidad de Datos UE-EE. UU. y cláusulas contractuales tipo).
- **Revisado, sin cambios necesarios**: todas las fechas se guardan con zona horaria y el backend
  usa UTC explícito, así que el servidor en UTC de Render no las desplaza. Todas las fechas se
  formatean en el navegador. `package-lock.json` incluye los binarios de Linux que necesita
  compilar la web en Render. Encontrado de paso y anotado en `docs/current_state.md`: el año del
  número de factura sale de la hora UTC.

Verificado: `npm run lint` y `npm run build` sin avisos; la build servida con `next start` enlaza
el manifest solo en `/admin` (`/`, `/contacto` y `/servicios` ya no) y la URL antigua da 404; el
backend responde 200 en `/docs` en local y 404 con `ENABLE_API_DOCS=false`, con `/health` y la
API pública funcionando; `render.yaml` validado como YAML.

## Página por servicio, URLs en español, encabezados SEO y textos legales (2026-09-23)

Segunda parte de la revisión SEO del mismo día (entrada de más abajo): las 4 propuestas grandes
aprobadas por el propietario (1, 2, 3 y 7 de esa revisión), más el dominio definitivo. Verificado
con `npm run lint` y `npm run build` sin avisos, el HTML real de las 12 páginas públicas servido
por `next start` (título, canónica, imagen de vista previa y h1 de cada una), las redirecciones y
pruebas en el navegador (Playwright) en escritorio y móvil, sin errores de consola.

- **Dominio**: `company.domain` pasa a `https://gruassanfer.es` (elegido, pendiente de compra).
  Canónicas, sitemap, robots, vistas previas y datos estructurados ya salen con él.
- **Una página por servicio** (`app/servicios/[slug]/page.tsx`, 5 páginas generadas como HTML
  estático con `generateStaticParams`; cualquier otro slug da 404). Cada una tiene su título y
  descripción para Google, h1, presentación, "¿Cuándo lo necesitas?", "Qué incluye", datos
  prácticos (disponibilidad, zona, pagos, teléfono), preguntas frecuentes propias, enlaces al resto
  de servicios y botones de WhatsApp (con el mensaje ya escrito), formulario y, en transporte,
  calculadora. El contenido vive en `services` (`app/lib/company.ts`, nuevos campos `seoTitle`,
  `seoDescription`, `heading`, `intro`, `faqs`) y sale solo de datos de
  `docs/company_information.md` — **conviene que el propietario lo lea antes del lanzamiento**.
  La portada, `/servicios`, el pie y cada página de servicio enlazan a ellas.
- **Iconos de servicio compartidos** (`app/components/serviceIcons.ts`, por slug): antes la misma
  lista de iconos estaba repetida en dos componentes y dependía del orden de `services`; ahora la
  usan la portada, `/servicios` y las páginas de servicio.
- **URLs en español**: `/services` → `/servicios`, `/about-us` → `/sobre-nosotros`, `/contact` →
  `/contacto`, `/privacy-policy` → `/politica-de-privacidad`. Las antiguas redirigen con 308
  (`redirects()` en `next.config.ts`, conservando `?servicio=...`). Actualizados todos los enlaces
  internos, el sitemap y los datos estructurados; "Servicios" queda marcado en el menú también en
  las páginas de cada servicio.
- **Encabezados con palabras clave**: el h1 de la portada mantiene la marca igual de grande y añade
  "Grúa y auxilio en carretera en Lleida" debajo; "Nuestros Servicios" → "Servicios de grúa y
  asistencia en carretera" (portada y `/servicios`); "Zona de cobertura" → "Grúa en Lleida,
  Cataluña y toda España"; "Contáctanos" → "Pide tu grúa 24 horas" (con una frase de
  introducción); "Presupuestos" → "Presupuesto de grúa y transporte de vehículos"; antetítulo
  "Empresa familiar de grúas · Linyola (Lleida)" en `/sobre-nosotros`; y "¿Necesitas una grúa
  ahora mismo?" en el bloque final de llamada a la acción.
- **Legal**:
  - Nuevo **Aviso legal** (`/aviso-legal`) con los datos identificativos que exige el art. 10 de la
    LSSI-CE. Sustituye a "Términos y condiciones" (`/terms-conditions` redirige aquí), cuyo contenido
    se conserva; la cláusula de jurisdicción ya no excluye el fuero del consumidor.
  - **Política de privacidad** reescrita según el RGPD: responsable, datos tratados (incluidos los del
    ERP: DNI, vehículo, fotos, firma), finalidades con su base legal, plazos de conservación,
    destinatarios (aseguradora, DGT/centro autorizado en las bajas, Agencia Tributaria, proveedores
    técnicos, servicios de mapas de OpenStreetMap), derechos y reclamación ante la AEPD. El apartado
    de cookies (enlazable como `#cookies`) ahora menciona también las cookies que puede instalar el
    mapa de Google Maps incrustado.
  - **Información básica de protección de datos** bajo los formularios de contacto y de reseñas
    (la "primera capa" que exige el RGPD donde se recogen los datos).
  - Pie de página: "Aviso legal · Política de privacidad · Cookies"; el aviso de cookies enlaza al
    apartado de cookies.
  - Los textos legales son una base sólida, pero no sustituyen la revisión de un profesional; y el
    apartado de proveedores debe revisarse cuando se elija el hosting (ver
    `docs/deployment_checklist.md`).

## Revisión SEO completa antes del lanzamiento y pequeños arreglos (2026-09-23)

Revisión de todo el proyecto (docs, web pública, `/admin` y backend) con el SEO local como
prioridad. Solo se aplicaron cambios pequeños que no alteran el diseño ni el funcionamiento; los
cambios grandes quedan como propuestas pendientes de decisión (ver `docs/seo.md`). Verificado con
`npm run lint` (sin avisos), `npm run build` y el HTML real de cada página servido por `next start`,
más pruebas en el navegador (Playwright) de las páginas y flujos tocados.

**SEO**

- **Títulos con la marca duplicada**: cada página ponía "... - Grúas Sánfer" en su título y el
  layout le añadía otra vez " | Grúas Sánfer" ("Contacto - Grúas Sánfer | Grúas Sánfer"). Ahora cada
  página pública tiene un título y una descripción propios, sin repetir la marca y orientados a lo
  que se busca ("Grúa 24 horas en Lleida y auxilio en carretera | Grúas Sánfer", etc.).
- **URL canónica** (`alternates.canonical`) en todas las páginas públicas: antes no había ninguna,
  y `/contact?servicio=...` contaba para Google como una página distinta de `/contact`.
- **Vista previa al compartir**: todas las páginas se compartían con el título, la descripción y la
  URL de la portada (el `openGraph` del layout se heredaba entero). El layout ya solo define lo común
  y Next.js rellena el título/descripción de cada página. No se define `openGraph` por página a
  propósito: Next.js lo sustituiría entero y la página perdería la imagen de
  `app/opengraph-image.tsx` (comprobado en el código de Next.js y en la build).
- **`sitemap.xml` y `robots.txt` generados** (`app/sitemap.ts`, `app/robots.ts`) a partir de
  `company.domain`, en vez de ficheros escritos a mano en `public/` con el dominio repetido. El
  dominio real se cambia ahora en un solo sitio. El sitemap ya no lleva fechas `lastmod` manuales
  (se habían quedado desactualizadas).
- **Datos estructurados ampliados** (`StructuredData.tsx`): logo, fotos reales de la grúa,
  fundador, zona de servicio estructurada, formas de pago, los 5 servicios (salen de `services` en
  `company.ts`) y un bloque `WebSite` para el nombre del sitio en Google. Se escapa `<` en el JSON
  como recomienda Next.js.
- **El formulario de contacto ya llega en el HTML inicial**: usaba `useSearchParams()`, que en una
  página estática hace que el componente se pinte solo en el navegador; Google y el visitante veían
  un "Cargando..." que después empujaba el resto de la página hacia abajo. El servicio preseleccionado
  (`?servicio=...`) se lee ahora de `window.location`. Probado entrando directamente y con navegación
  interna desde `/services`.
- En `/services`, los nombres de los servicios pasan de `h3` a `h2` (y sus subapartados de `h4` a
  `h3`), sin cambio visual: eran encabezados principales de la página colgando directamente del `h1`.
- La portada espera como máximo 3 s a las reseñas del backend (`ReviewsCarousel.tsx`): sin límite,
  un backend lento o arrancando en frío dejaba la página más importante cargando indefinidamente.
- Enlaces internos que recargaban la página entera (`<a>`) pasan a `<Link>`: botón "Ver servicios"
  del hero, "Solicitar" en `/services`, "Contáctanos" en `/about-us`, enlaces legales del footer y
  del aviso de cookies. `Footer.tsx` deja de ser componente de cliente (no lo necesitaba).
- `data-scroll-behavior="smooth"` en `<html>`: desde Next.js 16, sin él cada cambio de página hacía
  un scroll animado hasta arriba por el `scroll-behavior: smooth` de `globals.css`.

**Arreglos**

- `/admin`: el aviso de "sin conexión" de `useAdminApi.ts` creaba `new Response(null, { status: 0 })`,
  que lanza un `RangeError` (solo se admiten estados 200-599), así que volvía a lanzar la excepción
  que pretendía evitar. Ahora usa `Response.error()`.
- Firma del cliente (`SignaturePad.tsx`): en móviles estrechos el canvas se muestra más pequeño que
  su tamaño interno (320 px) y el trazo salía desplazado respecto al dedo. Ahora se escala.
- `/about-us`: el recuadro rojo que aparece al pasar el ratón por una tarjeta de "Lo que nos mueve"
  tapaba la rejilla entera en vez de su tarjeta cuando no había animación (p. ej. con "reducir
  movimiento" activado), porque la tarjeta no tenía `position: relative`.
- Calculadora de presupuestos (`/api/route-distance`): la petición a OSRM no tenía timeout ni
  captura de errores (un fallo de red daba un 500 genérico) y un cuerpo JSON inválido también daba
  500. Ahora usa `fetchWithRetry` como el resto de servicios de mapas y responde 400/502 con mensaje.
- Errata en `/terms-conditions` ("consequenciales"), títulos de pestaña de `/admin` con la marca
  duplicada, y los 3 avisos de ESLint por `<img>` dentro de `ImageResponse` (ahí no existe
  `next/image`).
- `frontend/.gitignore` ignoraba `frontend/.env.example` (regla `.env*`), aunque la documentación
  remite a ese archivo: ahora se versiona (no contiene valores reales). **Pendiente de añadirlo a
  git a mano.**

**Limpieza**: borrados archivos sin ninguna referencia: los 5 SVG de ejemplo de `create-next-app`
en `public/`, las 6 imágenes `public/media/placeholder-*.jpg` (cajas grises sustituidas por
`ImagePlaceholder.tsx` el 2026-08-27), el script que las generaba (`create-placeholders.js`) y el
`.env.example` vacío de la raíz.

## Fix real: el formulario de contacto decía "enviado" pero el mensaje no llegaba (2026-09-21)

Seguimiento de la entrada de más abajo (mismo día, "el autocompletado rompía el envío"): el
propietario probó de nuevo y seguía sin funcionar. Con más detalle del síntoma real — el
formulario mostraba el mensaje de éxito, pero el mensaje nunca llegaba al panel — la causa era otra
distinta, no la del campo controlado por React (esa era una mejora real que se queda, pero no era
la culpable de este síntoma en concreto).

- **Causa real**: el campo trampa antispam (invisible, para detectar bots) se llamaba `website`
  tanto en el frontend como en el backend (`ContactForm.tsx`, `ReviewForm.tsx`, `schemas.py`,
  `routers/contact.py`, `routers/reviews.py`). Si ese campo llega relleno, `routers/contact.py`
  responde 201 (éxito) **sin guardar nada**, a propósito, para no darle pistas a un bot de que fue
  detectado — pero eso significa que si el campo se rellena por error (no por un bot), el
  formulario dice "enviado" de forma indistinguible de un envío real que sí se guardó. Un nombre de
  campo como `website` es precisamente el tipo de nombre que el autocompletado del navegador (o
  alguna extensión de gestión de contactos/CRM instalada) puede reconocer como un campo real y
  rellenar por su cuenta, disparando la trampa con un envío legítimo del propietario.
- **Arreglo**: el campo trampa se renombra a `hp_check` en los cinco sitios de arriba — un nombre
  sin significado real que ningún autocompletado va a intentar rellenar por iniciativa propia, pero
  que un bot que rellena "todos los campos que encuentre" sigue disparando igual (la protección
  antispam sigue funcionando exactamente igual contra eso). Además, ahora se deja un aviso en los
  logs del servidor cada vez que la trampa se dispara (`logger.warning`, mismo patrón que los
  avisos de `CORS_ORIGINS`/VAPID en `config.py`) — antes era 100% silencioso, así que si esto volviera
  a pasar por cualquier otro motivo, quedaría constancia en vez de perderse sin dejar rastro.
- **Verificado end-to-end en el navegador real y directamente contra el backend**: un envío normal
  por el formulario real llega y aparece en `/admin → Formularios` (confirmado en la base de
  datos); un envío con el campo trampa relleno a propósito (simulando un bot) sigue respondiendo
  201 sin guardar nada, exactamente igual que antes — la protección antispam no ha cambiado de
  comportamiento, solo el nombre del campo que la dispara. Datos de prueba borrados al terminar.

## Fix: el autocompletado de contactos del navegador rompía el envío del formulario público (2026-09-21)

El propietario reportó que al usar el autocompletado de Chrome en el campo "Nombre completo" del
formulario de contacto (la sugerencia que junta nombre y correo), el correo no se rellenaba —
detalle que no le preocupaba — pero que, más importante, el formulario dejaba de enviarse
correctamente después de eso. Reproducido a mano en el navegador simulando el mismo fallo que
provoca el autocompletado real (ver más abajo) y confirmado con la petición de red real antes y
después del arreglo.

- **Causa real**: `name`, `email` y `phone` en `ContactForm.tsx` eran campos controlados por React
  (`value={formData.name}`). El autocompletado del navegador a veces rellena un campo escribiendo
  directamente en el DOM sin disparar el evento `input` que React necesita para enterarse —le pasa
  sobre todo al campo que se rellena "de refilón" (típicamente el correo, cuando el usuario hace
  clic en Nombre) más que al que se clica directamente. Eso ya era un problema en sí, pero el fallo
  real iba más allá: en cuanto el usuario tocaba **cualquier otro campo** del formulario (elegir el
  tipo de vehículo, por ejemplo), React volvía a renderizar y, como su estado interno seguía
  pensando que el campo estaba vacío, **borraba el texto que el navegador acababa de rellenar** —
  visible en pantalla, no solo un problema al enviar. Reproducido de forma controlada: poner un
  valor en el campo saltándose el evento de React (igual que hace a veces el autocompletado) y
  luego interactuar con el desplegable de "Tipo de vehículo" borraba Nombre y Correo antes incluso
  de llegar al botón de enviar.
- **Arreglo**: `name`, `email`, `phone` y el campo trampa antispam (`website`) dejan de ser campos
  controlados por React — ya no tienen `value={...}` ligado al estado, así que React nunca vuelve a
  escribir (ni borrar) su contenido en cada render, venga de donde venga (a mano o autocompletado).
  El teléfono conserva el filtrado de caracteres no numéricos mientras se escribe, pero ahora de
  forma imperativa sobre el propio campo. Al enviar, `handleSubmit` lee los cuatro directamente del
  DOM (`new FormData(formulario)`) en vez de depender del estado de React — así el valor enviado es
  siempre el que se ve en pantalla en el momento de pulsar "Enviar", sin ninguna ventana en la que
  puedan desincronizarse. De paso se añadieron los atributos `autoComplete="name"/"email"/"tel"`
  correctos (antes no tenían ninguno), que es lo que hace que el navegador use su autocompletado
  estándar (más fiable disparando eventos) en vez de sus heurísticas genéricas.
- **Verificado end-to-end en el navegador real**: reproducido el fallo original (campo rellenado
  saltándose el evento de React + interacción con otro campo → Nombre y Correo se quedaban vacíos y
  el navegador bloqueaba el envío por validación nativa) antes del arreglo, y confirmado que tras el
  arreglo el mismo escenario ya no borra nada y la petición real a `POST /contact-messages` llega
  con los datos correctos (201, guardado en la base de datos, sin activar la trampa antispam). Dato
  de prueba borrado al terminar.
- **`ReviewForm.tsx` usa el mismo patrón de campo trampa pero no tiene campo de correo** (solo
  nombre, sin `name` HTML ni autocompletado activado) — no está expuesto al mismo escenario
  reportado, así que no se ha tocado en esta sesión.

## Fix: el login de /admin expulsaba con "Sesión caducada" aunque las credenciales fueran correctas (2026-09-21)

El propietario reportó que no podía entrar en `/admin`: escribía usuario y contraseña correctos y
el panel lo devolvía al login con "Sesión caducada, vuelve a iniciar sesión." Reproducido en el
navegador real (no simulado) con las credenciales reales de `backend/.env`, capturando las
peticiones de red reales de la sesión de login.

- **Causa real: efecto secundario del cambio a notificaciones push real de más abajo (mismo día),
  no un problema del login en sí.** `handleLogin` (`AdminContent.tsx`), justo después de guardar la
  sesión con `setAuthHeader(header)`, llamaba a `subscribeToPush()` para pedir permiso de
  notificaciones. Pero `subscribeToPush` es una función ya construida en el render *anterior* — el
  de la pantalla de login, donde `authHeader` todavía era `null` — y `setAuthHeader` solo programa
  un nuevo render, no actualiza esa función ya creada en el momento en que se la llama. El resultado:
  `POST /admin/push/subscribe` viajaba con una cabecera `Authorization` vacía, el backend la
  rechazaba correctamente con 401, y ese 401 pasaba por el mismo manejador compartido que usan
  todas las peticiones de `/admin` para detectar "la sesión ha caducado" — que borraba la sesión
  recién creada y devolvía al usuario al login, aunque el login original (con las credenciales
  correctas) hubiera funcionado perfectamente unas líneas antes.
- **Arreglo**: `usePushNotifications.ts`'s `subscribe()` acepta ahora una cabecera de autorización
  explícita opcional, que sustituye a la que trae por defecto. `AdminContent.tsx` se la pasa
  (`subscribeToPush(header)`) usando la cabecera recién construida en el propio `handleLogin`, en
  vez de depender de que el hook ya se haya actualizado. Nada más cambió del flujo de notificaciones
  (permiso, suscripción, guardado en `push_subscriptions`).
- **Verificado end-to-end en el navegador real**: login con las credenciales de `backend/.env`
  confirmando en la petición de red que `/admin/contact-messages` responde 200 (login válido) y que
  `/admin/push/subscribe` ya no responde 401; el panel se queda dentro en vez de expulsar al login,
  y la suscripción push se crea correctamente (`registration.pushManager.getSubscription()` no
  vacío, permiso `granted`).

## Notificaciones push reales al conductor (Fase 4, parcial) (2026-09-21)

El propietario reportó que al conductor no le llegaba ningún aviso al recibir un formulario de
contacto. La causa no era de despliegue: lo que existía (`AdminContent.tsx`) era un polling cada
45 s + `Notification` del navegador, que solo funciona con el panel `/admin` abierto en una
pestaña — exactamente lo que ya advertían `docs/roadmap.md` y una entrada anterior de este mismo
Changelog ("no es lo mismo que una notificación push real"). Con el conductor trabajando y sin la
pestaña abierta, era imposible que saltara nada. Se sustituye por Web Push real (VAPID + Service
Worker) — la Fase 4 del roadmap, hasta ahora sin empezar — acotada a notificaciones + instalación,
dejando el soporte offline fuera de esta tarea.

- **Backend**: nueva tabla `push_subscriptions` (migración `42f2c615cdd7`) y `app/push.py`
  (`pywebpush`, nueva dependencia en `requirements.txt`) que envía el push a todos los dispositivos
  suscritos — en la práctica, el móvil del conductor. `POST /contact-messages` (`app/routers/
  contact.py`) dispara el aviso justo después de guardar el mensaje, sin poder tumbar el envío del
  formulario si el push falla (timeout corto, excepciones capturadas). Nuevos endpoints
  `POST /admin/push/subscribe` y `/unsubscribe`. Claves VAPID en `VAPID_PUBLIC_KEY`/
  `VAPID_PRIVATE_KEY`/`VAPID_SUBJECT` (`backend/.env`, `config.py` avisa en los logs si faltan en
  vez de fallar — igual que el aviso ya existente de `CORS_ORIGINS`).
- **Frontend**: `app/manifest.ts` (Next.js genera `/manifest.webmanifest` solo) hace instalable el
  panel `/admin` como app — icono generado con `next/og` desde `Logo.png` (`app/lib/pwaIcon.tsx`,
  mismo enfoque que `app/apple-icon.tsx` ya usaba), `start_url` apunta directo a `/admin`. Nuevo
  `public/sw.js` (mínimo: muestra la notificación al recibir el push, enfoca/abre `/admin` al
  tocarla) y `app/admin/usePushNotifications.ts` (registra el service worker, pide permiso y
  suscribe con la clave pública `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, reutilizando `useAdminApi` para
  mandar la suscripción al backend). Sustituye por completo el polling + `Notification` antiguo en
  `AdminContent.tsx` — el indicador de campana ("Activar notificaciones" / "bloqueadas") se
  mantiene, ahora respaldado por push real. `next.config.ts` añade `Cache-Control: no-cache` a
  `/sw.js` para que el navegador no sirva una versión vieja del service worker indefinidamente.
- **Verificado end-to-end en el navegador** (Playwright/Chrome real, no simulado): login →
  "Activar notificaciones" → permiso concedido → suscripción creada y guardada en
  `push_subscriptions` (endpoint real de `fcm.googleapis.com`, confirmando que esto es
  efectivamente "el push de Google" al que se refería el propietario) → envío de un formulario de
  contacto real vía la API pública → el service worker recibe el push y muestra la notificación
  ("Nuevo formulario de contacto" / nombre del cliente), confirmado con
  `registration.getNotifications()`. Datos de prueba borrados al terminar.
- **Nota de seguridad de esta sesión**: el par de claves VAPID generado para desarrollo local se
  mostró en texto plano en una salida de terminal de esta conversación (para poder copiarlo a
  `backend/.env`). No es una contraseña ni da acceso a nada por sí sola (solo firma los envíos push
  de esta app), pero si se quiere evitar cualquier duda, regenerar un par nuevo es tan sencillo
  como repetir el comando de `backend/.env.example` y sustituir los tres valores en
  `backend/.env` + `frontend/.env.local`.
- **Pendiente para completar la Fase 4** (ver `docs/roadmap.md`): soporte offline. La instalación
  en el móvil y las notificaciones push ya están cubiertas.

## Fix: seguía "sin llegar nada" tras el arreglo anterior — límite antispam agotado (2026-09-21)

El propietario reportó que, tras el arreglo de más abajo (mismo día), seguía sin llegarle nada al
enviar el formulario, y que probando desde fuera de `localhost` (por la IP de red local) ni
siquiera conectaba con el backend. Investigación end-to-end (backend directo, base de datos, y el
formulario real en el navegador con Playwright) encontró la causa real de la primera parte y deja
documentada, pero sin poder arreglarse desde código, la segunda:

- **Causa real de "no llega nada": el límite antispam (5 envíos/hora por IP, `RateLimiter` en
  `app/rate_limit.py`) se agota con las pruebas repetidas del propio desarrollo**, no con tráfico
  real. Es un contador en memoria del proceso — no se reinicia hasta reiniciar el backend o esperar
  una hora completa — así que después de las varias pruebas de la sesión anterior (y de esta), tanto
  el propietario como yo nos quedamos bloqueados durante horas aunque el código funcionara
  perfectamente. Confirmado end-to-end: un envío real desde el navegador SÍ llegó a la base de datos
  (`contact_messages` id 38) cuando el límite aún tenía hueco; los intentos siguientes devolvían
  `429` con el mensaje correcto ("demasiadas solicitudes..."), pero un propietario probando varias
  veces seguidas lo sigue viendo como "sigue roto".
  **Arreglo**: `app/rate_limit.py` ahora exime de este límite a cualquier IP de red local/loopback
  (`ipaddress.ip_address(...).is_private` — cubre `127.0.0.1`, `192.168.x.x`, `10.x.x.x`,
  `172.16-31.x.x`), el mismo criterio de "red local = desarrollo" que ya usaba el
  `allow_origin_regex` de CORS en `app/main.py`. En producción no cambia nada (ningún visitante
  real llega con una IP privada). **Pendiente de que el arreglo surta efecto**: requiere reiniciar
  el proceso de backend (parar y volver a lanzar `start-server.bat`) para que cargue el código
  nuevo — no pude reiniciarlo yo mismo: el proceso que tenía el puerto 8000 ocupado seguía
  respondiendo pero no aparecía en ninguna herramienta de gestión de procesos que probé (`Get-Process`,
  `tasklist`, `taskkill`, WMI), aunque sí era visible a nivel de socket (`netstat`/`Get-NetTCPConnection`)
  — consistente con un proceso lanzado desde la sesión de escritorio real del propietario, fuera del
  alcance de la sesión en la que se ejecutan mis herramientas de terminal.
- **"Ni siquiera conecta" desde el móvil por la IP de red local — probable aislamiento de red, no
  de código**: la Wi-Fi activa en el ordenador de pruebas es una red `eduroam` (categorizada como
  red "Pública" por Windows). Las redes eduroam suelen tener "aislamiento de cliente" (AP/client
  isolation) activado a propósito, que bloquea la conexión directa entre dos dispositivos de la
  misma red — el backend y el frontend están correctamente configurados y accesibles desde el
  propio ordenador por su IP de red (verificado con `curl`), y el firewall de Windows ya permite
  Node/Python en ambos perfiles de red, así que si el móvil no puede ni conectar, lo más probable es
  que sea la propia red Wi-Fi bloqueando el tráfico entre dispositivos, algo que no se puede
  arreglar desde el código de este proyecto. El ordenador tiene Tailscale instalado — conectar
  también el móvil a la misma red Tailscale y probar con esa IP en vez de la de la Wi-Fi evitaría el
  aislamiento; alternativa más simple para una prueba puntual: usar el propio móvil como punto de
  acceso (hotspot) para el ordenador en vez de la red eduroam.
- **Se revisó también, sin encontrar problema**: el `honeypot` antispam (`website`) de ambos
  formularios — riesgo teórico de que un gestor de contraseñas lo rellene solo y tire el mensaje en
  silencio (devuelve 201 sin guardar) — no se reprodujo en pruebas reales en el navegador. Y el
  arreglo de "el desplegable de sugerencias tapa el botón Enviar" del punto de más abajo sigue
  funcionando correctamente en pruebas limpias y verificadas.

## Fix: los formularios no se enviaban (móvil y localhost) (2026-09-21)

El propietario reportó que ningún formulario se enviaba, ni desde el móvil ni en el ordenador en
local. Investigación encontró **cuatro problemas distintos** apilados; los cuatro estaban
contribuyendo a la vez y hacía falta corregir los cuatro para que "funcione de verdad":

- **Bug real de interfaz, afectaba también al ordenador**: el desplegable de sugerencias de
  `AddressAutocomplete.tsx` (usado en el campo de ubicación de `ContactForm.tsx` y
  `TransportQuoteForm.tsx`) y el de `SearchSelect.tsx` (selector de cliente/vehículo en
  `/admin`) se dibujaban con `position: absolute`, flotando por encima del resto del formulario.
  Si el desplegable seguía abierto al pulsar el botón siguiente (p. ej. "Enviar Solicitud"
  justo después de escribir la ubicación, el caso más normal de uso), el toque/clic caía
  físicamente sobre el desplegable, no sobre el botón — el formulario no hacía nada. Al quitar el
  `position: absolute` (el desplegable ahora empuja el resto del formulario hacia abajo, no lo
  tapa) apareció un segundo problema relacionado: cerrar el desplegable en el evento `mousedown`
  desplazaba el botón de sitio a mitad del propio clic, y el navegador tampoco completaba el clic.
  Solución final: desplegable en flujo normal (no `absolute`) **y** cierre en el evento `click`
  (que llega después de que el clic sobre el botón ya se haya resuelto), en ambos componentes.
  Verificado en el navegador (Playwright): escribir una ubicación, dejar el desplegable abierto y
  pulsar "Enviar Solicitud" en el mismo gesto ahora completa la petición (`201 Created`) a la
  primera, antes fallaba de forma silenciosa.
- **El móvil no encontraba el backend**: `frontend/next.config.ts` fijaba `allowedDevOrigins` a
  `192.168.1.*`, pero la IP real de esta red es de otro rango (`172.16.x.x`) — Next.js bloqueaba
  en desarrollo las peticiones a sus recursos internos desde el móvil, así que la página nunca
  terminaba de hidratarse. Ahora `next.config.ts` calcula esa lista automáticamente a partir de
  las interfaces de red del ordenador (`os.networkInterfaces()`), así que no hay que volver a
  tocarla cuando cambie de red.
- **El backend no escuchaba fuera del propio ordenador**: `uvicorn` arrancaba con su host por
  defecto (`127.0.0.1`), que rechaza cualquier conexión que no venga de la misma máquina — el
  móvil no podía llegar a la API aunque todo lo demás estuviera bien. `backend/README.md`,
  `backend/start-server.bat` y la raíz `README.md` ahora arrancan con `--host 0.0.0.0`.
- **CORS y la URL del backend asumían siempre "localhost"**: `frontend/app/lib/api.ts` añade
  `getClientApiUrl()`, usada por los formularios y el panel `/admin` — sin
  `NEXT_PUBLIC_API_URL` configurado, en desarrollo resuelve la API con el mismo host desde el que
  se cargó la página (funciona igual en el ordenador que desde el móvil por IP local) en vez de
  asumir siempre `localhost` (que en un móvil apunta al propio móvil). `ConfigWarningBanner.tsx`
  se limitó a producción para no dar un falso aviso durante estas pruebas en local.
  `backend/app/main.py` añade un `allow_origin_regex` que admite cualquier IP de red local
  (192.168.x.x, 10.x.x.x, 172.16-31.x.x) en el puerto 3000, para no tener que editar
  `CORS_ORIGINS` a mano cada vez que cambia de WiFi.
- **Efecto colateral detectado durante las pruebas, no un bug**: el límite antispam (5
  envíos/hora por IP, ver `docs/pre_launch_audit.md`) se agota fácilmente probando el formulario
  varias veces seguidas durante el desarrollo, y hasta ahora se mostraba con el mismo mensaje
  genérico que un fallo real ("inténtalo de nuevo en unos minutos", cuando la espera real puede
  ser de hasta una hora) — parecía que el formulario seguía roto. `ContactForm.tsx` y
  `ReviewForm.tsx` ahora distinguen la respuesta `429` con un mensaje propio.

## Fix: insignia del icono recortada por la foto en /services (2026-09-19)

El propietario reportó que los iconos de las tarjetas de servicio se veían "por debajo de las
imágenes" y cortados. Causa: el contenedor de la foto usa `position: relative` (lo exige
`next/image` con `fill`), mientras que el contenedor de texto donde vive la insignia no tenía
ninguna posición (`static`). Por las reglas de pintado de CSS, un elemento posicionado se dibuja
siempre por encima de cualquier contenido no posicionado dentro del mismo contexto de apilamiento
— sin importar el orden en el HTML —, así que la foto tapaba la mitad superior del círculo aunque
viniera antes en el markup. Arreglado añadiendo `relative z-10` a la propia insignia
(`app/services/page.tsx`) para que también participe como elemento posicionado y se pinte después
(encima) de la foto. Verificado visualmente en el navegador: el círculo ahora se muestra completo,
en rojo sólido, superpuesto correctamente sobre el borde inferior de cada foto.

## /services: rediseño visual de las tarjetas (2026-09-19)

Seguimiento del punto anterior — las tarjetas seguían siendo planas (foto + texto + lista con
viñetas por defecto) comparadas con el resto del sitio, que usa un lenguaje visual consistente
(eyebrow en mayúsculas, iconos en círculo rojo, `AnimatedFeatureSection` para scroll-reveal,
hover con elevación). `app/services/page.tsx` ahora reutiliza ese mismo lenguaje en vez de
inventar uno nuevo (Rule 7 / Rule 11):

- Eyebrow "TODOS LOS SERVICIOS" sobre el `<h1>`, mismo patrón que `WhyChooseUs.tsx`/`HowWeWork.tsx`.
- Cada tarjeta muestra el mismo icono que ya se usa para ese servicio en `MainServices.tsx` (home),
  como una insignia circular roja superpuesta sobre la foto — refuerzo visual, no información
  nueva, y consistente entre ambas páginas.
- La foto tiene un ligero zoom al pasar el ratón (`group-hover:scale-105`) y un degradado sutil,
  igual que las fotos de `/about-us`.
- "Qué incluye" pasó de una lista con viñetas a una lista con icono de check en rojo; "Cuándo lo
  necesitas" ahora vive en una caja gris diferenciada, más fácil de escanear.
- Toda la rejilla entra envuelta en `AnimatedFeatureSection` (ya usado en el resto del sitio) para
  el mismo scroll-reveal que las demás secciones — antes era la única sección "estática" del sitio.
- Verificado visualmente en el navegador (Playwright) y con `npm run lint` / `npm run build` limpios.

## /services menos vacía: intro y CTA final (2026-09-19)

`app/services/page.tsx` era solo un `<h1>` seguido de la rejilla de tarjetas, sin más contenido
antes ni después — se sentía corta comparada con el resto de páginas del sitio. Dos añadidos
mínimos, reutilizando lo que ya existía en vez de crear componentes nuevos (Rule 7):

- Una frase corta bajo el título ("Disponibles 24/365: dinos cuándo y dónde lo necesitas y allí
  estaremos."), usando `company.hoursShort` ya existente en `frontend/app/lib/company.ts`.
- `FinalCTA.tsx` (el mismo componente que cierra la home) al final de la página, para que no
  termine en seco justo después de la última tarjeta de servicio.
No se copiaron otras secciones de la home (`HowWeWork`, `WhyChooseUs`, `TrustBar`) para no
resultar repetitivo a quien ya las vio en `/`.

## Fotos reales de servicios y zoom del mapa de cobertura (2026-09-19)

- **Fotos de los 5 servicios**: el propietario añadió las fotografías reales a
  `frontend/public/images/` (`asistenciaencarretera.jpg`, `arranquebateria.jpg`, `cambirodes.jpg`,
  `transportedevehiculos.jpg`, `bajadel-vehiculo.jpg`). Cada `ServiceInfo` en
  `frontend/app/lib/company.ts` ganó un campo `image` con su ruta, y `/services`
  (`app/services/page.tsx`) las renderiza con `next/image` en vez del `ImagePlaceholder.tsx`
  genérico que se usaba mientras no había fotos. Cierra el punto pendiente equivalente en
  "Website content still pending from the owner" de `docs/current_state.md`.
- **Mapa de "Zona de cobertura" (portada) menos ceñido a Linyola**: el zoom fijo en
  `CoverageArea.tsx` (`zoom={11}`) dejaba el mapa tan cerca del pueblo que no comunicaba que el
  servicio de transporte es internacional. Bajado a `zoom={4}` (nivel continental en la escala de
  Google Maps) para que se vea toda Europa mientras el pin sigue marcando Linyola como sede — el
  `GoogleMapEmbed` sigue centrando y marcando el mismo `query`, solo cambia el nivel de zoom. El
  mapa de `/contact` no se tocó (usa el zoom por defecto, 13, correcto para mostrar la dirección
  exacta).

## Auditoría pre-lanzamiento: cierre de los puntos 🔴/🟡/🟢 (2026-08-28)

Repaso de `docs/pre_launch_audit.md` punto por punto con el propietario (estado detallado al
final de ese documento). Todavía en local, sin desplegar.

**🔴 No está bien / roto**

- **`NEXT_PUBLIC_API_URL`/`CORS_ORIGINS` a localhost por defecto**: ya no falla en silencio. Nuevo
  `frontend/app/components/ConfigWarningBanner.tsx` detecta en el navegador si la web se sirve
  desde un dominio real pero la API sigue apuntando a `localhost` y muestra un aviso amarillo fijo
  en toda la web. En el backend, `app/config.py` deja un warning en los logs al arrancar si
  `CORS_ORIGINS` se quedó en su valor por defecto.
- **`node_modules/` de la raíz commiteado a git**: era un `npm install` de las dependencias de
  three.js hecho por error desde la raíz en vez de `frontend/` (las mismas ya estaban en
  `frontend/package.json`). Borrados `node_modules/`, `package.json` y `package-lock.json` de la
  raíz, y añadido `/node_modules` al `.gitignore` raíz. **Pendiente de ejecutar a mano** (ver
  `AGENTS.md`, "todo el git stuff lo hace un humano) para quitarlo también del *historial*, no
  solo de hoy en adelante:
  ```
  git branch backup-antes-de-reescribir-historial   # por si acaso
  git filter-branch --force --index-filter \
    "git rm -r --cached --ignore-unmatch node_modules package.json package-lock.json" \
    --prune-empty --tag-name-filter cat -- --all
  rm -rf .git/refs/original/
  git reflog expire --expire=now --all
  git gc --prune=now --aggressive
  ```
  Solo seguro de ejecutar mientras el repo no se haya compartido/desplegado (cambia todos los
  hashes de commit). Verificar después con `git rev-list --objects --all | grep node_modules`
  (no debe devolver nada) y que `git status` sigue limpio.
- **Numeración de facturas duplicada**: `crud.create_invoice` calculaba el número como "recuento
  de facturas este año + 1"; ahora se basa en el número más alto ya emitido ese año
  (`MAX(invoice_number)`), así que borrar una factura ya no hace que la siguiente reutilice un
  número. El propietario decidió explícitamente no bloquear el borrado de facturas (mantenerlo
  legalmente correcto del todo, con anulación en vez de borrado, queda para cuando exista la
  pestaña de datos fiscales).
- **Borrar foto/documento sin confirmación**: añadido `confirm()` en `ServicesSection.tsx` y
  `ServiceExpediente.tsx`, igual que el resto de borrados del panel.
- **Banner de cookies y botón de WhatsApp solapados en móvil**: `FloatingActionButton.tsx` ahora
  sube (`bottom-28`/`sm:bottom-20`) mientras el banner de cookies esté visible, comprobando la
  misma clave de `localStorage` que `Analytics.tsx`.
- **Política de privacidad inexacta**: quitada la mención a procesar pagos por la web (el pago es
  en persona: efectivo/Bizum/transferencia/seguro) y a compartir datos con "partners
  estratégicos" (no existe tal cosa); reescrito con lo que realmente ocurre.
- **FAQ de Presupuestos ("sí, colaboramos con aseguradoras")**: reescrito a lo que es cierto hoy —
  se acepta el pago tramitado por el seguro del cliente, sin nombrar compañías concretas
  (pendientes de confirmar, ver `docs/company_information.md`).

**🟡 Falta**

- **Antispam en formularios públicos**: nuevo `backend/app/rate_limit.py` (límite de 5
  peticiones/hora por IP, en memoria — sin depender de Redis ni de una librería externa para este
  volumen) aplicado a `/contact-messages` y `/reviews`. Más un campo trampa ("honeypot") invisible
  en ambos formularios (`ContactForm.tsx`, `ReviewForm.tsx`): si llega relleno, el backend responde
  201 sin guardar nada, para no dar pistas de que fue detectado.
- **Subida de documentos sin validar tipo/tamaño**: `backend/app/storage.py` ahora rechaza
  extensiones no permitidas (fotos: jpg/jpeg/png/webp/heic; documentos: además pdf) y archivos de
  más de 10 MB.
- **Firma sin límite de tamaño / sin límite general de petición**: `ServiceUpdate.signature` limitado
  a 1.000.000 caracteres en `schemas.py`, y nuevo `backend/app/middleware.py`
  (`MaxBodySizeMiddleware`) rechaza cualquier petición de más de 15 MB por `Content-Length` antes
  de llegar a los endpoints.
- **Checklist de variables de entorno / plan de despliegue**: nuevo `docs/deployment_checklist.md`
  con las variables a configurar en el hosting real y los pasos pendientes (hosting, disco
  persistente para `backend/uploads/`, proceso del backend, migraciones). Documental, no resuelve
  las decisiones de infraestructura en sí — siguen sin tomarse.
- **Sitemap sin `/privacy-policy` ni `/terms-conditions`**: añadidas ambas URLs.
- **Sin página 404/error propia**: `/404` ya existía (`app/not-found.tsx`); añadido
  `app/error.tsx` con el mismo estilo para errores de renderizado.
- **Desglose de IVA en factura**: explícitamente pendiente. El propietario indicó que hace falta
  antes una pestaña de datos fiscales del cliente — fuera del alcance de esta sesión.

**🟢 Mejoraría**

- **`/uploads/` sin autenticación**: ya no es un archivo estático público. Nuevo
  `GET /admin/services/uploads/{archivo}` protegido por el mismo Basic Auth que el resto de
  `/admin`. Como un `<img>`/`<a>` normal no puede añadir la cabecera `Authorization`, el frontend
  pide el archivo con `fetch` (`frontend/app/admin/useProtectedFileUrl.ts`) y lo muestra como blob
  URL — nuevos `PhotoThumbnail` (`ServiceExpediente.tsx`) y `DocumentLink` (`ServicesSection.tsx`).
- **Sitemap con `lastmod` desactualizado**: refrescado en las páginas con cambios recientes.
- **Sin índice en claves foráneas**: añadido `index=True` a `Vehicle.customer_id`,
  `Service.customer_id/vehicle_id/driver_id/contact_message_id` y `Document.service_id` (migración
  `4ebf2cd214c8`), aplicada y verificada contra la base local.
- **`ThreeDModelViewer.css` sin variante oscura**: añadido un bloque
  `@media (prefers-color-scheme: dark)` con la misma paleta gris/rojo que el resto del sitio.
- **Mensajes de error genéricos en `ContactForm`/`ReviewForm`**: ahora distinguen "sin conexión"
  (el `fetch` nunca llegó al servidor) de "error del servidor" (respuesta con `!response.ok`).
- Los vídeos del hero (`0711.mp4`, `00000.mp4`) se dejaron tal cual a petición expresa del
  propietario.

Verificado end-to-end contra el backend local: honeypot no guarda el mensaje (confirmado en
`/admin/contact-messages`), el límite de 5 peticiones/hora corta en la 6ª con 429, el endpoint de
subida protegido devuelve 401 sin credenciales y 404 con credenciales correctas para un archivo
inexistente. `alembic check` limpio tras aplicar la migración de índices. `npm run lint` y
`npm run build` del frontend sin errores.

## Rediseño de /about-us: fuera el degradado morado, fotos honestas y pet friendly destacado (2026-08-27)

El propietario pidió repasar `/about-us` a fondo: no le gustaba el título con degradado rosa-lila
de "Nuestra Historia" y no entendía por qué unas fotos concretas (camión, fundador, carretera)
aparecían como si fueran reales. Investigando se confirmó el motivo: esas 3 no eran fotos reales,
sino cajas grises de ~3 KB generadas por `create-placeholders.js` (texto "Disponible pronto")
mostradas con `<Image>` y un caption al hover como si lo fueran, mientras las otras 2 fotos de la
misma sección (plataforma, cuchara) sí usaban el placeholder honesto `ImagePlaceholder.tsx` — una
inconsistencia real, no solo de gusto. Además, `.background-gradient-text` (rojo→violeta `#7c3aed`)
y varios acentos morado/índigo/verde solo existían en esta página; el resto del sitio es
estrictamente rojo/gris/blanco.

- **Paleta alineada con el resto del sitio.** Eliminada `.background-gradient-text` de
  `globals.css` (huérfana tras este cambio) y el fondo con degradado índigo + patrón SVG
  tricolor del hero. Todas las cabeceras de sección ahora usan un componente `SectionHeading`
  local (kicker rojo en mayúsculas + `h2`), el mismo patrón que ya usaba `WhyChooseUs.tsx` en la
  home — antes solo "Nuestra Historia" llevaba el degradado morado, el resto de títulos no tenía
  un tratamiento consistente entre sí.
- **Las 5 fotos de "Nuestra Grúa" ahora son consistentes**: las 3 que fingían ser reales
  (camión, fundador, carretera) pasan a `ImagePlaceholder.tsx`, igual que plataforma y cuchara.
  Cuando el propietario entregue las fotos reales, cambiar un tile de `ImagePlaceholder` a
  `<Image>` es un cambio de una línea (mismo patrón que `/services`).
- **Hero honesto**: el círculo con el logo de la empresa y un botón "Ver foto del propietario" que
  no llevaba a ninguna foto real fue sustituido por el mismo `ImagePlaceholder.tsx`, con etiqueta
  "Jorge y la grúa — foto próximamente" y sin la interacción hover que prometía algo inexistente.
- **Pet friendly destacado en 3 sitios**: nueva insignia en el hero ("Apta para mascotas · 2
  acompañantes"), nuevo 4º punto en "Nuestro Compromiso" ("Viaja con toda la familia"), y en la
  descripción del visor 3D (reutilizando sus props `title`/`description` en vez de añadir una
  cabecera duplicada encima).
- Contenido que se mantiene igual, tal como pidió el propietario: la cita de "Nuestra Historia",
  "Nuestra Filosofía", los 6 "Valores" y el visor 3D con sus 3 niveles de carga — solo cambia el
  tratamiento visual, no el texto ni la funcionalidad.

Verificado con Playwright en escritorio (1440px) y móvil (390px): sin morado/índigo/verde
restante, las 5 fotos con el mismo estilo, la insignia pet friendly visible en los 3 sitios, sin
errores de consola. `npm run lint` y `npm run build` limpios.

## Cuatro correcciones sueltas: cabina pet friendly, fotos huérfanas, direcciones libres y teclados numéricos (2026-08-27)

- **Cabina pet friendly, 2 acompañantes.** Dato nuevo del propietario, añadido a
  `docs/company_information.md` ("Vehículos → Cabina") y a la lista `includes` de
  "Transporte de vehículos" en `frontend/app/lib/company.ts`, por lo que aparece automáticamente en
  `/services` (sección "Qué incluye" de esa tarjeta).
- **Fotos huérfanas al borrar un servicio.** `DELETE /admin/services/{id}` borraba la fila de la
  base de datos (con cascada a `documents`) pero nunca los ficheros físicos en
  `backend/uploads/` — quedaban huérfanos en disco. `crud.delete_service` ahora devuelve los
  `stored_filename` de los documentos del servicio antes de borrarlo, y el router
  (`app/routers/services.py`) los borra de disco con `storage.delete_upload`, igual que ya hacía
  `DELETE /admin/services/documents/{id}` para un documento suelto.
- **Direcciones que el geocodificador no reconoce.** La calculadora de presupuestos
  (`/presupuestos`) dejaba al cliente sin salida cuando escribía una dirección sin seleccionar
  sugerencia y esa dirección no era geocodificable (`/api/route-distance` devolvía 404): solo veía
  un error, sin forma de continuar. `TransportQuoteForm.tsx` ahora detecta ese 404 concreto y, en
  vez de un callejón sin salida, ofrece pedir el presupuesto por WhatsApp con las direcciones tal
  cual las escribió, para que Grúas Sánfer las valore a mano. El resto de formularios (`ContactForm`,
  el formulario de servicio en `/admin`, la ficha de cliente) ya aceptaban texto libre sin
  geocodificar — no necesitaban cambios.
- **Teclado numérico en campos de solo números.** Los campos de teléfono sin `type="tel"`
  (`DriversSection.tsx`, `CustomerQuickCreateModal.tsx`, `CustomersSection.tsx`) lo ganaron, más un
  nuevo `sanitizePhoneInput()` (`frontend/app/lib/phone.ts`) que filtra al vuelo cualquier carácter
  que no sea dígito, espacio o un "+" inicial — aplicado también al teléfono ya existente en
  `ContactForm.tsx` y `ServiceExpediente.tsx`. Los campos numéricos con `type="number"` (kilómetros,
  precio, importe de factura) ya restringían la entrada pero les faltaba `inputMode` para forzar el
  teclado numérico en móvil: `inputMode="numeric"` para kilómetros (enteros) e
  `inputMode="decimal"` para precio/importe (admiten céntimos).

`npm run lint` y `npm run build` limpios; `python -m py_compile` sobre los ficheros de backend
modificados sin errores.

## Selector de nivel de carga en el visor 3D de la grúa (2026-08-26)

- `ThreeDModelViewer.tsx` (`/about-us`) ahora acepta varias variantes del modelo (`levels`) y
  muestra un selector para cambiar entre ellas: grúa estándar (ya disponible), con plataforma
  superior, y con plataforma y cuchara de remolque (estas dos últimas a la espera de que el
  propietario aporte los `.glb`).
- Si el archivo de una variante todavía no existe, se muestra un aviso ("Este modelo estará
  disponible próximamente") en vez de romper el visor.

## Pulido del frontend público y mejoras de SEO/RGPD (2026-08-17)

Repaso completo de todas las páginas públicas (se dejó `/admin` fuera a propósito, por privado)
pidiendo desperfectos, animaciones rotas e inconsistencias — la web la empezó una IA anterior y
tenía varios fallos que no se veían a simple vista. `npm run lint` y `npm run build` limpios en
todo momento; cada cambio verificado visualmente con Playwright (desktop y móvil 390px).

- **Imágenes rotas.** `/about-us` apuntaba a `/placeholder-truck.jpg`, `/placeholder-owner.jpg` y
  `/placeholder-road.jpg` en la raíz de `public/`, pero esos archivos viven en `public/media/`
  (404/400 reales, confirmados por consola). Corregidas las rutas. Las fotos de la plataforma de
  dos pisos, la cuchara de remolque, y las 5 fotos de servicio en `/services` no existen todavía
  como archivo — en vez de dejar el icono de imagen rota, se creó `ImagePlaceholder.tsx` (icono +
  texto, mismo estilo que el resto del sitio) para usar hasta que el propietario aporte las fotos
  reales.
- **Iconos SVG incorrectos.** Varios iconos inline tenían el `path` equivocado o corrupto,
  probablemente de un copy-paste erróneo: "Teléfono" en `/contact` mostraba un icono de documento,
  "Horario" un SVG incompleto (sin el círculo del reloj), "Cobertura" solo un óvalo suelto, y en el
  `Footer` (todas las páginas) "Horario de atención" mostraba un icono de teléfono y "Ubicación"
  una etiqueta de precio. Todos sustituidos por el icono correcto.
- **Animaciones rotas o directamente inexistentes.** El subrayado animado del Navbar al pasar el
  ratón no funcionaba (faltaba el estado `hover` y usaba la clase inválida `transition-width`).
  El botón del Hero no recibía su animación de entrada porque el `querySelector` que la disparaba
  ya no coincidía con las clases reales del JSX (arreglado con refs de React). Más grave:
  `AboutUsContent.tsx` — el componente que en teoría llevaba todas las animaciones de scroll de
  `/about-us` — era literalmente `return null`, dejando la página totalmente estática. Se eliminó
  ese archivo muerto y se reutilizó `AnimatedFeatureSection.tsx` (GSAP + ScrollTrigger, ya existía
  pero solo se usaba en `/presupuestos`) para animar de verdad las cuadrículas de fotos y valores.
  Las secciones de Inicio (`HowWeWork`, `WhyChooseUs`, `CoverageArea`, `ReviewsCarousel`,
  `FinalCTA`) usaban una animación CSS `animate-fade-up` que se ejecutaba una sola vez al cargar
  la página — como están más abajo del scroll, el usuario nunca llegaba a verlas animarse.
  Sustituidas por el mismo `AnimatedFeatureSection`, con soporte para `prefers-reduced-motion`.
  Las clases `animate-float-slow`, `animate-float-fast` y `background-gradient-text`, usadas en
  `/about-us` pero nunca definidas en ningún sitio, se añadieron a `globals.css`.
- **Accesibilidad: el foco de teclado no se veía en ningún enlace del sitio.** `:focus-visible`
  usaba `hsl(var(--ring))`, pero `--ring` nunca se definía — el navegador descartaba el `outline`
  entero por ser inválido. Corregido con un color sólido de marca.
- **Metadata y SEO.**
  - `og-image.png`, `twitter-image.png`, `favicon-16x16.png` y `apple-touch-icon.png` estaban
    referenciados en `layout.tsx` pero no existían como archivo — al compartir el enlace por
    WhatsApp/redes, la vista previa salía rota. Sustituidos por generación programática con
    `next/og` (`ImageResponse`) a partir del logo real (`app/opengraph-image.tsx`,
    `app/twitter-image.tsx`, `app/apple-icon.tsx`, con la lógica compartida en
    `app/lib/brandOgImage.tsx`), así que no dependen de fotos que aún no existen. Se limpiaron las
    entradas manuales equivalentes en `metadata.icons`/`openGraph.images`/`twitter.images` y se
    añadió `metadataBase` (Next avisó de que faltaba durante el build).
  - Nuevos datos estructurados JSON-LD (`AutomotiveBusiness`, `StructuredData.tsx`) con nombre,
    dirección, teléfono, horario 24/365 y zona de cobertura, para mejorar la aparición en
    Google Maps/búsquedas locales.
  - Página 404 personalizada (`app/not-found.tsx`) con la identidad de marca en vez de la genérica
    de Next.
- **Vídeo del Hero.** Fondo con degradado detrás del `<video>` (antes negro liso) para evitar el
  parpadeo mientras carga o si el navegador bloquea el autoplay; no había forma de extraer un
  fotograma real del vídeo como "poster" en este entorno (sin `ffmpeg`), así que se optó por un
  degradado en vez de inventar una imagen que no fuera del vídeo real.
- **Analítica (Google Analytics 4), tras confirmar con el propietario que quería GA4 en vez de
  Vercel Analytics.** Como GA4 usa cookies, no se carga hasta que el usuario da su consentimiento
  explícito: nuevo aviso de cookies (`Analytics.tsx`) con "Aceptar"/"Rechazar", elección recordada
  en `localStorage`, y el script de `gtag.js` solo se inyecta (`next/script`) si se aceptó. Todo
  queda inactivo por defecto: si `NEXT_PUBLIC_GA_MEASUREMENT_ID` no está definido en `.env.local`
  (ver `.env.example`), el componente no renderiza nada — ni aviso ni script — así que no cambia
  el comportamiento del sitio hasta que el propietario cree su propiedad GA4 y ponga el ID.
  Añadida una sección "Cookies" a `/privacy-policy` explicando esto.

## Reserva de Nominatim para el autocompletado y desvinculación de vehículo en el parte (2026-08-14)

- **Bug corregido: el autocompletado de direcciones fallaba de forma intermitente sin avisar.**
  `searchPhoton()` (`frontend/app/lib/photon.ts`) no tenía timeout y, si Photon respondía con
  error, devolvía una lista vacía en silencio; `AddressAutocomplete.tsx` atrapaba cualquier fallo
  de red en un `catch {}` pensado solo para peticiones canceladas por el debounce. El resultado:
  un fallo transitorio del único proveedor (la instancia pública gratuita de Photon, sin SLA) se
  veía exactamente igual que "esa dirección no existe" — sin ninguna pista de que era un problema
  temporal. Ahora `/api/address-suggestions` reintenta con Nominatim (`frontend/app/lib/nominatim.ts`,
  nuevo) si Photon falla del todo, y solo si los dos proveedores fallan se lo indica al frontend
  (`providerFailed`), que entonces muestra un aviso distinto ("No se ha podido buscar direcciones
  ahora mismo. Puedes escribir la dirección completa a mano.") en vez de una lista vacía
  indistinguible de "sin resultados". Se añadió también un ayudante compartido
  (`frontend/app/lib/httpRetry.ts`, timeout de 5s + 1 reintento) usado por Photon y Nominatim, y
  `/api/route-distance` se refactorizó para reutilizar la geocodificación de Nominatim
  (`geocodeOne`) en vez de duplicarla.
- **Bug corregido: elegir el vehículo equivocado en el parte del conductor no tenía marcha atrás.**
  En `ServiceExpediente.tsx`, la sección "Vehículo" solo mostraba el buscador mientras el servicio
  no tuviera ninguno vinculado; en cuanto se elegía uno (o se creaba uno nuevo), pasaba a mostrar
  solo sus campos de edición para siempre. Nuevo botón "← Cambiar vehículo", visible siempre que
  el servicio ya tenga uno, que lo desvincula (`PATCH` con `vehicle_id: null`, sin borrar el
  registro del vehículo) y vuelve a mostrar el buscador. Verificado end-to-end en el navegador con
  un servicio real: desvincular, comprobar que el vehículo seguía disponible en el buscador, y
  volver a vincularlo.

## Factura imprimible, pago en el parte del conductor y corrección de varios bugs (2026-08-12)

- **Factura imprimible en PDF**: nueva página `/admin/facturas/[id]` con una vista de factura
  completa (datos fiscales de la empresa, cliente, vehículo, detalle del servicio, importe, forma
  de pago y firma del cliente) y un botón "Imprimir / Guardar PDF" que usa `window.print()` del
  navegador en vez de generar el PDF en el backend — evita añadir una librería de PDF solo para
  esto. Un nuevo bloque `@media print` en `globals.css` (técnica `.print-area`) oculta el
  navbar/footer del sitio al imprimir. Enlazada desde un icono nuevo en cada fila de "Facturas".
- **Forma de pago**: nuevo campo `payment_method` en `services` (efectivo/bizum/transferencia/
  seguro/otro, ver `docs/company_information.md`), rellenable desde una nueva sección "Pago" en
  `ServiceExpediente.tsx` (el parte del conductor), junto al importe. Deliberadamente simple: se
  anota a mano por ahora, sin integración de datáfono (pendiente, ver `docs/roadmap.md`).
- **Bug corregido: vehículo duplicado al rellenar el parte del conductor.** `saveVehicleField`
  creaba un vehículo nuevo en cada campo perdido de foco si el servicio aún no tenía uno vinculado
  (y por una carrera de estado, varios campos editados seguidos podían crear varios vehículos a la
  vez). Ahora, si el cliente ya tiene vehículos guardados, se ofrece un buscador
  ("Vehículo del cliente") para elegir uno existente; crear uno nuevo es una acción explícita
  ("Guardar vehículo nuevo"), una sola vez, en vez de una creación silenciosa por campo.
- **Bug corregido: transporte de vehículos con recogida y entrega mezcladas.** El formulario
  público combina origen/destino en un único campo de texto (`ContactMessage.location`, ver
  entrada de Changelog "Small Follow-Up UI Fixes" en `docs/current_state.md`). Al convertir ese
  mensaje en un `Service` (que sí separa `pickup_location`/`delivery_location`), el texto completo
  se volcaba entero en el cajetín de recogida. `crud.py` ahora detecta el patrón
  `"Recogida: X | Entrega: Y"` y reparte cada dirección en su campo.
- **Bug corregido: notificaciones nativas del navegador.** Se pedía el permiso de forma pasiva al
  cargar la página, lo que en varios navegadores no llega a mostrar el aviso de forma fiable. Ahora
  se pide desde un gesto real del usuario (el envío del formulario de login), y hay un indicador
  junto al botón de cerrar sesión para activarlas a mano si no se pidieron a tiempo, o para avisar
  si están bloqueadas en los ajustes del navegador. Se elimina el aviso dentro de la propia web
  (toast) que ya existía, a petición del propietario: solo debe quedar la notificación nativa.
- **Vehículos → cartilla del cliente**: cada fila de la pestaña "Vehículos" es ahora un enlace a
  `/admin/clientes/[id]` del cliente propietario (el botón de eliminar sigue funcionando aparte,
  sin activar la navegación).
- **Borrado de vehículo desde la cartilla**: se verificó end-to-end que el borrado ya funcionaba
  correctamente a nivel de API; se añadió manejo de errores visible en la propia cartilla (antes
  fallaba en silencio) para que un fallo real no pase desapercibido. La causa más probable de lo
  que parecía un vehículo "que no se podía borrar" era el propio bug de duplicados de arriba.

## Buscadores en /admin, cartilla de cliente y direcciones con km

- **Buscar cliente y vehículo al crear un servicio**: los `<select>` de cliente/vehículo se
  sustituyen por un combobox con filtro en memoria (nuevo `SearchSelect.tsx`), buscando por
  nombre/DNI y por matrícula/marca/modelo respectivamente. El combobox de cliente incluye siempre
  una opción "+ Añadir cliente" que abre un modal (`CustomerQuickCreateModal.tsx`); al crear el
  cliente, el modal se cierra y queda seleccionado en el formulario sin perder el resto de datos
  ya rellenados.
- **Direcciones de servicio con autocompletado**: los campos de recogida/entrega de
  `ServicesSection.tsx` (antes texto libre) usan ahora `AddressAutocomplete`, igual que el
  presupuesto público.
- **Cartilla de cliente**: nueva página `/admin/clientes/[id]` con los datos del cliente
  (editables al vuelo), sus vehículos con seguro (editables, con alta de vehículo nuevo) y su
  historial de servicios con la información mínima (nº, fecha, tipo, estado, precio); al abrir un
  servicio se reutiliza el mismo `ServiceExpediente.tsx` que "Mis servicios"/"Servicios".
- **Buscadores de lista**: las pestañas "Clientes" y "Servicios" (antes listas planas sin filtro)
  ahora tienen un campo de búsqueda (nombre/DNI; nº de servicio/cliente/DNI/matrícula) filtrando en
  memoria sobre lo ya cargado — sin endpoints nuevos, coherente con el volumen de una empresa de un
  camión. Cada servicio muestra su nº (`#id`) en la lista y un botón "Ver ficha completa" que
  reutiliza `ServiceExpediente.tsx` en vez de duplicar una vista de detalle.
- **Carreteras con kilómetro** ("Carretera N-240 km 45"): `/api/address-suggestions` detecta el
  patrón `km NN`, busca solo la vía en Photon y reincorpora el "km NN" tal cual lo escribió el
  usuario en la sugerencia final — antes se perdía al seleccionar una sugerencia.
- **Botón "Mi ubicación"**: nuevo `/api/reverse-geocode` (mismo proveedor, Photon) y un botón en
  `AddressAutocomplete.tsx` que geolocaliza en el navegador y rellena la dirección.
- Lógica de Photon compartida entre ambos endpoints en el nuevo `app/lib/photon.ts`.

## Expediente completo de servicio en "Mis servicios"

- Cada servicio pasa de ser una tarjeta mínima a un **expediente completo**: al abrir un servicio
  desde "Mis servicios" el conductor ve toda la información conocida y puede rellenar un parte de
  servicio profesional completo (estado inicial del vehículo, daños visibles, fotos, horarios,
  observaciones), organizado en tarjetas plegables pensadas para usarse desde el móvil con guantes
  y poca luz.
- **Nuevos campos**: `dni`/`address` en `customers`; `color`, `mileage_km`, `insurance_company`,
  `insurance_policy_number` en `vehicles` (el seguro se guarda con el vehículo, no con el
  servicio, para reutilizarse solo en el siguiente aviso del mismo coche); y en `services`:
  `scheduled_at`, `claim_number`, `insurance_notes`, `initial_conditions`/`initial_conditions_notes`,
  `damages`/`damages_notes`, `arrival_time`/`start_time`/`end_time`, `final_notes`. Detalle
  completo en `docs/database.md`.
- **El cliente y el vehículo ahora se guardan de verdad**: editar nombre/teléfono/DNI/dirección o
  matrícula/marca/modelo/color/km/seguro desde el expediente actualiza el registro maestro real
  (`PATCH /admin/customers/{id}`, `PATCH /admin/vehicles/{id}`, nuevos endpoints), no una copia
  local del servicio — antes esta información solo se guardaba de pasada al convertir un
  formulario de contacto. Si el servicio todavía no tiene vehículo asociado, el primer campo que
  se rellena lo crea y lo enlaza automáticamente.
- Completar un servicio (firma del cliente) ahora registra `end_time` en el momento, sin que el
  conductor tenga que anotarlo a mano (pero sigue siendo editable si hace falta corregirlo).
- Nuevo componente reutilizable `CollapsibleSection.tsx` para las tarjetas plegables del
  expediente (`ServiceExpediente.tsx`).

## Panel único: se fusiona el conductor en /admin, auto-asignación y aviso de formularios nuevos

- Jorge es el administrador y el único conductor, así que un login aparte para "el conductor" no
  tenía sentido. `/driver` ahora redirige a `/admin`, que gana una pestaña **"Mis servicios"** con
  las acciones de campo (aceptar, subir fotos, firmar, navegar).
- Eliminado el login de conductor: `require_driver`, el hash de contraseñas y el router
  `/driver/*` han desaparecido. La tabla `drivers` perdió `username`/`password_hash`/
  `password_salt` (nueva migración) — ahora es solo un registro (nombre, teléfono) para asignar
  servicios.
- **Auto-asignación**: si hay exactamente un conductor activo, los servicios nuevos (directos o
  convertidos desde un formulario de contacto) se le asignan solos y arrancan en estado
  "assigned", sin paso manual.
- **Aviso de formularios nuevos**: con el panel abierto, al llegar un mensaje de contacto nuevo
  aparece un aviso en pantalla (y una notificación del navegador si hay permiso). Es un aviso
  mientras la pestaña está abierta, no una notificación push real (eso requiere Fase 4 / PWA).

Detalle completo en `docs/current_state.md` y `docs/decisions.md` ("Panel único").

## ERP (Fase 2) y panel del conductor (Fase 3): primera versión

- Nuevas tablas: `customers`, `vehicles`, `drivers`, `services`, `documents`, `invoices`.
- Nuevo panel `/admin` con pestañas: Resumen, Servicios, Clientes, Vehículos, Conductores,
  Facturas (además de los Formularios/Reseñas que ya existían). `AdminContent.tsx` se dividió en
  una "shell" más una sección por entidad.
- Nuevo panel `/driver`: login propio por conductor, servicios asignados, aceptar servicio, subir
  fotos, firmar en pantalla al completar, enlace a Google Maps para navegar.
- El formulario de contacto ya está conectado: botón "Crear servicio" en cada mensaje de
  `/admin → Formularios` que crea (o reutiliza) el cliente y el servicio automáticamente.
- Subida de documentos/fotos a `backend/uploads/` (no versionado en git), servidos como estáticos
  bajo `/uploads/`.
- Sin app nativa: el panel del conductor es la misma web ERP (ver `docs/decisions.md`).

Detalle completo en `docs/current_state.md`, `docs/database.md` y en el `README.md` de la raíz.

## Cambio de motor de autocompletado de direcciones: Nominatim → Photon

- El autocompletado de direcciones seguía fallando en calles ambiguas (p. ej. "Carrer Balmes 20"
  sin población resolvía a Tarragona en vez de a la zona de Lleida/Barcelona) porque el sesgo
  geográfico de Nominatim (`viewbox`) es solo una pista débil que la relevancia por texto libre
  ignora fácilmente. Además, las políticas de uso de Nominatim prohíben expresamente las
  búsquedas de tipo autocompletado (una petición por cada letra escrita), que es justo el patrón
  que usa este formulario.
- Sustituido por [Photon](https://photon.komoot.io) (Komoot): mismo origen de datos
  (OpenStreetMap), gratuito y sin API key igual que el resto de servicios de mapas del proyecto,
  pero diseñado específicamente para autocompletado mientras se escribe. Su sesgo por
  `lat`/`lon`/`zoom` sí prioriza de forma efectiva direcciones cercanas a Linyola sin descartar
  direcciones lejanas explícitas (verificado con "Gran Via, Madrid"). Además ya separa
  calle/número/población en campos propios, eliminando la lógica frágil que intentaba adivinar si
  el nombre de un negocio se había colado en la etiqueta.
- El contrato de la respuesta no cambió, así que `AddressAutocomplete.tsx` y sus dos formularios
  (Presupuestos y Contacto) no necesitaron ningún cambio.

## Corrección del buscador de calles y reutilización en el formulario de contacto

- El buscador de direcciones (`/api/address-suggestions`, usado en Presupuestos) no encontraba o
  encontraba mal algunas calles: sin sesgo geográfico, una búsqueda corta o sin ciudad podía
  devolver una calle homónima en otro pueblo, o incluso un lugar en Suiza o Alemania antes que
  una calle española. Corregido priorizando (sin descartar) resultados de España peninsular y
  Baleares.
- Las sugerencias mostraban a veces el nombre de un negocio pegado a la dirección (p. ej.
  "Adpone, 200, Carrer de Balmes..."), en vez de la dirección en sí. Ahora se reconstruye una
  etiqueta corta y reconocible a partir de calle + número + población, solo cuando el resultado
  es realmente una dirección (evita etiquetar mal resultados como estaciones o comercios).
- El componente `AddressAutocomplete` se movió a `app/components/` (antes solo vivía en
  `app/presupuestos/`) y ahora también se usa en el campo "Ubicación actual" del formulario de
  contacto, con el mismo límite de caracteres y contador que el resto del formulario.

## Corrección de borrado, límites de caracteres y carrusel de reseñas

- Corregido el error "Failed to fetch" al eliminar una reseña o un formulario desde `/admin`: el
  middleware CORS del backend no incluía `DELETE` en `allow_methods`, así que el navegador
  bloqueaba la petición antes de que llegara al servidor.
- Límites de caracteres más razonables para el formulario de contacto (ubicación: 2000 → 500) y
  para las reseñas (comentario: 2000 → 500), reflejados también en el frontend con `maxLength` y
  un contador de caracteres visible en ambos textareas.
- Las reseñas publicadas en la home ahora se muestran en un carrusel (una reseña visible a la vez,
  con flechas, indicadores y avance automático) en vez de una cuadrícula estática.

## Borrado de formularios y reseñas + arranque rápido del backend

- Botón para eliminar formularios de contacto y reseñas desde `/admin` (con confirmación).
- Endpoints `DELETE /admin/contact-messages/{id}` y `DELETE /admin/reviews/{id}`.
- Aviso "backend apagado" con botón de reintentar conexión en la página admin.
- Script `backend/start-server.bat` para arrancar el backend con doble clic.

