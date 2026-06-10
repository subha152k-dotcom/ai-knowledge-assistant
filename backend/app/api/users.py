from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.schemas.user import UserListResponse
from app.db.dependencies import get_db
from app.models.user import User

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


@router.get(
    "/",
    response_model=list[UserListResponse]
)
def get_users(
    db: Session = Depends(get_db)
):
    return db.query(User).all()