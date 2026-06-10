from pydantic import BaseModel


class SearchResponse(BaseModel):
    id: int
    file_name: str
    content: str

    class Config:
        from_attributes = True