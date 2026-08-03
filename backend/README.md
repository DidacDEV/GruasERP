# Backend — Grúas Sánfer

API en FastAPI que da soporte a los formularios de la web (contacto y reseñas de clientes),
respaldada por PostgreSQL a través de SQLAlchemy y Alembic.

## Requisitos

- Python 3.11+ (el entorno virtual incluido usa 3.14)
- PostgreSQL en ejecución localmente

## Primer arranque

1. Crea un usuario y una base de datos dedicados (una sola vez):

   ```
   psql -U postgres
   CREATE USER gruasapp WITH PASSWORD 'tu_contraseña';
   CREATE DATABASE gruaserp OWNER gruasapp;
   ```

2. Copia `.env.example` a `.env` y rellena `DATABASE_URL` con esa contraseña.

3. Activa el entorno virtual e instala dependencias (ya están instaladas en `.venv`, pero tras
   clonar el repo en otra máquina haría falta):

   ```
   .venv\Scripts\activate
   pip install -r requirements.txt
   ```

4. Aplica las migraciones:

   ```
   alembic upgrade head
   ```

5. Arranca el servidor:

   ```
   uvicorn app.main:app --reload --port 8000
   ```

La API queda disponible en `http://localhost:8000` (docs interactivas en `/docs`).

## Estructura

```
app/
  main.py        # instancia de FastAPI, CORS, routers
  config.py       # configuración (lee .env)
  database.py      # motor de SQLAlchemy, sesión, Base
  models.py         # tablas: ContactMessage, Review
  schemas.py         # esquemas Pydantic de entrada/salida
  crud.py             # funciones de acceso a datos
  routers/
    contact.py         # POST /contact-messages
    reviews.py           # POST /reviews, GET /reviews
alembic/              # migraciones de base de datos
```

## Moderación de reseñas

Las reseñas se guardan con `is_published = false`. Publícalas o ocúltalas desde la página
`/admin` del frontend (usuario/contraseña definidos en `ADMIN_USERNAME`/`ADMIN_PASSWORD` en
`.env`), o directamente en la base de datos si lo prefieres:

```sql
UPDATE reviews SET is_published = true WHERE id = <id>;
```

## Nuevos cambios en el modelo de datos

Tras modificar `app/models.py`, genera y aplica una migración:

```
alembic revision --autogenerate -m "descripción del cambio"
alembic upgrade head
```
