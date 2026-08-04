import uuid
from pathlib import Path

from fastapi import UploadFile

# Carpeta local para documentos y fotos subidos desde /admin y /driver. No se versiona en git
# (son datos de cada instalación del backend, no código - ver .gitignore en la raíz del repo).
UPLOADS_DIR = Path(__file__).resolve().parent.parent / "uploads"
UPLOADS_DIR.mkdir(exist_ok=True)


def save_upload(file: UploadFile) -> str:
    """Guarda el archivo subido con un nombre único en disco y devuelve ese nombre.

    Nunca reutilizamos el nombre original: evita colisiones entre archivos de distintos
    servicios y evita exponer nombres de archivo del ordenador del cliente.
    """
    extension = Path(file.filename or "").suffix
    stored_filename = f"{uuid.uuid4().hex}{extension}"
    destination = UPLOADS_DIR / stored_filename
    with destination.open("wb") as buffer:
        buffer.write(file.file.read())
    return stored_filename


def delete_upload(stored_filename: str) -> None:
    (UPLOADS_DIR / stored_filename).unlink(missing_ok=True)
