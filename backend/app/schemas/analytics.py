from pydantic import BaseModel


class AnalyticsResponse(BaseModel):
    total_users: int
    total_documents: int
    total_conversations: int