# Backend — Grúas Sánfer

API en FastAPI que da soporte a la web pública (contacto y reseñas de clientes) y al ERP interno
(`/admin` y `/driver`), respaldada por PostgreSQL a través de SQLAlchemy y Alembic. Ver el
`README.md` de la raíz del repo para una vista general del sistema completo.

## Requisitos

- Python 3.11+ (el entorno virtual incluido usa 3.14)
- PostgreSQL en ejecución localmente

## Cada vez que quieras probarlo

PostgreSQL está instalado como servicio de Windows (`postgresql-x64-18`) y arranca solo con el
sistema, así que normalmente no necesitas tocarlo. Solo hacen falta 2 pasos:

1. Abre una terminal en `backend/` y activa el entorno virtual:

   ```
   .venv\Scripts\activate
   ```

2. Arranca el servidor:

   ```
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

   Alternativa: haz doble clic en `backend/start-server.bat`, que activa el entorno virtual
   y arranca uvicorn automáticamente en su propia ventana.

   `--host 0.0.0.0` (en vez del `127.0.0.1` por defecto de uvicorn) es necesario para poder
   probar la web desde el móvil por la misma WiFi que el ordenador — con solo `127.0.0.1`, el
   backend rechaza cualquier conexión que no venga del propio ordenador, aunque el frontend y el
   CORS estén bien configurados (ver `frontend/next.config.ts` y `app/main.py`).

La API queda disponible en `http://localhost:8000` (docs interactivas en `/docs`,
comprobación rápida de que todo va bien en `/health`). Para parar el servidor, `Ctrl+C`.

Si por lo que sea el servicio de PostgreSQL estuviera parado, arráncalo con:

```
net start postgresql-x64-18
```

(requiere terminal como administrador).

## Primer arranque (solo una vez, al clonar el repo)

1. Crea un usuario y una base de datos dedicados:

   ```
   psql -U postgres
   CREATE USER gruasapp WITH PASSWORD 'tu_contraseña';
   CREATE DATABASE gruaserp OWNER gruasapp;
   ```

2. Copia `.env.example` a `.env` y rellena `DATABASE_URL` con esa contraseña.

3. Instala las dependencias dentro del entorno virtual:

   ```
   .venv\Scripts\activate
   pip install -r requirements.txt
   ```

4. Aplica las migraciones:

   ```
   alembic upgrade head
   ```

5. Arranca el servidor como se indica arriba.

## Estructura

```
app/
  main.py        # instancia de FastAPI, CORS y routers
  config.py       # configuración (lee .env)
  database.py      # motor de SQLAlchemy, sesión, Base
  models.py         # tablas: ContactMessage, Review + ERP (Customer, Vehicle, Driver, Service, Document, Invoice)
  schemas.py         # esquemas Pydantic de entrada/salida
  crud.py             # funciones de acceso a datos
  auth.py              # HTTP Basic: require_admin (único login, .env)
  storage.py            # guarda/borra archivos subidos en uploads/
  routers/
    contact.py            # POST /contact-messages
    reviews.py              # POST /reviews, GET /reviews
    admin.py                  # /admin/contact-messages, /admin/reviews (moderación)
    customers.py               # /admin/customers
    vehicles.py                  # /admin/vehicles
    drivers.py                    # /admin/drivers (registro de conductores, no login)
    services.py                    # /admin/services (+ from-contact-message, documentos)
    invoices.py                     # /admin/invoices
    stats.py                         # /admin/stats
alembic/              # migraciones de base de datos
uploads/               # archivos subidos (no versionado en git)
generate_vapid_keys.py # genera un par de claves VAPID para las notificaciones push
```

Todos los endpoints de `/admin/*` requieren `Authorization: Basic` con `ADMIN_USERNAME`/
`ADMIN_PASSWORD` — es el único login de todo el sistema (no hay una cuenta separada para
conductores: ver `docs/decisions.md`, "Panel único"). Documentación interactiva completa de todos
los endpoints en `/docs` (solo en local: en producción está desactivada con
`ENABLE_API_DOCS=false`).

## Producción (Render)

En Render el backend no se arranca con `--reload`: usa el `startCommand` de `render.yaml` (un solo
proceso de uvicorn, con `--proxy-headers --forwarded-allow-ips='*'` para que el antispam vea la
IP real del visitante). Las migraciones (`alembic upgrade head`) se aplican solas antes de cada
despliegue, y `uploads/` es un disco persistente. Guía completa: `docs/deployment_checklist.md`.

## Moderación de reseñas y formularios

Desde la página `/admin` del frontend (usuario/contraseña definidos en
`ADMIN_USERNAME`/`ADMIN_PASSWORD` en `.env`) puedes:

- Publicar u ocultar reseñas (se guardan con `is_published = false` por defecto).
- Eliminar reseñas y formularios de contacto (acción irreversible, pide confirmación).

También puedes hacerlo directamente en la base de datos si lo prefieres:

```sql
UPDATE reviews SET is_published = true WHERE id = <id>;
DELETE FROM reviews WHERE id = <id>;
DELETE FROM contact_messages WHERE id = <id>;
```

## Nuevos cambios en el modelo de datos

Tras modificar `app/models.py`, genera y aplica una migración:

```
alembic revision --autogenerate -m "descripción del cambio"
alembic upgrade head
```
