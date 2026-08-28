import logging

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

    @property
    def cors_origins_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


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
