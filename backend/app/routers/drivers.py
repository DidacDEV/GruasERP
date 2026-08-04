from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session

from app import crud, schemas
from app.auth import require_admin
from app.database import get_db

router = APIRouter(prefix="/admin/drivers", tags=["erp-drivers"], dependencies=[Depends(require_admin)])


@router.get("", response_model=list[schemas.DriverOut])
def list_drivers(db: Session = Depends(get_db)) -> list[schemas.DriverOut]:
    return crud.get_all_drivers(db)


@router.post("", response_model=schemas.DriverOut, status_code=201)
def create_driver(data: schemas.DriverCreate, db: Session = Depends(get_db)) -> schemas.DriverOut:
    return crud.create_driver(db, data)


@router.patch("/{driver_id}", response_model=schemas.DriverOut)
def update_driver_active(
    driver_id: int, data: schemas.DriverActiveUpdate, db: Session = Depends(get_db)
) -> schemas.DriverOut:
    driver = crud.set_driver_active(db, driver_id, data.is_active)
    if driver is None:
        raise HTTPException(status_code=404, detail="Conductor no encontrado")
    return driver


@router.delete("/{driver_id}", status_code=204)
def delete_driver(driver_id: int, db: Session = Depends(get_db)) -> Response:
    if not crud.delete_driver(db, driver_id):
        raise HTTPException(status_code=404, detail="Conductor no encontrado")
    return Response(status_code=204)
