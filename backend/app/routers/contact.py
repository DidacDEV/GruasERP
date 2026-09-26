import logging

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app import crud, schemas
from app.database import get_db
from app.push import send_push_to_all
from app.rate_limit import RateLimiter
from app.whatsapp import busy_message_url

logger = logging.getLogger("uvicorn.error")

router = APIRouter(prefix="/contact-messages", tags=["contact"])

# 5 envíos por IP y hora: generoso para un cliente real (nadie manda el formulario 5 veces en una
# hora) pero corta a un bot en bucle (docs/pre_launch_audit.md, punto 🟡 #3).
_rate_limiter = RateLimiter(max_requests=5, window_seconds=3600)


@router.post(
    "",
    response_model=schemas.ContactMessageOut | None,
    status_code=201,
    dependencies=[Depends(_rate_limiter)],
)
def create_contact_message(
    data: schemas.ContactMessageSubmit,
    db: Session = Depends(get_db),
) -> schemas.ContactMessageOut | None:
    if data.hp_check:
        # El campo trampa (invisible en el formulario real) llegó relleno: casi siempre un bot,
        # pero también podría ser un falso positivo del autocompletado del navegador (ya pasó una
        # vez con un campo que antes se llamaba "website" — ver docs/CHANGELOG.md). Se avisa en
        # los logs del servidor para poder detectarlo si vuelve a pasar, pero se sigue respondiendo
        # 201 sin guardar nada, para no darle pistas a un bot real de que fue detectado.
        logger.warning("Formulario de contacto descartado por el campo trampa (hp_check relleno).")
        return None
    message = crud.create_contact_message(db, schemas.ContactMessageCreate(**data.model_dump(exclude={"hp_check"})))
    # Aviso al conductor en tiempo real (Fase 4, ver docs/roadmap.md). No debe poder tumbar el
    # envío del formulario del cliente si algo falla al enviar el push. Lleva el botón "Ocupado",
    # para avisar al cliente por WhatsApp si ahora no se le puede atender.
    send_push_to_all(
        db,
        "Nuevo formulario de contacto",
        message.name,
        busy_url=busy_message_url(message.name, message.phone),
    )
    return message
