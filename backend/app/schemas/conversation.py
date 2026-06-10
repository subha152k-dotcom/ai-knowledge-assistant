from pydantic import BaseModel
from datetime import datetime


class ConversationResponse(BaseModel):
    id: int
    question: str
    answer: str
    created_at: datetime

    class Config:
        from_attributes = True
        source_file: str | None = None