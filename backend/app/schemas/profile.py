from pydantic import BaseModel


class ProfileResponse(BaseModel):
    id: int
    username: str
    email: str
    role: str