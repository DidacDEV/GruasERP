# Pendientes (backlog)

Lista única de todo lo que falta en el proyecto, para las personas y para la IA. Sustituye a las
listas que había repartidas por varios documentos. **Lo pendiente solo se apunta aquí.**

**Cómo se usa**

- Quién hace cada tarea: 👤 una persona (Jorge para su contenido y sus decisiones), 🤖 la IA.
- Las **propuestas** (sección 4) necesitan un sí o un no antes de hacerse.
- Al terminar una tarea, **se borra de aquí** y se anota en `docs/CHANGELOG.md` (y en
  `docs/current_state.md` si es importante). Así este archivo solo tiene lo que falta.
- Una tarea nueva se añade en su sección, con la fecha en que se vio.

*Actualizado: 2026-09-26.*

---

## 1. Ahora: terminar el lanzamiento

Por este orden:

- [ ] 🤖 ⚠️ **Urgente e importante, en cuanto exista la ficha de Google** (Jorge la crea el
      2026-09-26), con su enlace para escribir una reseña:
  - botón "Déjanos tu reseña en Google" en lugar del formulario de reseñas de la portada: las
    reseñas de la web no cuentan para Google (era la propuesta 10, aprobada el 2026-09-25; no se
    pone antes para no enseñar un botón que no funciona);
  - poner ese enlace en `company.reviewUrl` (`lib/company.ts`): lo usa el botón "Pedir reseña por
    WhatsApp" de `/admin`, que hoy lleva a las reseñas de la portada. Retocar el mensaje si hace
    falta (`reviewRequestUrl` en `ServiceExpediente.tsx`);
  - añadir la ficha como `sameAs` en `StructuredData.tsx`.
- [ ] 🤖 `/admin`: añadir `autocomplete="current-password"` al campo de contraseña
      (`AdminContent.tsx`). Sin él, el móvil puede no ofrecer guardarla. Conviene tenerlo antes de
      instalar el panel en el móvil de Jorge.
- [ ] 👤 Pruebas con el móvil, siempre en `https://gruassanfer.es/admin` y no en `onrender.com`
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
- [ ] 👤 Avisos de "ocupado" en el móvil de Jorge, para cuando no puede atender (el botón "Ocupado"
      de las notificaciones ya cubre los formularios de la web). Visto el 2026-09-26.
  - Llamadas: un buzón de voz con saludo propio, por ejemplo: "Has llamado a Grúas Sánfer. Ahora
    mismo estamos atendiendo otro servicio: escríbenos por WhatsApp a este mismo número y te
    respondemos en cuanto terminemos."
  - WhatsApp directos: tener este texto a mano para copiarlo y pegarlo (fijado en el portapapeles
    del teclado, o en el chat de WhatsApp de Jorge consigo mismo): "Hola, somos Grúas Sánfer. Ahora
    mismo estamos atendiendo otro servicio: en cuanto terminemos, te respondemos."
- [ ] 👤 Borrar `C:\Users\didac\Desktop\claves-vapid-produccion.txt` cuando lleguen las
      notificaciones (así queda validada la clave privada de Render).
- [ ] 👤 ⚠️ Antes de emitir facturas reales desde `/admin`: confirmar la situación fiscal de Jorge
      (autónomo con IVA, exento...). La factura actual no desglosa el IVA y puede no ser válida tal
      cual (ver sección 6).
- [ ] 👤 Confirmar a nombre de quién está el dominio en IONOS. Lo recomendable es que sea de Jorge,
      el titular del negocio.
- [ ] 👤 (Opcional) En Render, quitar `https://gruassanfer-web.onrender.com` de `CORS_ORIGINS` del
      backend: esa dirección ya redirige al dominio y no la necesita (checklist, sección 3).

## 2. SEO fuera de la web

Cómo hacer cada punto: `docs/seo.md` → "Checklist del lanzamiento". Lo que más pesa es la ficha de
Google y sus reseñas.

- [ ] 👤 Search Console: enviar `https://gruassanfer.es/sitemap.xml` y solicitar la indexación de
      las páginas principales (en curso el 2026-09-25).
- [ ] 👤 Search Console: Inspección de URLs → `https://gruassanfer.es/` → "Solicitar
      indexación", para que Google coja el favicon nuevo. Google cambia el icono del resultado (hoy,
      un mundo) cuando vuelve a rastrear la portada; puede tardar de días a semanas. Visto el
      2026-09-25.
- [ ] 👤 Search Console: después de publicar la versión en catalán, Inspección de URLs →
      `https://gruassanfer.es/ca` → "Solicitar indexación". El sitemap ya incluye las 12 páginas en
      catalán, así que Google las irá encontrando igualmente. Visto el 2026-09-26.
- [ ] 👤 Search Console: añadir a Jorge como usuario con permiso "Total" (Configuración →
      Usuarios y permisos).
- [ ] 👤 Bing Webmaster Tools: "Importar desde Google Search Console".
- [ ] 👤 Ficha de Google (Perfil de Empresa): crearla y verificarla. Nombre exacto
      "Grúas Sánfer", sin palabras clave añadidas; zona de servicio; abierto 24 horas; los 5
      servicios; fotos reales.
- [ ] 👤 Validar los datos estructurados en https://search.google.com/test/rich-results.
- [ ] 👤 Mismos nombre, dirección y teléfono en Apple Business Connect, Bing Places, Páginas
      Amarillas y el directorio de empresas del Ajuntament de Linyola o del Consell Comarcal, si
      lo tienen.
- [ ] 👤 Crear las redes sociales previstas (Facebook, Instagram, TikTok y LinkedIn, según
      `company_information.md`) con el enlace a la web.
- [ ] 🤖 Añadir las redes sociales como `sameAs` en `StructuredData.tsx`, cuando existan (la ficha
      de Google va en la tarea urgente de la sección 1).
- [ ] 👤 Conseguir enlaces desde webs de la zona: talleres, centros de baja, la aseguradora,
      prensa local.
- [ ] 👤 (Opcional, de pago) Anuncios de Google para "grúa + zona": es la única forma de salir
      arriba desde el primer día.

## 3. Fallos por corregir

- [ ] 🤖 `/admin` en móviles estrechos (390 px): la fila "Activar notificaciones · Cerrar sesión"
      de la cabecera se sale 11 px por la derecha, "Cerrar sesión" queda cortado y aparece una barra
      de desplazamiento horizontal (`AdminContent.tsx`). Visto el 2026-09-26.

## 4. Propuestas

Las propuestas nuevas se numeran para poder contestar "sí a la 1, 3 y 7". La numeración sigue:
las 12 del 2026-09-25 ya están decididas, la 13 era la del logo del pie y la 14 la de "Configurar
cookies" (hechas). La siguiente será la 15.

No hay propuestas pendientes.

## 5. Contenido y decisiones de Jorge

- [ ] Leer los textos de las 5 páginas de servicio (`services` en `frontend/app/lib/company.ts`).
- [ ] Que una gestoría o un abogado revise `/aviso-legal` y `/politica-de-privacidad`, y sus versiones
      en catalán (`/ca/avis-legal`, `/ca/politica-de-privacitat`).
- [ ] 👤 Revisar los textos en catalán de toda la web (`/ca`): los tradujo la IA el 2026-09-26. Cada
      componente tiene sus textos en los dos idiomas al principio del archivo; los de los servicios
      están en `servicesCa` (`frontend/app/lib/company.ts`).
- [ ] Precio por km definitivo de la calculadora (`pricing.transportPricePerKm` en `company.ts`;
      hoy 0,90 €/km, provisional).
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
- [ ] Lista de poblaciones donde trabaja (para la propuesta 1).
- [ ] ¿Quiere ya el formulario de presupuesto con marca, modelo, peso y longitud del vehículo?
      Lo pidió en `company_information.md` y se dejó para cuando lo pidiera; hoy la calculadora
      solo pide las dos direcciones.
- [ ] Posibles servicios adicionales (`company_information.md`).
- [ ] 👤 Conectar Google Analytics 4 (opcional). El código está listo y probado (2026-09-26, con un ID
      de prueba):
  - el aviso de cookies sale en castellano y en catalán, y vale también para el mapa de Google;
  - Google Analytics solo se carga si se pulsa "Aceptar";
  - "Configurar cookies", en el pie, permite cambiar la elección.

  Falta:
  1. En https://analytics.google.com, con la cuenta de Google del negocio (mejor la de Jorge, la
     misma de la ficha de Google): crear una propiedad "Grúas Sánfer" (zona horaria de España, euros)
     y un flujo de datos web para `https://gruassanfer.es`. Copiar su ID de medición (`G-...`).
  2. En Render → `gruassanfer-web` → Environment: añadir `NEXT_PUBLIC_GA_MEASUREMENT_ID` con ese ID
     y pulsar "Save, rebuild, and deploy" (va dentro del JavaScript: hace falta recompilar).
  3. Comprobarlo: en una ventana de incógnito sale el aviso; tras "Aceptar", el mapa se carga solo
     y la visita aparece en Analytics → Informes → Tiempo real.

  Hasta entonces no se mide nada, no salen el aviso ni "Configurar cookies", y el mapa se ve
  pulsando "Ver el mapa".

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

- **Después de cada servicio**: pedir la reseña en Google.
- **Cada mes**: descargar una copia de la base de datos (Render → `gruassanfer-db` → Recovery →
  "Create export") y guardarla fuera de Render (checklist, sección 2).
- **Cada mes**: mirar el consumo en Render (Billing; 5 GB/mes de tráfico incluidos) y el informe de
  Search Console.
- **De vez en cuando**: publicar en "Novedades" de la ficha de Google.
- **Cada año**: renovar el dominio en IONOS.

## 9. Git

- [ ] 👤 Borrar la rama local `backup-antes-de-reescribir-historial` (historial antiguo, nunca
      subida) cuando se quiera: `git branch -D backup-antes-de-reescribir-historial`.
