from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session

from app import crud, schemas
from app.auth import require_admin
from app.database import get_db

router = APIRouter(prefix="/admin/customers", tags=["erp-customers"], dependencies=[Depends(require_admin)])


@router.get("", response_model=list[schemas.CustomerOut])
def list_customers(db: Session = Depends(get_db)) -> list[schemas.CustomerOut]:
    return crud.get_all_customers(db)


@router.post("", response_model=schemas.CustomerOut, status_code=201)
def create_customer(data: schemas.CustomerCreate, db: Session = Depends(get_db)) -> schemas.CustomerOut:
    return crud.create_customer(db, data)


@router.patch("/{customer_id}", response_model=schemas.CustomerOut)
def update_customer(
    customer_id: int, data: schemas.CustomerUpdate, db: Session = Depends(get_db)
) -> schemas.CustomerOut:
    customer = crud.update_customer(db, customer_id, data)
    if customer is None:
        raise HTTPException(status_code=404, detail="Cliente no encontrado")
    return customer


@router.delete("/{customer_id}", status_code=204)
def delete_customer(customer_id: int, db: Session = Depends(get_db)) -> Response:
    if not crud.delete_customer(db, customer_id):
        raise HTTPException(status_code=404, detail="Cliente no encontrado")
    return Response(status_code=204)
