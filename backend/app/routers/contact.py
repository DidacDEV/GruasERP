from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app import crud, schemas
from app.database import get_db
from app.rate_limit import RateLimiter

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
    if data.website:
        # El campo trampa ("website") es invisible en el formulario real: si llega relleno, es
        # casi seguro un bot. Respondemos 201 sin guardar nada, para no darle pistas de que fue
        # detectado en vez de simplemente rechazado.
        return None
    return crud.create_contact_message(db, schemas.ContactMessageCreate(**data.model_dump(exclude={"website"})))
