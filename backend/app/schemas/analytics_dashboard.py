from pydantic import BaseModel


class AnalyticsDashboardResponse(BaseModel):
    total_users: int
    total_documents: int
    total_conversations: int
    active_users: list