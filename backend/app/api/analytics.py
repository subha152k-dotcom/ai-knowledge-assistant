from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.schemas.analytics import AnalyticsResponse
from app.db.dependencies import get_db
from app.models.user import User
from app.models.document import Document
from app.models.conversation import Conversation
from sqlalchemy import func
from app.schemas.analytics_dashboard import AnalyticsDashboardResponse


router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)


@router.get(
    "/dashboard",
    response_model=AnalyticsResponse
)
def dashboard_stats(
    db: Session = Depends(get_db)
):
    total_users = db.query(User).count()

    total_documents = db.query(
        Document
    ).count()

    total_conversations = db.query(
        Conversation
    ).count()

    return {
        "total_users": total_users,
        "total_documents": total_documents,
        "total_conversations": total_conversations
    }
@router.get("/active-users")
def most_active_users(
    db: Session = Depends(get_db)
):
    data = (
        db.query(
            User.username,
            func.count(
                Conversation.id
            ).label("questions")
        )
        .join(
            Conversation,
            User.id == Conversation.user_id
        )
        .group_by(
            User.username
        )
        .order_by(
            func.count(
                Conversation.id
            ).desc()
        )
        .all()
    )

    return [
        {
            "username": row.username,
            "questions": row.questions
        }
        for row in data
    ]

@router.get("/recent-conversations")
def recent_conversations(
    db: Session = Depends(get_db)
):
    conversations = (
        db.query(Conversation)
        .order_by(
            Conversation.created_at.desc()
        )
        .limit(5)
        .all()
    )

    return conversations

@router.get(
    "/full-dashboard",
    response_model=AnalyticsDashboardResponse
)
def full_dashboard(
    db: Session = Depends(get_db)
):
    active_users = (
        db.query(
            User.username,
            func.count(Conversation.id).label("questions")
        )
        .join(
            Conversation,
            User.id == Conversation.user_id
        )
        .group_by(
            User.username
        )
        .all()
    )

    return {
        "total_users": db.query(User).count(),
        "total_documents": db.query(Document).count(),
        "total_conversations": db.query(Conversation).count(),
        "active_users": [
            {
                "username": row.username,
                "questions": row.questions
            }
            for row in active_users
        ]
    }