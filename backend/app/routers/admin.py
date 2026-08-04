from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session

from app import crud, schemas
from app.auth import require_admin
from app.database import get_db

router = APIRouter(prefix="/admin", tags=["admin"], dependencies=[Depends(require_admin)])


@router.get("/contact-messages", response_model=list[schemas.ContactMessageOut])
def list_contact_messages(db: Session = Depends(get_db)) -> list[schemas.ContactMessageOut]:
    return crud.get_all_contact_messages(db)


@router.delete("/contact-messages/{message_id}", status_code=204)
def delete_contact_message(message_id: int, db: Session = Depends(get_db)) -> Response:
    if not crud.delete_contact_message(db, message_id):
        raise HTTPException(status_code=404, detail="Formulario no encontrado")
    return Response(status_code=204)


@router.get("/reviews", response_model=list[schemas.ReviewAdminOut])
def list_all_reviews(db: Session = Depends(get_db)) -> list[schemas.ReviewAdminOut]:
    return crud.get_all_reviews(db)


@router.patch("/reviews/{review_id}", response_model=schemas.ReviewAdminOut)
def update_review_published(
    review_id: int,
    data: schemas.ReviewPublishUpdate,
    db: Session = Depends(get_db),
) -> schemas.ReviewAdminOut:
    review = crud.set_review_published(db, review_id, data.is_published)
    if review is None:
        raise HTTPException(status_code=404, detail="Reseña no encontrada")
    return review


@router.delete("/reviews/{review_id}", status_code=204)
def delete_review(review_id: int, db: Session = Depends(get_db)) -> Response:
    if not crud.delete_review(db, review_id):
        raise HTTPException(status_code=404, detail="Reseña no encontrada")
    return Response(status_code=204)
