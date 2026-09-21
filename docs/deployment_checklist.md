# Checklist de despliegue

Este documento recoge las decisiones de infraestructura que quedaron pendientes en
`docs/pre_launch_audit.md` (puntos 🟡 #1 y #2). No es un plan de arquitectura nuevo, es la lista
de pasos y variables a rellenar el día que se decida dónde alojar esto. Mientras el proyecto siga
en local, esto queda como referencia.

---

## 1. Elegir hosting

Decisiones pendientes, sin tomar todavía:

- **Frontend** (Next.js): ¿Vercel, un VPS, o el mismo servidor que el backend?
- **Backend** (FastAPI): ¿un VPS (Railway, Render, un servidor propio...) o algo serverless?
- **Base de datos** (PostgreSQL): ¿gestionada (Railway, Supabase, RDS...) o en el mismo VPS que el
  backend?
- **`backend/uploads/`**: necesita **disco persistente**, no efímero (docs/pre_launch_audit.md,
  punto 🟡 #2). Si el hosting del backend usa contenedores/disco efímero (ej. la mayoría de PaaS
  por defecto), un reinicio del servidor borraría todas las fotos/documentos de clientes reales.
  Opciones: un volumen persistente montado, o mover el almacenamiento a un servicio externo
  (S3-compatible) — esto último implicaría cambiar `backend/app/storage.py`, no es un cambio
  trivial de configuración.

## 2. Variables de entorno a configurar en el hosting real

**Frontend** (build-time — `NEXT_PUBLIC_*` se incrusta en el JS en el momento de `npm run build`,
no se puede cambiar después sin rebuildar):

| Variable | Valor en producción |
|---|---|
| `NEXT_PUBLIC_API_URL` | URL pública real del backend (ej. `https://api.gruassanfer.com`). **Nunca dejar el valor por defecto de `frontend/app/lib/api.ts` (`localhost:8000`)** — es el fallo más probable del lanzamiento (docs/pre_launch_audit.md, punto 🔴 #1). Desde esta sesión, si se olvida, aparece un aviso amarillo visible en toda la web (`ConfigWarningBanner.tsx`) en vez de fallar en silencio. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Opcional. Solo si se ha creado la propiedad de GA4 (ver `docs/current_state.md`, "Website content still pending"). Sin esto, no se carga analítica ni aparece el banner de cookies. |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | Clave pública de las notificaciones push (Fase 4). Debe ser exactamente la misma `VAPID_PUBLIC_KEY` que en `backend/.env` — no es secreta. Sin ella, el botón "Activar notificaciones" de `/admin` no hace nada (ver `docs/CHANGELOG.md`, 2026-09-21). **Importante**: el Web Push API exige HTTPS real (salvo `localhost`) — sin certificado, el service worker no se puede registrar y las notificaciones no funcionarán en producción hasta que el punto 3 (HTTPS) de este checklist esté resuelto. |

**Backend** (`backend/.env`, nunca commiteado a git):

| Variable | Valor en producción |
|---|---|
| `DATABASE_URL` | Cadena de conexión a la Postgres real de producción. |
| `CORS_ORIGINS` | Dominio(s) reales del frontend, separados por coma (ej. `https://gruassanfer.com`). **Nunca dejar el valor por defecto** (`localhost:3000`) — desde esta sesión, si se olvida, queda un warning en los logs del servidor al arrancar (`app/config.py`), pero sigue rompiendo todas las peticiones del frontend real hasta corregirlo. (`app/main.py` también admite por regex cualquier IP de red local en el puerto 3000, para pruebas desde el móvil en desarrollo — un dominio público real nunca coincide con esa forma, así que no sustituye a configurar esta variable en producción.) |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | Credenciales reales del panel `/admin`, distintas de cualquier valor usado en desarrollo. |
| `VAPID_PUBLIC_KEY` / `VAPID_PRIVATE_KEY` / `VAPID_SUBJECT` | Claves de las notificaciones push (Fase 4) — generar un par propio para producción, no reutilizar el de desarrollo (ver `backend/.env.example`). Sin ellas, la app sigue funcionando igual, solo no se envían pushes (aviso en los logs al arrancar, igual que `CORS_ORIGINS`). |

## 3. Proceso del backend

`backend/README.md` solo documenta `uvicorn --reload` (modo desarrollo). En producción hace falta:

- Un proceso real, no `--reload` (ej. `gunicorn -k uvicorn.workers.UvicornWorker` con varios
  workers, o `uvicorn` sin `--reload` detrás de un proceso supervisor).
- **Importante si se usan varios workers/procesos**: el limitador de peticiones antispam
  (`backend/app/rate_limit.py`) guarda su estado en memoria, por proceso. Con N workers, el límite
  real por IP se multiplica por N (cada worker lleva su propia cuenta). A la escala de esta
  empresa esto es aceptable, pero conviene saberlo al decidir cuántos workers usar.
- HTTPS (certificado real — Let's Encrypt si es un VPS propio, automático en la mayoría de PaaS).
- Si hay un proxy inverso delante (nginx, etc.), su límite de tamaño de subida
  (`client_max_body_size` en nginx) debe ser **igual o mayor** que
  `MAX_REQUEST_BODY_BYTES` en `backend/app/middleware.py` (actualmente 15 MB) — si el proxy es más
  estricto, cortará las subidas de fotos/documentos antes de que lleguen a FastAPI.

## 4. Migraciones

En cada despliegue con cambios de esquema: `alembic upgrade head` contra la base de datos de
producción. Decidir quién lo ejecuta y cuándo (¿a mano antes de cada deploy? ¿un paso automático
del pipeline?) — no hay nada montado todavía.

## 5. Verificación post-despliegue

- Enviar el formulario de contacto real y confirmar que llega a `/admin → Formularios` (valida
  `NEXT_PUBLIC_API_URL` + `CORS_ORIGINS` a la vez).
- Confirmar que NO aparece el aviso amarillo de configuración en ninguna página.
- Subir una foto desde "Mis servicios" y verificar que se puede volver a ver (valida el disco
  persistente y el endpoint protegido `/admin/services/uploads/{archivo}`).
- Reiniciar el servicio del backend una vez y comprobar que esa foto sigue existiendo (valida que
  el disco es realmente persistente, no efímero).

---

*Creado: 2026-08-28, a partir de los puntos 🟡 #1 y #2 de `docs/pre_launch_audit.md`.*
