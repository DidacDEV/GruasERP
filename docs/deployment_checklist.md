# Despliegue en Render

Guía del despliegue en producción y de cómo publicar cambios después. Desde el 2026-09-24 todo
vive en [Render](https://render.com) (ver "Hosting" en `docs/decisions.md`). La configuración de
las 3 piezas está en `render.yaml` (raíz del repo), comentada línea a línea: si algo de este
documento y ese archivo no coinciden, manda el archivo.

---

## 1. Qué hay en producción

| Pieza | Servicio en Render | Plan | Coste aprox./mes |
|---|---|---|---|
| Base de datos PostgreSQL 18 | `gruassanfer-db` | `0.1c-256mb` (antes "Basic-256mb"), 1 GB | 6,30 $ |
| Backend FastAPI | `gruassanfer-api` | `0.5c-512mb` (antes "Starter") + disco de 5 GB | 8,25 $ |
| Web Next.js (pública + `/admin`) | `gruassanfer-web` | `0.5c-512mb` | 7 $ |

Total: unos 21,5 $/mes (precios de septiembre de 2026), con el workspace en el plan gratuito
Hobby. Todo en la región de Fráncfort (UE).

- **Por qué no los planes gratis**: el disco persistente (fotos de los servicios) y las
  migraciones automáticas (`preDeployCommand`) solo existen en los planes de pago; la Postgres
  gratis se borra a los 30 días y no tiene copias; y una web gratis se apaga tras 15 min sin
  visitas (el siguiente visitante espera ~1 min).
- **Tráfico**: el plan Hobby incluye 5 GB/mes de salida; a partir de ahí, 0,15 $/GB. Lo que más
  gasta es el vídeo de la portada (1,4 MB por visita desde el 2026-09-26; antes, 14 MB). El
  consumo se ve en Dashboard → Billing.
- **Dominios propios**: el plan Hobby incluye 2 (`gruassanfer.es` y su `www`); cada uno extra,
  0,25 $/mes. La API se queda en `gruassanfer-api.onrender.com`: no necesita dominio propio.

## 2. Copias de seguridad

- **Base de datos**: Render permite recuperarla en cualquier momento de los últimos 3 días (plan
  Hobby; 7 con el plan Pro). Además, en Dashboard → `gruassanfer-db` → Recovery → "Create export"
  se descarga una copia completa. **Descargar una al mes y guardarla fuera de Render.**
- **Fotos y documentos** (disco `uploads`): copia automática diaria que se guarda 7 días
  (Dashboard → `gruassanfer-api` → Disks). Restaurar una copia borra lo subido después de ella.

## 3. Variables de entorno

Las que llevan "Dashboard" se piden al crear el Blueprint y después se cambian en Dashboard →
servicio → Environment (`sync: false` en `render.yaml`: son secretas o dependen del dominio). El
resto están escritas en `render.yaml`.

**Backend (`gruassanfer-api`)**

| Variable | Valor | Dónde |
|---|---|---|
| `DATABASE_URL` | La pone Render (URL interna de `gruassanfer-db`). `app/config.py` le añade el driver `psycopg` | `render.yaml` |
| `CORS_ORIGINS` | Direcciones de la web, separadas por comas. Valor actual: `https://gruassanfer.es,https://gruassanfer-web.onrender.com` (la segunda sobra desde que esa dirección redirige al dominio, sección 6; se puede quitar). Si no coincide, la web no puede hablar con la API (formularios, reseñas y `/admin` fallan) | Dashboard |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | Login de `/admin`: distinto del de local. Contraseña larga y única (p. ej. 4-5 palabras al azar), guardada en el gestor de contraseñas del móvil | Dashboard |
| `VAPID_PUBLIC_KEY` / `VAPID_PRIVATE_KEY` | Par propio de producción: `python generate_vapid_keys.py` (en `backend/`). La privada no se pega en chats, commits ni capturas | Dashboard |
| `VAPID_SUBJECT` | `mailto:gruassanfer@gmail.com` | `render.yaml` |
| `ENABLE_API_DOCS` | `false`: sin `/docs` ni `/openapi.json` en producción | `render.yaml` |
| `PYTHON_VERSION` | `3.14.6`, la del entorno virtual local | `render.yaml` |

**Web (`gruassanfer-web`)**

| Variable | Valor | Dónde |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | URL del backend, p. ej. `https://gruassanfer-api.onrender.com`. Si falta, aparece el aviso amarillo de `ConfigWarningBanner.tsx` en toda la web | Dashboard |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | El mismo valor que `VAPID_PUBLIC_KEY` del backend | Dashboard |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | `G-2SW5WWRGD4`, el ID de medición de Google Analytics 4 (desde el 2026-10-03). No es secreto: Google lo enseña en cada página. Sin él no hay analítica ni aviso de cookies | `render.yaml` |
| `NODE_VERSION` | `24.18.0`, la de local | `render.yaml` |

Las `NEXT_PUBLIC_*` se copian dentro del JavaScript al compilar: después de cambiarlas hay que
volver a compilar la web (al guardar, "Save, rebuild, and deploy").

## 4. Primer despliegue (paso a paso)

1. **Claves VAPID de producción**: en `backend/`, con el entorno virtual activado,
   `python generate_vapid_keys.py`. Tener a mano los dos valores.
2. **Cuenta de Render**: en https://dashboard.render.com, registrarse con GitHub y dar acceso al
   repositorio `GruasERP`. Añadir una tarjeta en Billing (los planes de pago la necesitan).
3. **Crear el Blueprint**: New → Blueprint → elegir el repositorio y la rama `main`. Render lee
   `render.yaml`, enseña las 3 piezas y pide los valores de la sección 3 marcados "Dashboard".
   Las URLs que aún no existen se ponen como se espera que queden
   (`https://gruassanfer-web.onrender.com`, `https://gruassanfer-api.onrender.com`).
4. **Esperar** (~10 min la primera vez): base de datos → backend (instala, aplica las migraciones
   y arranca) → web (compila y arranca). El progreso se ve en cada servicio → Events / Logs.
5. **Comprobar las URLs reales** en la cabecera de cada servicio: si Render añadió un sufijo
   (porque ese nombre ya existía en otra cuenta), corregir `CORS_ORIGINS` y `NEXT_PUBLIC_API_URL`
   y volver a desplegar la web.
6. **Verificar** (sección 5).
7. **En el `/admin` de producción**: dar de alta a Jorge en Conductores (sin un conductor activo,
   los servicios nuevos no se asignan solos); en su móvil, abrir `https://gruassanfer.es/admin` en
   Chrome → "Añadir a pantalla de inicio" y pulsar "Activar notificaciones". Siempre desde el
   dominio, no desde `onrender.com`: la app instalada, las notificaciones y la contraseña guardada
   van ligadas a la dirección.

## 5. Verificación después de desplegar

- `https://<api>/health` responde `{"status":"ok"}` y `https://<api>/docs` da 404.
- Ninguna página muestra el aviso amarillo de configuración.
- Enviar el formulario de contacto real: llega a `/admin` → Formularios (valida
  `NEXT_PUBLIC_API_URL` y `CORS_ORIGINS` a la vez) y llega la notificación al móvil. Borrarlo
  después.
- Subir una foto desde "Mis servicios" y volver a verla. Reiniciar el backend (Manual Deploy →
  Restart service) y comprobar que la foto sigue ahí (valida el disco persistente).
- `https://<web>/robots.txt` y `/sitemap.xml` salen con `https://gruassanfer.es`.
- Pasar la portada por https://search.google.com/test/rich-results y seguir la guía "SEO fuera de
  la web" de `docs/seo.md` (Search Console, ficha de Google...). A Google se le da siempre
  `gruassanfer.es`, nunca la dirección de `onrender.com`.

## 6. Dominio propio `gruassanfer.es`

Conectado el 2026-09-25. Está registrado en **IONOS**, que también gestiona su DNS: Menú →
Dominios & SSL → `gruassanfer.es` → Acciones → DNS. Registros que necesita Render:

| Tipo | Nombre de host | Valor | Para qué |
|---|---|---|---|
| A | `@` | `216.24.57.1` | El dominio principal apunta a Render (IP de su balanceador) |
| CNAME | `www` | `gruassanfer-web.onrender.com` | `www`, que Render redirige al dominio principal |

- **Sin registro AAAA en `@`**: Render solo usa IPv4. IONOS lo quitó solo al cambiar el registro
  A. Si volviera a aparecer, hay que borrarlo: los móviles con IPv6 verían la página de IONOS y el
  certificado podría fallar.
- **No tocar** los registros MX, el TXT (`v=spf1 ...`) ni los CNAME `autodiscover` y
  `_domainconnect`: son del correo y del sistema de IONOS.
- En Render (`gruassanfer-web` → Settings → Custom Domains) están `gruassanfer.es` y
  `www.gruassanfer.es`. Render renueva solo el certificado HTTPS.
- La dirección que Render dio a la web al crearla (`gruassanfer-web.onrender.com`) sigue activa,
  pero desde el 2026-09-26 redirige (308, permanente) a la misma página de `gruassanfer.es`
  (`redirects()` en `frontend/next.config.ts`). Así solo existe una copia de la web y los enlaces
  antiguos siguen funcionando. No hace falta desactivarla en Render.
- `CORS_ORIGINS` (sección 3) lleva el dominio. `www` no hace falta: siempre redirige al dominio
  principal antes de cargar la página. La API sigue en `gruassanfer-api.onrender.com` y
  `NEXT_PUBLIC_API_URL` no cambió.
- Después de un cambio en el DNS, algunos ordenadores y móviles tardan hasta 1 hora en ver la
  dirección nueva (los registros caducan a los 3600 s). Mientras tanto pueden ver la página antigua
  o un aviso de certificado.
- Mantener al día la renovación del dominio en IONOS: si caduca, dejan de funcionar la web y el
  correo del dominio.

Para cambiar de dominio en el futuro, cambiar primero `company.domain`
(`frontend/app/lib/company.ts`): de ahí salen las canónicas, el sitemap, `robots.txt`, las vistas
previas y los datos estructurados. Después, repetir estos pasos y actualizar `CORS_ORIGINS`.

## 7. Día a día: cómo publicar cambios

```
Tu ordenador                          GitHub (main)               Render
1. cambiar el código  →  2. probar  →  3. commit + push  →  4. despliega solo lo que cambió
```

- **`main` es producción.** Todo lo que llega a `main` se publica solo, en 2-5 minutos. Nada de lo
  que hagas en local afecta a la web real hasta ese push, así que se trabaja y se prueba en local
  como siempre (backend + frontend + base de datos local) y solo se sube lo que ya funciona:
  `npm run lint` y `npm run build` sin errores, y el flujo que se ha tocado probado a mano.
- **Qué se despliega**: un cambio en `frontend/` despliega solo la web; en `backend/`, solo la
  API; en `docs/`, nada; en `render.yaml`, Render actualiza la configuración.
- **Cortes**: la web cambia de versión sin cortes. La API se para unos segundos en cada
  despliegue (con disco persistente no pueden convivir dos versiones), así que un formulario
  enviado justo en ese momento falla con el aviso de "sin conexión".
- **Cambios en la base de datos**: en local, `alembic revision --autogenerate -m "..."` y
  `alembic upgrade head`, y subir el archivo de la migración junto con el código. En Render se
  aplica sola antes de arrancar la versión nueva; si falla, el despliegue se cancela y sigue la
  anterior. Mejor migraciones que no rompan la versión que sigue funcionando: columnas nuevas
  opcionales (nullable) y no borrar ni renombrar columnas en el mismo cambio que deja de usarlas.
- **Si la web necesita algo nuevo de la API**: subir primero el backend, o en el mismo push
  sabiendo que durante un par de minutos la web nueva puede hablar con la API anterior.
- **Si algo sale mal**: Dashboard → servicio → Deploys → "Rollback" junto a un despliegue
  anterior que funcionaba. El rollback no deshace las migraciones de la base de datos ni el
  contenido del disco, y **desactiva el despliegue automático** del servicio: una vez subido el
  arreglo, volver a activarlo en Settings (Auto-Deploy). Los errores se ven en Logs.
- **Textos, precios y fotos**: `frontend/app/lib/company.ts` y `frontend/public/images/`, con el
  mismo flujo.
- **Variables de entorno**: Dashboard → servicio → Environment (no en el código).
- **Datos**: la base de datos local es de pruebas y la de producción tiene clientes reales. No
  conectar nunca el backend local a la base de datos de producción, y no dejar datos inventados en
  producción después de una prueba.
- **Documentación**: cada cambio, con su entrada en `docs/CHANGELOG.md` y `docs/current_state.md`,
  como siempre. Lo que queda por hacer se apunta en `docs/backlog.md`.
- **Nunca `git pull` ni merge desde una copia antigua del repo**: el historial se reescribió el
  2026-08-28 para quitar `node_modules/`, y mezclarlo con una copia anterior lo volvería a meter.

## 8. Detalles técnicos que no hay que perder

- **Un solo proceso de uvicorn**: el limitador antispam (`backend/app/rate_limit.py`) guarda su
  cuenta en memoria. Con varios procesos, el límite real por IP se multiplicaría por su número.
- **IP real detrás del proxy**: uvicorn arranca con `--proxy-headers --forwarded-allow-ips='*'`.
  Render pone la IP real del visitante la primera en `X-Forwarded-For`; sin esas opciones, todas
  las peticiones parecerían venir de la IP privada del proxy y el antispam las eximiría a todas.
  `'*'` es seguro porque al servicio solo se llega a través del proxy de Render.
- **Disco**: solo sobrevive lo que se escribe en `backend/uploads/` (el punto de montaje). El
  disco no está disponible durante la compilación ni durante el `preDeployCommand`.
- **Límite de subida**: la API rechaza peticiones de más de 15 MB (`backend/app/middleware.py`) y
  archivos de más de 10 MB (`backend/app/storage.py`).
- **Servicios de mapas gratuitos desde Render** (Photon, Nominatim, OSRM): todas las peticiones
  llevan un User-Agent propio (`frontend/app/lib/httpRetry.ts`); con el genérico de Node, Photon
  las limitaba a ratos. Nominatim responde 429 a Render (IPs de salida compartidas con otros
  clientes), así que Photon es el proveedor principal en todo y Nominatim solo la reserva. Para
  probar un servicio externo desde el propio servidor: Dashboard → `gruassanfer-web` → Shell, y
  `curl -s -o /dev/null -w '%{http_code}' "<url>"`.
- **Probar la API con tildes desde Windows**: curl (desde Git Bash o PowerShell) e
  `Invoke-RestMethod` envían las letras con tilde escritas en la línea de comandos en Latin-1, no
  en UTF-8, y el servidor recibe `�`. De ahí salió la falsa alarma de "Tàrrega → Albania"
  (2026-09-24). Para probar con tildes: guardar el cuerpo en un archivo UTF-8 (VS Code lo hace por
  defecto) y enviarlo con `curl --data-binary @cuerpo.json`, o probar desde el navegador, que
  siempre envía UTF-8.
- **Base de datos sin acceso público**: `ipAllowList: []` en `render.yaml`. Para conectarse desde
  fuera (p. ej. con pgAdmin) hay que añadir antes la IP propia en Dashboard → `gruassanfer-db` →
  Info → Networking.

---

*Creado: 2026-08-28 (puntos 🟡 #1 y #2 de `docs/pre_launch_audit.md`). Reescrito el 2026-09-24
para Render. Dominio conectado el 2026-09-25.*
