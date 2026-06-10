from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.dependencies import get_db
from app.models.document import Document
from app.schemas.summary import SummaryResponse
from app.services.summary_service import generate_summary

router = APIRouter(
    prefix="/summary",
    tags=["Summary"]
)


@router.get(
    "/{document_id}",
    response_model=SummaryResponse
)
def summarize_document(
    document_id: int,
    db: Session = Depends(get_db)
):
    document = db.query(Document).filter(
        Document.id == document_id
    ).first()

    if not document:
        return {
            "document_id": document_id,
            "summary": "Document not found"
        }

    try:
        summary = generate_summary(
            document.content
        )
    except Exception:
        summary = document.content[:300] + "..."

    return {
        "document_id": document.id,
        "summary": summary
    }