from fastapi import FastAPI

from sqlalchemy.orm import Session

from app.db.database import (
    Base,
    engine,
    SessionLocal
)

from app.models import (
    User,
    Document,
    conversation
)

from app.models.audit_log import AuditLog

from app.services.vector_store import add_document
from fastapi.middleware.cors import CORSMiddleware
from app.api.auth import router as auth_router
from app.api.documents import router as document_router
from app.api.chat import router as chat_router
from app.api.analytics import router as analytics_router
from app.api.dashboard import router as dashboard_router
from app.api.users import router as users_router
from app.api.profile import router as profile_router
from app.api.admin import router as admin_router
from app.api.search import router as search_router
from app.api.reports import router as reports_router
from app.api.health import router as health_router
from app.api.audit import router as audit_router
from app.api.summary import router as summary_router

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def load_documents_to_faiss():

    db: Session = SessionLocal()

    try:

        documents = db.query(
            Document
        ).all()

        for document in documents:

            if document.content:

                add_document(
                    document.id,
                    document.content
                )

        print(
            f"LOADED {len(documents)} DOCUMENTS INTO FAISS"
        )

    finally:
        db.close()


app.include_router(auth_router)
app.include_router(document_router)
app.include_router(chat_router)
app.include_router(analytics_router)
app.include_router(dashboard_router)
app.include_router(users_router)
app.include_router(profile_router)
app.include_router(admin_router)
app.include_router(search_router)
app.include_router(reports_router)
app.include_router(health_router)
app.include_router(audit_router)
app.include_router(summary_router)


@app.get("/")
def home():
    return {
        "message": "AI Knowledge Assistant"
    }