from pydantic import BaseModel


class ReportResponse(BaseModel):
    users: int
    documents: int
    conversations: int