from pathlib import Path

from fastapi import APIRouter, UploadFile, File, Depends
from sqlalchemy.orm import Session
from fastapi.responses import FileResponse
from app.db.dependencies import get_db
from app.api.dependencies import get_current_user
from app.models.document import Document
from app.models.user import User
from app.services.document_processor import extract_text
from app.services.vector_store import add_document
from app.models.audit_log import AuditLog
from app.models.document import Document
from app.models.audit_log import AuditLog
router = APIRouter(
    prefix="/documents",
    tags=["Documents"]
)


@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    upload_dir = "uploads"

    Path(upload_dir).mkdir(
        exist_ok=True
    )

    file_path = f"{upload_dir}/{file.filename}"

    file_content = await file.read()
    

    print("UPLOADED BYTES =", len(file_content))

    with open(file_path, "wb") as buffer:
        buffer.write(file_content)

    content = extract_text(file_path)

    print("CONTENT FROM EXTRACT_TEXT =", repr(content))

    document = Document(
        file_name=file.filename,
        file_path=file_path,
        content=content,
        user_id=current_user.id
    )

    db.add(document)
    db.commit()
    db.refresh(document)

    log = AuditLog(
    action="UPLOAD",
    user_id=current_user.id,
    resource=file.filename
)

    db.add(log)
    db.commit()

    add_document(
        document.id,
        content
    )

    return {
        "message": "File uploaded successfully",
        "document_id": document.id
    }


@router.get("/")
def get_documents(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    documents = db.query(Document).filter(
    Document.user_id == current_user.id,
    Document.is_deleted == False
).all()

    return documents


@router.delete("/{document_id}")
def delete_document(
    document_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    document = db.query(Document).filter(
        Document.id == document_id,
        Document.user_id == current_user.id
    ).first()

    if not document:
        return {
            "message": "Document not found"
        }

    document.is_deleted = True

    log = AuditLog(
    action="DELETE",
    user_id=current_user.id,
    resource=document.file_name
)

    db.add(log)
    db.commit()

    db.commit()

    return {
        "message": "Document deleted successfully"
    }

@router.get("/download/{document_id}")
def download_document(
    document_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    document = db.query(Document).filter(
        Document.id == document_id,
        Document.user_id == current_user.id
    ).first()

    if not document:
        return {
            "message": "Document not found"
        }

    return FileResponse(
        path=document.file_path,
        filename=document.file_name
    )

@router.put("/restore/{document_id}")
def restore_document(
    document_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    document = db.query(Document).filter(
        Document.id == document_id,
        Document.user_id == current_user.id
    ).first()

    if not document:
        return {
            "message": "Document not found"
        }

    document.is_deleted = False

    db.commit()

    return {
        "message": "Document restored successfully"
    }