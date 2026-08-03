from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app import crud, schemas
from app.database import get_db

router = APIRouter(prefix="/reviews", tags=["reviews"])


@router.post("", response_model=schemas.ReviewOut, status_code=201)
def create_review(
    data: schemas.ReviewCreate,
    db: Session = Depends(get_db),
) -> schemas.ReviewOut:
    # Se guarda sin publicar: el propietario la revisa antes de que aparezca en la web.
    return crud.create_review(db, data)


@router.get("", response_model=list[schemas.ReviewOut])
def list_published_reviews(db: Session = Depends(get_db)) -> list[schemas.ReviewOut]:
    return crud.get_published_reviews(db)
