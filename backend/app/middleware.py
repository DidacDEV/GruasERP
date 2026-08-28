from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request
from starlette.responses import JSONResponse

# Un poco por encima del límite de subida de archivos (10 MB, ver app/storage.py) para dejar
# margen a la sobrecarga de multipart/form-data. Antes no había ningún límite general de tamaño
# de petición en la API (docs/pre_launch_audit.md, punto 🟡 #5).
MAX_REQUEST_BODY_BYTES = 15 * 1024 * 1024


class MaxBodySizeMiddleware(BaseHTTPMiddleware):
    """Rechaza peticiones cuyo Content-Length declarado supera MAX_REQUEST_BODY_BYTES, antes de
    que lleguen a ningún endpoint."""

    async def dispatch(self, request: Request, call_next):
        content_length = request.headers.get("content-length")
        if content_length is not None and int(content_length) > MAX_REQUEST_BODY_BYTES:
            return JSONResponse(
                status_code=413,
                content={"detail": "La petición supera el tamaño máximo permitido."},
            )
        return await call_next(request)
