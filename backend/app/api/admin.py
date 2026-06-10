from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.schemas.admin import AdminOverviewResponse
from app.db.dependencies import get_db
from app.models.user import User
from app.models.document import Document
from app.models.conversation import Conversation
from app.api.admin_dependencies import admin_only
router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)

@router.get(
    "/overview",
    response_model=AdminOverviewResponse
)
def admin_overview(
    db: Session = Depends(get_db),
    current_user = Depends(admin_only)

):
    return {
        "users": db.query(User).count(),
        "documents": db.query(Document).count(),
        "conversations": db.query(Conversation).count()
    }