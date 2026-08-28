from typing import Literal

from fastapi import APIRouter, Depends, Form, HTTPException, Response, UploadFile
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from app import crud, schemas, storage
from app.auth import require_admin
from app.database import get_db

router = APIRouter(prefix="/admin/services", tags=["erp-services"], dependencies=[Depends(require_admin)])


@router.get("", response_model=list[schemas.ServiceOut])
def list_services(db: Session = Depends(get_db)) -> list[schemas.ServiceOut]:
    return crud.get_all_services(db)


@router.post("", response_model=schemas.ServiceOut, status_code=201)
def create_service(data: schemas.ServiceCreate, db: Session = Depends(get_db)) -> schemas.ServiceOut:
    return crud.create_service(db, data)


@router.post("/from-contact-message/{message_id}", response_model=schemas.ServiceOut, status_code=201)
def create_service_from_contact_message(
    message_id: int, data: schemas.ServiceFromContactMessage, db: Session = Depends(get_db)
) -> schemas.ServiceOut:
    """Convierte un mensaje de /contact-messages ya recibido en un Cliente + Servicio reales."""
    service = crud.create_service_from_contact_message(db, message_id, data)
    if service is None:
        raise HTTPException(status_code=404, detail="Formulario de contacto no encontrado")
    return service


@router.patch("/{service_id}", response_model=schemas.ServiceOut)
def update_service(
    service_id: int, data: schemas.ServiceUpdate, db: Session = Depends(get_db)
) -> schemas.ServiceOut:
    service = crud.update_service(db, service_id, data)
    if service is None:
        raise HTTPException(status_code=404, detail="Servicio no encontrado")
    return service


@router.delete("/{service_id}", status_code=204)
def delete_service(service_id: int, db: Session = Depends(get_db)) -> Response:
    stored_filenames = crud.delete_service(db, service_id)
    if stored_filenames is None:
        raise HTTPException(status_code=404, detail="Servicio no encontrado")
    for stored_filename in stored_filenames:
        storage.delete_upload(stored_filename)
    return Response(status_code=204)


@router.get("/{service_id}/documents", response_model=list[schemas.DocumentOut])
def list_service_documents(service_id: int, db: Session = Depends(get_db)) -> list[schemas.DocumentOut]:
    return crud.get_documents_for_service(db, service_id)


@router.post("/{service_id}/documents", response_model=schemas.DocumentOut, status_code=201)
def upload_service_document(
    service_id: int,
    file: UploadFile,
    doc_type: Literal["document", "photo"] = Form(default="document"),
    db: Session = Depends(get_db),
) -> schemas.DocumentOut:
    stored_filename = storage.save_upload(file, doc_type)
    return crud.create_document(db, service_id, doc_type, file.filename or stored_filename, stored_filename)


@router.delete("/documents/{document_id}", status_code=204)
def delete_service_document(document_id: int, db: Session = Depends(get_db)) -> Response:
    stored_filename = crud.delete_document(db, document_id)
    if stored_filename is None:
        raise HTTPException(status_code=404, detail="Documento no encontrado")
    storage.delete_upload(stored_filename)
    return Response(status_code=204)


@router.get("/uploads/{stored_filename}")
def get_upload(stored_filename: str) -> FileResponse:
    """Sirve un documento/foto ya subido. A diferencia de antes (docs/pre_launch_audit.md, punto
    🟢 #3), ya no es un archivo estático público: hereda el require_admin de este router, así que
    hace falta estar autenticado para verlo, igual que el resto de /admin."""
    file_path = (storage.UPLOADS_DIR / stored_filename).resolve()
    if storage.UPLOADS_DIR.resolve() not in file_path.parents or not file_path.is_file():
        raise HTTPException(status_code=404, detail="Archivo no encontrado")
    return FileResponse(file_path)
