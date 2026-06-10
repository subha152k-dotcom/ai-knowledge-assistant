from pydantic import BaseModel


class DashboardResponse(BaseModel):
    users: int
    documents: int
    conversations: int