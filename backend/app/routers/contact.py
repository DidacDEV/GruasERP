from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app import crud, schemas
from app.database import get_db

router = APIRouter(prefix="/contact-messages", tags=["contact"])


@router.post("", response_model=schemas.ContactMessageOut, status_code=201)
def create_contact_message(
    data: schemas.ContactMessageCreate,
    db: Session = Depends(get_db),
) -> schemas.ContactMessageOut:
    return crud.create_contact_message(db, data)
