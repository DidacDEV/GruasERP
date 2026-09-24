import logging

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

logger = logging.getLogger("uvicorn.error")

_DEFAULT_CORS_ORIGINS = "http://localhost:3000"


class Settings(BaseSettings):
    """Configuración de la aplicación, leída de backend/.env."""

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    database_url: str
    cors_origins: str = _DEFAULT_CORS_ORIGINS
    admin_username: str
    admin_password: str

    # Claves VAPID para las notificaciones push reales (Fase 4, ver docs/roadmap.md). Opcionales:
    # sin ellas la app sigue funcionando igual, solo no se envían pushes (ver el warning abajo).
    vapid_public_key: str | None = None
    vapid_private_key: str | None = None
    vapid_subject: str | None = None

    # Documentación interactiva de la API (/docs, /redoc y /openapi.json). Útil en local; en
    # producción se desactiva (ENABLE_API_DOCS=false en render.yaml) para no publicar el mapa
    # completo de endpoints.
    enable_api_docs: bool = True

    @field_validator("database_url")
    @classmethod
    def use_psycopg_driver(cls, url: str) -> str:
        """Render da la URL de la base de datos como "postgresql://..." (y otros hostings como
        "postgres://..."). Con ese prefijo, SQLAlchemy busca el driver psycopg2, que no está
        instalado: este proyecto usa psycopg 3 (requirements.txt). Añadir aquí el driver correcto
        permite usar la URL del hosting tal cual, sin editarla a mano."""
        for prefix in ("postgres://", "postgresql://"):
            if url.startswith(prefix):
                return "postgresql+psycopg://" + url.removeprefix(prefix)
        return url

    @property
    def cors_origins_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]

    @property
    def vapid_configured(self) -> bool:
        return bool(self.vapid_public_key and self.vapid_private_key and self.vapid_subject)


settings = Settings()

# Fallo de configuración más probable el día del lanzamiento (ver docs/pre_launch_audit.md,
# punto 🔴 #1): si CORS_ORIGINS no se define en el hosting real, se queda en localhost:3000 y el
# navegador bloquea todas las peticiones del frontend en producción sin que nada en la app avise.
# Este warning al arrancar es lo único visible en ese caso (queda en los logs del servidor).
if settings.cors_origins == _DEFAULT_CORS_ORIGINS:
    logger.warning(
        "CORS_ORIGINS no está configurado (usando el valor por defecto %r). "
        "Si esto es producción, el frontend real no podrá hacer peticiones a esta API.",
        _DEFAULT_CORS_ORIGINS,
    )

if not settings.vapid_configured:
    logger.warning(
        "VAPID_PUBLIC_KEY/VAPID_PRIVATE_KEY/VAPID_SUBJECT no están configurados: las "
        "notificaciones push al conductor no se enviarán hasta rellenarlos en .env."
    )
