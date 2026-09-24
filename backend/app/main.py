from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.middleware import MaxBodySizeMiddleware
from app.routers import admin, contact, customers, drivers, invoices, reviews, services, stats, vehicles

# Sin la ruta del esquema OpenAPI, FastAPI tampoco publica /docs ni /redoc (ver
# enable_api_docs en app/config.py).
app = FastAPI(
    title="Grúas Sánfer API",
    openapi_url="/openapi.json" if settings.enable_api_docs else None,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    # Además de los orígenes explícitos de arriba, admite cualquier IP de red local (192.168.x.x,
    # 10.x.x.x, 172.16-31.x.x) hablando con el frontend de desarrollo en el puerto 3000. Esto es lo
    # que permite probar la web desde el móvil por la misma WiFi que el ordenador (ver
    # frontend/next.config.ts) sin tener que añadir la IP a mano cada vez que cambia de red — esas
    # IPs solo son alcanzables desde dentro de la propia red local, así que no amplía el acceso
    # público real. En producción esto no coincide con ningún origen real (un dominio público no
    # tiene forma de IP privada), así que no afecta a la seguridad de CORS ese día.
    allow_origin_regex=r"^http://(192\.168|10\.\d{1,3}|172\.(1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}:3000$",
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=["Content-Type", "Authorization"],
)
app.add_middleware(MaxBodySizeMiddleware)

# Los documentos/fotos subidos (backend/uploads/) ya no se sirven como archivos estáticos
# públicos: ahora pasan por GET /admin/services/uploads/{archivo}, protegido por Basic Auth como
# el resto de /admin (ver app/routers/services.py y docs/pre_launch_audit.md, punto 🟢 #3).

app.include_router(contact.router)
app.include_router(reviews.router)
app.include_router(admin.router)
app.include_router(customers.router)
app.include_router(vehicles.router)
app.include_router(drivers.router)
app.include_router(services.router)
app.include_router(invoices.router)
app.include_router(stats.router)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}
