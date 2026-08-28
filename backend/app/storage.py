import uuid
from pathlib import Path

from fastapi import HTTPException, UploadFile, status

# Carpeta local para documentos y fotos subidos desde /admin y /driver. No se versiona en git
# (son datos de cada instalación del backend, no código - ver .gitignore en la raíz del repo).
UPLOADS_DIR = Path(__file__).resolve().parent.parent / "uploads"
UPLOADS_DIR.mkdir(exist_ok=True)

# Sin esto, se podía subir cualquier archivo de cualquier tamaño (docs/pre_launch_audit.md,
# punto 🟡 #4). 10 MB es de sobra para una foto de móvil o un PDF de póliza escaneado.
MAX_UPLOAD_SIZE_BYTES = 10 * 1024 * 1024
PHOTO_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".heic"}
DOCUMENT_EXTENSIONS = PHOTO_EXTENSIONS | {".pdf"}


def save_upload(file: UploadFile, doc_type: str) -> str:
    """Valida y guarda el archivo subido con un nombre único en disco, y devuelve ese nombre.

    Nunca reutilizamos el nombre original: evita colisiones entre archivos de distintos
    servicios y evita exponer nombres de archivo del ordenador del cliente.
    """
    extension = Path(file.filename or "").suffix.lower()
    allowed_extensions = PHOTO_EXTENSIONS if doc_type == "photo" else DOCUMENT_EXTENSIONS
    if extension not in allowed_extensions:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Tipo de archivo no permitido. Formatos aceptados: {', '.join(sorted(allowed_extensions))}",
        )

    contents = file.file.read()
    if len(contents) > MAX_UPLOAD_SIZE_BYTES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"El archivo supera el tamaño máximo permitido ({MAX_UPLOAD_SIZE_BYTES // (1024 * 1024)} MB).",
        )

    stored_filename = f"{uuid.uuid4().hex}{extension}"
    destination = UPLOADS_DIR / stored_filename
    with destination.open("wb") as buffer:
        buffer.write(contents)
    return stored_filename


def delete_upload(stored_filename: str) -> None:
    (UPLOADS_DIR / stored_filename).unlink(missing_ok=True)
