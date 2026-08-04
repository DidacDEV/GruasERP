from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.config import settings
from app.routers import admin, contact, customers, drivers, invoices, reviews, services, stats, vehicles
from app.storage import UPLOADS_DIR

app = FastAPI(title="Grúas Sánfer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=["Content-Type", "Authorization"],
)

# Sirve los documentos y fotos subidos (backend/uploads/) como archivos estáticos.
# Nombres de archivo aleatorios (uuid4), no listables: ver docs/database.md para el tradeoff.
app.mount("/uploads", StaticFiles(directory=UPLOADS_DIR), name="uploads")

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
