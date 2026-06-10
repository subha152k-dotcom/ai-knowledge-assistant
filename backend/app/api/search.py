from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.schemas.search import SearchResponse
from app.db.dependencies import get_db
from app.models.document import Document
from app.api.dependencies import get_current_user
from app.models.user import User
router = APIRouter(
    prefix="/search",
    tags=["Search"]
)


@router.get(
    "/",
    response_model=list[SearchResponse]
)
def search_documents(
    keyword: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    documents = db.query(Document).filter(
        Document.user_id == current_user.id,
        Document.content.contains(keyword)
    ).all()

    return documents