from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.schemas.report import ReportResponse
from app.db.dependencies import get_db
from app.models.user import User
from app.models.document import Document
from app.models.conversation import Conversation

router = APIRouter(
    prefix="/reports",
    tags=["Reports"]
)


@router.get(
    "/summary",
    response_model=ReportResponse
)
def report_summary(
    db: Session = Depends(get_db)
):
    return {
        "users": db.query(User).count(),
        "documents": db.query(Document).count(),
        "conversations": db.query(Conversation).count()
    }