import json
import logging

import requests
from pywebpush import WebPushException, webpush
from sqlalchemy.orm import Session

from app import crud, models
from app.config import settings

logger = logging.getLogger("uvicorn.error")

# Cuánto tiempo guarda el aviso el servicio push (el de Google, en Android) si el móvil no está
# conectado en ese momento: sin cobertura, apagado, en ahorro de batería... Se entrega en cuanto
# vuelve a conectarse. pywebpush manda 0 si no se le dice nada, y con 0 el aviso se descartaba en
# vez de esperar (2026-10-09).
PUSH_TTL_SECONDS = 24 * 60 * 60


def send_push_to_all(db: Session, title: str, body: str, busy_url: str | None = None) -> None:
    """Envía una notificación push real (Fase 4, ver docs/roadmap.md) a todos los dispositivos
    suscritos — en la práctica, el móvil del conductor. Llamada en segundo plano: si falla, no
    debe romper la petición que la disparó (p. ej. el envío del formulario público).

    busy_url: si se pasa, la notificación lleva un botón "Ocupado" que abre este enlace (el
    WhatsApp del cliente con un mensaje ya escrito, ver app/whatsapp.py). La notificación viaja
    cifrada: solo la pueden leer los dispositivos suscritos."""
    if not settings.vapid_configured:
        return

    content = {"title": title, "body": body}
    if busy_url:
        content["busy_url"] = busy_url
    payload = json.dumps(content)
    for subscription in crud.get_all_push_subscriptions(db):
        _send_one(db, subscription, payload)


def _send_one(db: Session, subscription: models.PushSubscription, payload: str) -> None:
    try:
        webpush(
            subscription_info={
                "endpoint": subscription.endpoint,
                "keys": {"p256dh": subscription.p256dh, "auth": subscription.auth},
            },
            data=payload,
            vapid_private_key=settings.vapid_private_key,
            vapid_claims={"sub": settings.vapid_subject},
            ttl=PUSH_TTL_SECONDS,
            # Prioridad alta: Android entrega el aviso al momento aunque el móvil esté en reposo,
            # en vez de esperar a que se despierte. La web promete que el conductor recibe el
            # formulario al momento (ContactForm.tsx).
            headers={"Urgency": "high"},
            # Este envío ocurre en medio de la petición del formulario público: un timeout corto
            # evita que un servicio push lento deje esperando al cliente que lo está rellenando.
            timeout=5,
        )
    except WebPushException as exc:
        status_code = exc.response.status_code if exc.response is not None else None
        if status_code in (404, 410):
            # El navegador ha invalidado esta suscripción (desinstalada, permiso revocado...):
            # ya no sirve reintentar, así que la limpiamos para no acumular basura.
            crud.delete_push_subscription_by_endpoint(db, subscription.endpoint)
        else:
            logger.warning("No se pudo enviar la notificación push: %s", exc)
    except requests.RequestException as exc:
        logger.warning("No se pudo contactar con el servicio push: %s", exc)
