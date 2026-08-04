from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session

from app import crud, schemas
from app.auth import require_admin
from app.database import get_db

router = APIRouter(prefix="/admin/invoices", tags=["erp-invoices"], dependencies=[Depends(require_admin)])


@router.get("", response_model=list[schemas.InvoiceOut])
def list_invoices(db: Session = Depends(get_db)) -> list[schemas.InvoiceOut]:
    return crud.get_all_invoices(db)


@router.post("", response_model=schemas.InvoiceOut, status_code=201)
def create_invoice(data: schemas.InvoiceCreate, db: Session = Depends(get_db)) -> schemas.InvoiceOut:
    invoice = crud.create_invoice(db, data)
    if invoice is None:
        raise HTTPException(status_code=400, detail="El servicio no existe o ya tiene una factura")
    return invoice


@router.patch("/{invoice_id}", response_model=schemas.InvoiceOut)
def update_invoice_paid(
    invoice_id: int, data: schemas.InvoicePaidUpdate, db: Session = Depends(get_db)
) -> schemas.InvoiceOut:
    invoice = crud.set_invoice_paid(db, invoice_id, data.is_paid)
    if invoice is None:
        raise HTTPException(status_code=404, detail="Factura no encontrada")
    return invoice


@router.delete("/{invoice_id}", status_code=204)
def delete_invoice(invoice_id: int, db: Session = Depends(get_db)) -> Response:
    if not crud.delete_invoice(db, invoice_id):
        raise HTTPException(status_code=404, detail="Factura no encontrada")
    return Response(status_code=204)
