from pydantic import BaseModel


class DocumentResponse(BaseModel):
    id: int
    file_name: str
    file_path: str
    user_id: int

    class Config:
        from_attributes = True