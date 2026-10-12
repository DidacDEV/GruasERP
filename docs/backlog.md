# Pendientes (backlog)

Lista única de todo lo que falta en el proyecto, para las personas y para la IA. Sustituye a las
listas que había repartidas por varios documentos. **Lo pendiente solo se apunta aquí.**

**Cómo se usa**

- Quién hace cada tarea: 👤 una persona (Jorge para su contenido y sus decisiones), 🤖 la IA.
- Las **propuestas** (sección 4) necesitan un sí o un no antes de hacerse.
- Al terminar una tarea, **se borra de aquí** y se anota en `docs/CHANGELOG.md` (y en
  `docs/current_state.md` si es importante). Así este archivo solo tiene lo que falta.
- Una tarea nueva se añade en su sección, con la fecha en que se vio.

_Actualizado: 2026-10-12._

---

## 1. Ahora: terminar el lanzamiento

Por este orden:

- [X] 🤖 Publicar los cambios del 2026-10-09 (`docs/CHANGELOG.md`): el formulario que dice que avisa
      al conductor al momento, los avisos push que no se pierden y el precio nuevo de la calculadora.
      Sin cambios en la base de datos. Publicado el 2026-10-09.
- [X] 🤖 Publicar los cambios del 2026-10-12 (`docs/CHANGELOG.md`): la calculadora ya no enseña las
      tarifas por km ni el desglose por tramos. Solo cambia la web (`frontend/`), sin cambios en el
      backend ni en la base de datos. Publicado el 2026-10-12.
- [ ] 👤 Después de publicar, probar los avisos en el móvil de Jorge, enviando formularios desde otro
      móvil:
  - con su pantalla apagada desde hace un buen rato (el móvil en reposo): el aviso debe llegar al
    momento;
  - con su modo avión puesto: al quitarlo, el aviso debe llegar igualmente.
- [ ] 👤 Hacia el 2026-11-09: mirar en `/admin → Formularios` si llegan más formularios que antes del
      cambio. Si siguen sin llegar, se puede probar otra idea, como enseñar junto al formulario una
      imagen del aviso tal como lo ve el conductor en su móvil.
- [X] 👤 Google Analytics, ya publicado (2026-10-03; comprobado en producción: sale el aviso, los
      mapas cargan solos y Analytics no se carga hasta "Aceptar"):
  - en una ventana de incógnito de `https://gruassanfer.es`, pulsar "Aceptar" y ver la visita en
    Analytics → Informes → Tiempo real. La prueba "Probar" de Analytics puede decir que no encuentra
    la etiqueta: es normal, porque la web solo la carga tras "Aceptar". El aviso de que la recogida
    de datos no está activa se quita solo cuando llegan visitas (24-48 h);
  - en la propiedad de Analytics, dejar desactivados "Google Signals" y la vinculación con Google
    Ads: la política de privacidad dice que la web no usa cookies publicitarias.
- [ ] 🤖 `/admin`: añadir `autocomplete="current-password"` al campo de contraseña
      (`AdminContent.tsx`). Sin él, el móvil puede no ofrecer guardarla. Conviene tenerlo antes de
      instalar el panel en el móvil de Jorge.
- [X] 👤 Pruebas con el móvil, siempre en `https://gruassanfer.es/admin` y no en `onrender.com`
      (checklist, sección 5):
  - entrar con las credenciales nuevas;
  - dar de alta a Jorge en Conductores (sin conductor activo no hay asignación automática);
  - instalar el panel en su móvil y activar las notificaciones;
  - enviar un formulario real desde `/contacto` y comprobar que llegan el aviso y el mensaje;
  - en esa notificación, pulsar **Ocupado** (si no se ve, deslizar la notificación hacia abajo
    para desplegarla): debe abrirse WhatsApp en el chat del cliente con el mensaje escrito, sin
    enviarlo. Antes, abrir el panel una vez para que el móvil coja la versión nueva de las
    notificaciones (2026-09-26);
  - subir una foto a un servicio de prueba, reiniciar el backend (Manual Deploy → Restart
    service) y comprobar que la foto sigue;
  - en un servicio de prueba con recogida y entrega, pulsar "Ver ruta": Google Maps debe pasar
    primero por la recogida (Google avisa de que alguna de sus apps puede ignorar la parada);
  - completar ese servicio y probar "Pedir reseña por WhatsApp" (con un teléfono propio);
  - borrar los datos de prueba.
- [X] 👤 Avisos de "ocupado" en el móvil de Jorge, para cuando no puede atender (el botón "Ocupado"
      de las notificaciones ya cubre los formularios de la web). Visto el 2026-09-26.
  - Llamadas: un buzón de voz con saludo propio, por ejemplo: "Has llamado a Grúas Sánfer. Ahora
    mismo estamos atendiendo otro servicio: escríbenos por WhatsApp a este mismo número y te
    respondemos en cuanto terminemos."
  - WhatsApp directos: tener este texto a mano para copiarlo y pegarlo (fijado en el portapapeles
    del teclado, o en el chat de WhatsApp de Jorge consigo mismo): "Hola, somos Grúas Sánfer. Ahora
    mismo estamos atendiendo otro servicio: en cuanto terminemos, te respondemos."
- [X] 👤 Borrar `C:\Users\didac\Desktop\claves-vapid-produccion.txt` cuando lleguen las
      notificaciones (así queda validada la clave privada de Render).
- [ ] 👤 ⚠️ Antes de emitir facturas reales desde `/admin`: confirmar la situación fiscal de Jorge
      (autónomo con IVA, exento...). La factura actual no desglosa el IVA y puede no ser válida tal
      cual (ver sección 6).
- [ ] 👤 Confirmar a nombre de quién está el dominio en IONOS. Lo recomendable es que sea de Jorge,
      el titular del negocio.
- [ ] 👤 (Opcional) En Render, quitar `https://gruassanfer-web.onrender.com` de `CORS_ORIGINS` del
      backend: esa dirección ya redirige al dominio y no la necesita (checklist, sección 3).

## 2. SEO fuera de la web

Cómo hacer cada punto, con los textos para copiar: `docs/seo.md` → "SEO fuera de la web" (los
"Pasos" que se citan abajo). Por este orden: lo que más pesa es la ficha de Google y sus reseñas.
Comprobado el 2026-09-30: Google ya indexa la web y Bing no tiene ninguna página. La ficha de Google
ya existe (comprobada el 2026-10-03), todavía sin fotos ni reseñas.

- [ ] 👤 ⚠️ **Ubicación de la ficha de Google** (Paso 1, punto 12). El 2026-10-03, Google Maps ponía
      el punto de la ficha en Bujaraloz (Zaragoza), a 90 km de Linyola, y al buscar "grúa" en el mapa
      alrededor de Linyola no salía entre los primeros. El mapa ordena sobre todo por la distancia
      al negocio, así que es lo primero que hay que arreglar. En https://business.google.com →
      Editar perfil → Ubicación:
  - que la dirección de la empresa sea C/ Clot de la Llacuna 1/8, 25240 Linyola (puede seguir
    oculta si los clientes no van allí);
  - que las zonas de servicio sean las del Paso 1 (punto 5). Si está "España", "Cataluña" o algún
    sitio lejano, quitarlo: Google pide que no pasen de unas 2 horas en coche, y en las fichas sin
    dirección visible suele poner el punto en el centro de esas zonas;
  - después, abrir la ficha en Google Maps y comprobar que el punto sale en el Pla d'Urgell. Puede
    tardar unos días en moverse.
- [ ] 👤 **Fotos de la ficha de Google** (Paso 1, punto 9): el 2026-10-03 no se veía ninguna. Subir
      al menos 10 reales. Si ya están subidas, Google puede tardar unos días en enseñarlas.
- [X] 👤 Bing Webmaster Tools (Paso 3): "Importar desde Google Search Console" y pedir que rastree
      la portada. El 2026-09-30, Bing no tenía ninguna página de la web.
- [ ] 👤 Directorios de prioridad alta (Paso 4): Páginas Amarillas, QDQ, Infoisinfo y Empresite. Se
      pueden hacer ya, sin esperar a la ficha de Google. Visto el 2026-09-30.
- [ ] 👤 Correo al Ajuntament de Linyola para salir en la guía de negocios de su web, con enlace
      (Paso 5, texto preparado). Visto el 2026-09-30.
- [ ] 👤 Bing Places y Apple Business Connect (Paso 3). Bing Places importa la ficha de Google: mejor
      después de corregir su ubicación (primera tarea de esta sección). Visto el 2026-09-30.
- [ ] 👤 Directorios de prioridad media y baja (Paso 4): Vulka, un anuncio en Wallapop y Cylex.
      Visto el 2026-09-30.
- [ ] 👤 Más enlaces de la zona (Paso 5): Consell Comarcal del Pla d'Urgell, prensa de la comarca y
      negocios con los que se trabaja.
- [ ] 👤 Crear las redes sociales previstas (Facebook, Instagram, TikTok y LinkedIn, según
      `company_information.md`) con el enlace a la web (Paso 6).
- [ ] 🤖 Añadir las redes sociales como `sameAs` en `StructuredData.tsx`, cuando existan (la ficha
      de Google ya está desde el 2026-10-03).
- [X] 👤 Search Console: comprobar en Sitemaps que `https://gruassanfer.es/sitemap.xml` está enviado
      y con estado "Correcto". El 2026-09-30, Google ya indexaba 10 páginas en castellano.
- [X] 👤 Search Console: Inspección de URLs → `https://gruassanfer.es/` → "Solicitar
      indexación", para que Google coja el favicon nuevo. Google cambia el icono del resultado (hoy,
      un mundo) cuando vuelve a rastrear la portada; puede tardar de días a semanas. Visto el
      2026-09-25.
- [X] 👤 Search Console: después de publicar la versión en catalán, Inspección de URLs →
      `https://gruassanfer.es/ca` → "Solicitar indexación". El sitemap ya incluye las 12 páginas en
      catalán, así que Google las irá encontrando igualmente. Visto el 2026-09-26.
- [X] 👤 Search Console: añadir a Jorge como usuario con permiso "Total" (Configuración →
      Usuarios y permisos).
- [ ] 👤 (Opcional, de pago) Anuncios de Google para "grúa + zona": es la única forma de salir
      arriba desde el primer día.

## 3. Fallos por corregir

- [ ] 🤖 `/admin` en móviles estrechos (390 px): la fila "Activar notificaciones · Cerrar sesión"
      de la cabecera se sale 11 px por la derecha, "Cerrar sesión" queda cortado y aparece una barra
      de desplazamiento horizontal (`AdminContent.tsx`). Visto el 2026-09-26.

## 4. Propuestas

Las propuestas nuevas se numeran para poder contestar "sí a la 1, 3 y 7". La numeración sigue:
las 12 del 2026-09-25 ya están decididas, la 13 era la del logo del pie y la 14 la de "Configurar
cookies" (hechas). La siguiente será la 17.

**15. Una página por población grande** (2026-09-30; no es para ahora)

- Problema: la ficha de Google solo llegará a los pueblos cercanos a Linyola. En los más lejanos
  (Tàrrega, Balaguer, Cervera...) el mapa enseñará la grúa de cada pueblo, y la web solo los nombra
  en la lista de la portada.
- Solución: una página para cada una de 5-8 poblaciones grandes, en los dos idiomas, con texto
  propio de verdad: distancia desde Linyola, carreteras, servicios que más se piden allí.
- Ventaja: puede salir en los resultados normales de "grúa + pueblo" donde el mapa no llega.
- Inconvenientes: textos únicos en dos idiomas y su mantenimiento. Si fueran copias con el nombre
  del pueblo cambiado, Google las trataría como relleno y podría bajar toda la web.
- Recomendación: decidirlo dentro de 1-2 meses, con la ficha de Google funcionando y con los datos
  de Search Console de qué pueblos buscan.

**16. Quitar lo que queda de las reseñas de la web** (2026-10-03)

- Problema: desde que el botón de Google sustituye al formulario, a la web ya no llegan reseñas
  nuevas, y en producción no hay ninguna publicada (2026-10-03). El resto sigue ahí sin uso: el
  carrusel de la portada (por él, la portada depende del backend y se regenera cada 10 minutos), la
  pestaña "Reseñas" de `/admin`, las rutas `/reviews` del backend (la de enviar sigue abierta), la
  tabla `reviews` y los párrafos de las reseñas de la política de privacidad.
- Solución: quitarlo todo. La sección de la portada se queda con el texto y el botón de Google, y la
  portada pasa a ser estática. Antes, mirar en `/admin → Reseñas` si hay alguna que merezca la pena
  guardar.
- Ventajas: menos código que mantener, una pestaña menos en el panel, una ruta pública menos y una
  portada que no depende del backend.
- Inconvenientes: toca la web, el backend, la base de datos (una migración que borra la tabla) y los
  textos legales en los dos idiomas. Si algún día se quieren enseñar opiniones en la web, habría
  que hacerlo de nuevo (por ejemplo, con las de Google).
- Recomendación: sí, sin prisa: hoy no molesta a los clientes, solo es código sin uso.

## 5. Contenido y decisiones de Jorge

- [X] Leer los textos de las 5 páginas de servicio (`services` en `frontend/app/lib/company.ts`).
- [X] Que una gestoría o un abogado revise `/aviso-legal` y `/politica-de-privacidad`, y sus versiones
      en catalán (`/ca/avis-legal`, `/ca/politica-de-privacitat`).
- [X] 👤 Revisar los textos en catalán de toda la web (`/ca`): los tradujo la IA el 2026-09-26. Cada
      componente tiene sus textos en los dos idiomas al principio del archivo; los de los servicios
      están en `servicesCa` (`frontend/app/lib/company.ts`).
- [X] Precio definitivo de la calculadora: 0,70 €/km sin cargar y 0,80 €/km con el vehículo cargado,
      contando la salida desde Linyola y la vuelta (2026-10-09; `pricing` en `company.ts`).
- [ ] Nombres de las aseguradoras (`company_information.md`, "Pendiente de confirmar").
- [ ] Fotos reales del fundador, la plataforma y la cuchara (hoy se muestra
      `ImagePlaceholder.tsx`), y de la grúa sin retocar: las dos actuales muestran matrículas
      distintas (5241/6241 FRC). Difuminar la matrícula del coche del cliente que se ve encima.
      Idea suya: de portada, la grúa cargando 3 vehículos, cuando la cuchara esté reparada.
- [ ] Logotipo oficial y colores corporativos definitivos (`company_information.md`). Al cambiar
      el logo, rehacer también `app/favicon.ico` (cómo, en `docs/seo.md`).
- [ ] Modelos 3D `.glb` definitivos para el visor de `/sobre-nosotros`, que está pausado. Irán en
      `frontend/public/models/`. Los provisionales están fuera del repo, en
      `C:\Users\didac\Desktop\GruasERP-modelos-3d`.
- [X] Lista de poblaciones donde trabaja (para la propuesta 1).
- [ ] ¿Quiere ya el formulario de presupuesto con marca, modelo, peso y longitud del vehículo?
      Lo pidió en `company_information.md` y se dejó para cuando lo pidiera; hoy la calculadora
      solo pide las dos direcciones.
- [ ] Posibles servicios adicionales (`company_information.md`).
- [ ] (Opcional) Registrar "Grúas Sánfer" como marca en la OEPM (clase 39: remolque y transporte de
      vehículos), mejor con una gestoría, para proteger el nombre en el que se invierten la ficha de
      Google y las reseñas. El 2026-09-30 no había ninguna marca "Sanfer" en esa clase, ni en España
      ni en la UE (`docs/seo.md`, "El dominio tuvo otro dueño"). Visto el 2026-09-30.
- [ ] 👤 Si la gestoría revisó los textos legales: enseñarle el cambio del 2026-10-03 en la política de
      privacidad (apartado 8, "Cookies", en castellano y en catalán). El mapa de Google se carga ya
      sin pedir permiso, con el interés legítimo como base legal (`docs/decisions.md`, "Mapa de
      Google Maps"). Visto el 2026-10-03.

## 6. ERP (roadmap, sin fecha)

- [ ] Pestaña de datos fiscales del cliente, desglose de IVA en la factura y anulación de facturas
      en vez de borrado (`pre_launch_audit.md`, 🟡 #6). Depende de la situación fiscal de Jorge
      (sección 1).
- [ ] Tabla de gastos (`expenses`), de la Fase 2.
- [ ] Soporte offline de la PWA: es lo que falta de la Fase 4.
- [ ] Cobro con datáfono (hoy `payment_method` se anota a mano).
- [ ] Manejo más completo de fotos y documentos, si el actual se queda corto.
- Ideas de Jorge para el futuro, sin pedir todavía (`company_information.md`, "Posibles
  ampliaciones"): gestión de presupuestos y otras herramientas para clientes.

## 7. Documentación desactualizada

- [ ] 🤖 `docs/business.md` lista servicios genéricos: poner los 5 reales.
- [ ] 🤖 `docs/database.md`: falta la tabla `push_subscriptions`, y la introducción dice que el ERP
      no ha empezado.
- [ ] 🤖 `README.md` ("Limitaciones conocidas") y `docs/roadmap.md` dicen que las facturas no
      generan PDF, pero existe la factura imprimible (`/admin/facturas/[id]`, "Imprimir / Guardar
      PDF").
- [ ] 🤖 Las secciones antiguas del principio de `docs/current_state.md` ya no reflejan el proyecto:
      el stack ("Next.js 13+"), la estructura de carpetas, `robots.txt` y `sitemap.xml` con
      `gruassanfer.cl`, y las rutas en inglés.
- [ ] 👤 `docs/decisions.md` ("AI") dice que el agente principal es OpenCode. ¿Se actualiza a
      Claude Code?

## 8. Mantenimiento periódico (no se tacha: se repite)

- **Después de cada servicio**: pedir la reseña en Google, con el botón "Pedir reseña por WhatsApp"
  del servicio completado en `/admin` (`docs/seo.md`, "Paso 2. Reseñas").
- **Cada una o dos semanas**: una foto nueva y una publicación en "Novedades" de la ficha de Google, y
  responder a las reseñas nuevas.
- **Cada mes**: descargar una copia de la base de datos (Render → `gruassanfer-db` → Recovery →
  "Create export") y guardarla fuera de Render (checklist, sección 2).
- **Cada mes**: mirar el consumo en Render (Billing; 5 GB/mes de tráfico incluidos), el informe de
  Search Console y el "Rendimiento" de la ficha de Google.
- **Cada año**: renovar el dominio en IONOS.

## 9. Git

- [ ] 👤 Borrar la rama local `backup-antes-de-reescribir-historial` (historial antiguo, nunca
      subida) cuando se quiera: `git branch -D backup-antes-de-reescribir-historial`.
