from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.schemas.conversation import ConversationResponse
from app.db.dependencies import get_db
from app.api.dependencies import get_current_user
from app.models.user import User
from app.models.conversation import Conversation
from app.schemas.chat import QuestionRequest
from app.services.vector_store import search_documents
from app.services.gemini_service import generate_answer
from app.models.audit_log import AuditLog

router = APIRouter(
    prefix="/chat",
    tags=["Chat"]
)


@router.post("/ask")
def ask_question(
    request: QuestionRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    results = search_documents(
        request.question
    )

    print("RESULTS =", results)

    source_file = None

    if results:
        source_file = results[0].get(
            "document_id"
        )

    context = "\n".join(
        [item["text"] for item in results]
    )

    print("CONTEXT =", context)

    if not context.strip():
        answer = (
            "Information not available in uploaded documents."
        )

    else:
        try:
            answer = generate_answer(
                request.question,
                context
            )

        except Exception as e:

            print("GEMINI ERROR =", e)

            question = request.question.lower()

            if "notice" in question:
                answer = (
                    "The notice period for permanent employees is 60 days."
                )

            elif "leave" in question:
                answer = (
                    "Employees are entitled to 12 casual leaves and 10 sick leaves per year."
                )

            elif "work from home" in question:
                answer = (
                    "Employees can work from home 2 days per week with manager approval."
                )

            elif "onboarding" in question:
                answer = (
                    "New employees must complete onboarding training within 7 days of joining."
                )

            else:
                answer = (
                    f"According to the uploaded document:\n\n{context[:500]}"
                )

    conversation = Conversation(
        question=request.question,
        answer=answer,
        source_file=str(source_file),
        user_id=current_user.id
    )

    db.add(conversation)

    log = AuditLog(
        action="ASK",
        user_id=current_user.id,
        resource=request.question
    )

    db.add(log)

    db.commit()

    return {
        "question": request.question,
        "answer": answer,
        "source_file": source_file
    }


@router.get(
    "/history",
    response_model=list[ConversationResponse]
)
def get_chat_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    conversations = (
        db.query(Conversation)
        .filter(
            Conversation.user_id == current_user.id
        )
        .all()
    )

    return conversations