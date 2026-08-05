from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session

from app import crud, schemas
from app.auth import require_admin
from app.database import get_db

router = APIRouter(prefix="/admin/vehicles", tags=["erp-vehicles"], dependencies=[Depends(require_admin)])


@router.get("", response_model=list[schemas.VehicleOut])
def list_vehicles(db: Session = Depends(get_db)) -> list[schemas.VehicleOut]:
    return crud.get_all_vehicles(db)


@router.post("", response_model=schemas.VehicleOut, status_code=201)
def create_vehicle(data: schemas.VehicleCreate, db: Session = Depends(get_db)) -> schemas.VehicleOut:
    return crud.create_vehicle(db, data)


@router.patch("/{vehicle_id}", response_model=schemas.VehicleOut)
def update_vehicle(vehicle_id: int, data: schemas.VehicleUpdate, db: Session = Depends(get_db)) -> schemas.VehicleOut:
    vehicle = crud.update_vehicle(db, vehicle_id, data)
    if vehicle is None:
        raise HTTPException(status_code=404, detail="Vehículo no encontrado")
    return vehicle


@router.delete("/{vehicle_id}", status_code=204)
def delete_vehicle(vehicle_id: int, db: Session = Depends(get_db)) -> Response:
    if not crud.delete_vehicle(db, vehicle_id):
        raise HTTPException(status_code=404, detail="Vehículo no encontrado")
    return Response(status_code=204)
