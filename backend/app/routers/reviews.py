from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app import crud, schemas
from app.database import get_db
from app.rate_limit import RateLimiter

router = APIRouter(prefix="/reviews", tags=["reviews"])

# Mismo límite y misma razón que app/routers/contact.py.
_rate_limiter = RateLimiter(max_requests=5, window_seconds=3600)


@router.post(
    "",
    response_model=schemas.ReviewOut | None,
    status_code=201,
    dependencies=[Depends(_rate_limiter)],
)
def create_review(
    data: schemas.ReviewSubmit,
    db: Session = Depends(get_db),
) -> schemas.ReviewOut | None:
    if data.website:
        # Ver el mismo campo trampa en app/routers/contact.py.
        return None
    # Se guarda sin publicar: el propietario la revisa antes de que aparezca en la web.
    return crud.create_review(db, schemas.ReviewCreate(**data.model_dump(exclude={"website"})))


@router.get("", response_model=list[schemas.ReviewOut])
def list_published_reviews(db: Session = Depends(get_db)) -> list[schemas.ReviewOut]:
    return crud.get_published_reviews(db)
