from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.dependencies import get_db
from app.models.audit_log import AuditLog

router = APIRouter(
    prefix="/audit",
    tags=["Audit"]
)


@router.get("/")
def get_audit_logs(
    db: Session = Depends(get_db)
):
    return db.query(
        AuditLog
    ).all()