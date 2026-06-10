from pydantic import BaseModel


class AdminOverviewResponse(BaseModel):
    users: int
    documents: int
    conversations: int