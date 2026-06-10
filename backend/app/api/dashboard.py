from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.schemas.dashboard import DashboardResponse
from app.db.dependencies import get_db
from app.models.user import User
from app.models.document import Document
from app.models.conversation import Conversation

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get(
    "/stats",
    response_model=DashboardResponse
)
def get_stats(
    db: Session = Depends(get_db)
):
    return {
        "users": db.query(User).count(),
        "documents": db.query(Document).count(),
        "conversations": db.query(Conversation).count()
    }