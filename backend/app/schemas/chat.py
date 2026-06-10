from pydantic import BaseModel


class QuestionRequest(BaseModel):
    question: str

class ChatResponse(BaseModel):
    question: str
    answer: str    