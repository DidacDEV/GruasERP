# Pendientes (backlog)

Lista única de todo lo que falta en el proyecto, para las personas y para la IA. Sustituye a las
listas que había repartidas por varios documentos. **Lo pendiente solo se apunta aquí.**

**Cómo se usa**

- Quién hace cada tarea: 👤 una persona (Jorge para su contenido y sus decisiones), 🤖 la IA.
- Las **propuestas** (sección 4) necesitan un sí o un no antes de hacerse.
- Al terminar una tarea, **se borra de aquí** y se anota en `docs/CHANGELOG.md` (y en
  `docs/current_state.md` si es importante). Así este archivo solo tiene lo que falta.
- Una tarea nueva se añade en su sección, con la fecha en que se vio.

*Actualizado: 2026-09-25.*

---

## 1. Ahora: terminar el lanzamiento

Por este orden:

- [ ] 🤖 `/admin`: añadir `autocomplete="current-password"` al campo de contraseña
      (`AdminContent.tsx`). Sin él, el móvil puede no ofrecer guardarla. Conviene tenerlo antes de
      instalar el panel en el móvil de Jorge.
- [ ] 👤 Pruebas con el móvil, siempre en `https://gruassanfer.es/admin` y no en `onrender.com`
      (checklist, sección 5):
  - entrar con las credenciales nuevas;
  - dar de alta a Jorge en Conductores (sin conductor activo no hay asignación automática);
  - instalar el panel en su móvil y activar las notificaciones;
  - enviar un formulario real desde `/contacto` y comprobar que llegan el aviso y el mensaje;
  - subir una foto a un servicio de prueba, reiniciar el backend (Manual Deploy → Restart
    service) y comprobar que la foto sigue;
  - borrar los datos de prueba.
- [ ] 👤 Borrar `C:\Users\didac\Desktop\claves-vapid-produccion.txt` cuando lleguen las
      notificaciones (así queda validada la clave privada de Render).
- [ ] 👤 ⚠️ Antes de emitir facturas reales desde `/admin`: confirmar la situación fiscal de Jorge
      (autónomo con IVA, exento...). La factura actual no desglosa el IVA y puede no ser válida tal
      cual (ver sección 6).
- [ ] 👤 Confirmar a nombre de quién está el dominio en IONOS. Lo recomendable es que sea de Jorge,
      el titular del negocio.

## 2. SEO fuera de la web

Cómo hacer cada punto: `docs/seo.md` → "Checklist del lanzamiento". Lo que más pesa es la ficha de
Google y sus reseñas.

- [ ] 👤 Search Console: enviar `https://gruassanfer.es/sitemap.xml` y solicitar la indexación de
      las páginas principales (en curso el 2026-09-25).
- [ ] 👤 Search Console: Inspección de URLs → `https://gruassanfer.es/` → "Solicitar
      indexación", para que Google coja el favicon nuevo. Google cambia el icono del resultado (hoy,
      un mundo) cuando vuelve a rastrear la portada; puede tardar de días a semanas. Visto el
      2026-09-25.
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
- [ ] 🤖 Añadir la ficha de Google y las redes como `sameAs` en `StructuredData.tsx`, cuando
      existan.
- [ ] 👤 Conseguir enlaces desde webs de la zona: talleres, centros de baja, la aseguradora,
      prensa local.
- [ ] 👤 (Opcional, de pago) Anuncios de Google para "grúa + zona": es la única forma de salir
      arriba desde el primer día.

## 3. Fallos por corregir

- [ ] 🤖 Numeración de facturas: el año sale de la hora UTC (`create_invoice` en
      `backend/app/crud.py`). Una factura emitida entre las 00:00 y la 01:00 del 1 de enero (hora
      española) llevaría el número del año anterior. Visto el 2026-09-24.

## 4. Propuestas pendientes de decisión (sí / no)

Numeradas para poder contestar "sí a la 1, 3 y 7".

1. **Poblaciones y preguntas frecuentes en la portada** (SEO local). Necesita la lista de
   poblaciones de Jorge; no se inventa.
2. **Versión en catalán de la web.** Mucha gente de Lleida busca en catalán. Es el cambio más
   grande de la lista.
3. **Vídeo de la portada más ligero** (hoy 14 MB) con imagen de portada, y quitar la animación de
   entrada del hero (el texto aparece, desaparece y vuelve a aparecer). Cada visita gasta 14 MB de
   los 5 GB/mes de tráfico de Render. El 2026-08-28 Jorge pidió dejar el vídeo tal cual; se vuelve
   a proponer por la velocidad en el móvil y por el coste.
4. **Portada con caché (ISR)** en vez de generarse en cada visita por las reseñas.
5. **`/sobre-nosotros`**: ocultar "Visor 3D en construcción" y las fotos "próximamente" hasta
   tener el contenido.
6. **Mapa de Google Maps que solo se cargue al pulsarlo**: evita sus cookies sin consentimiento.
7. **Borrar de `public/` los archivos sin uso**: 3 modelos `.glb` (70 MB: `grua.glb`,
   `grua completa.glb` y `grua1.glb`; el visor está pausado), `media/00000.mp4` (10 MB) y la imagen
   de Gemini (`.jfif`). Los `.glb` se pueden guardar fuera del repo hasta tener los definitivos.
8. **"Ver ruta" en Mis servicios** (`MyServicesSection.tsx`, `ServiceExpediente.tsx`): pasar
   primero por la recogida. Hoy navega directamente a la entrega.
9. **Desactivar la dirección `gruassanfer-web.onrender.com`** (Render → Custom Domains) para que
   la web solo exista en `gruassanfer.es`. En contra: la dirección antigua daría 404, no
   redirigiría.
10. **Botón "Déjanos tu reseña en Google"** en lugar del formulario de reseñas de la web: las
    reseñas de la web no cuentan para Google. Necesita el enlace de la ficha.
11. **Botón "Pedir reseña por WhatsApp"** en los servicios completados de `/admin`: abre WhatsApp
    con el mensaje y el enlace de la ficha, dirigido al teléfono del cliente. Necesita el enlace.
12. **"Confirmar por WhatsApp" de la calculadora con el mensaje ya escrito** (recogida, entrega, km
    y precio), como ya hace el aviso de "dirección no encontrada". Así Jorge recibe los datos sin
    que el cliente tenga que repetirlos. Nueva, 2026-09-25.
13. **Logo visible en el pie de página.** El logo es negro y casi no se ve sobre el fondo oscuro
    del pie. Mostrarlo en blanco, como ya hace la portada (`brightness-0 invert` en `Hero.tsx`):
    una clase más en `Footer.tsx`. Nueva, 2026-09-25.

## 5. Contenido y decisiones de Jorge

- [ ] Leer los textos de las 5 páginas de servicio (`services` en `frontend/app/lib/company.ts`).
- [ ] Que una gestoría o un abogado revise `/aviso-legal` y `/politica-de-privacidad`.
- [ ] Precio por km definitivo de la calculadora (`pricing.transportPricePerKm` en `company.ts`;
      hoy 0,90 €/km, provisional).
- [ ] Nombres de las aseguradoras (`company_information.md`, "Pendiente de confirmar").
- [ ] Fotos reales del fundador, la plataforma y la cuchara (hoy se muestra
      `ImagePlaceholder.tsx`), y de la grúa sin retocar: las dos actuales muestran matrículas
      distintas (5241/6241 FRC). Difuminar la matrícula del coche del cliente que se ve encima.
      Idea suya: de portada, la grúa cargando 3 vehículos, cuando la cuchara esté reparada.
- [ ] Logotipo oficial y colores corporativos definitivos (`company_information.md`). Al cambiar
      el logo, rehacer también `app/favicon.ico` (cómo, en `docs/seo.md`).
- [ ] Modelos 3D `.glb` definitivos para el visor de `/sobre-nosotros`, que está pausado.
- [ ] Lista de poblaciones donde trabaja (para la propuesta 1).
- [ ] ¿Quiere ya el formulario de presupuesto con marca, modelo, peso y longitud del vehículo?
      Lo pidió en `company_information.md` y se dejó para cuando lo pidiera; hoy la calculadora
      solo pide las dos direcciones.
- [ ] Posibles servicios adicionales (`company_information.md`).
- [ ] (Opcional) Crear la propiedad de Google Analytics 4 y poner `NEXT_PUBLIC_GA_MEASUREMENT_ID`
      en Render. Sin ella no hay analítica ni aviso de cookies.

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
