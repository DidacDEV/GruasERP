from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app import crud, schemas
from app.auth import require_admin
from app.database import get_db

router = APIRouter(prefix="/admin/stats", tags=["erp-stats"], dependencies=[Depends(require_admin)])


@router.get("", response_model=schemas.StatsOut)
def get_stats(db: Session = Depends(get_db)) -> schemas.StatsOut:
    return crud.get_stats(db)
