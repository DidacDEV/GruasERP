from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.middleware import MaxBodySizeMiddleware
from app.routers import admin, contact, customers, drivers, invoices, reviews, services, stats, vehicles

app = FastAPI(title="Grúas Sánfer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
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
