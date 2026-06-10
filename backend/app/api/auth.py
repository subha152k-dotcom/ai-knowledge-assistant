from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordRequestForm

from app.db.dependencies import get_db
from app.models.user import User
from app.models.audit_log import AuditLog

from app.schemas.user import (
    UserCreate,
    UserResponse,
    UserLogin
)

from app.core.security import (
    hash_password,
    verify_password,
    create_access_token
)

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post(
    "/register",
    response_model=UserResponse
)
def register_user(
    user: UserCreate,
    db: Session = Depends(get_db)
):
    print("REGISTER EMAIL =", user.email)

    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if existing_user:
        return {
            "message": "Email already registered"
        }

    new_user = User(
        username=user.username,
        email=user.email,
        password=hash_password(user.password),
        role=user.role
    )

    db.add(new_user)
    db.commit()
    print("REGISTERED USER ID =", new_user.id)
    print("REGISTERED EMAIL =", new_user.email)
    db.refresh(new_user)

    return new_user


@router.post("/login")
def login_user(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):
    print("LOGIN EMAIL =", form_data.username)

    db_user = db.query(User).filter(
        User.email == form_data.username
    ).first()

    print("DB USER =", db_user)

    if not db_user:
        return {
            "message": "Invalid email"
        }

    if not verify_password(
        form_data.password,
        db_user.password
    ):
        return {
            "message": "Invalid password"
        }

    token = create_access_token(
        {"sub": str(db_user.id)}
    )

    log = AuditLog(
        action="LOGIN",
        user_id=db_user.id,
        resource=db_user.email
    )

    db.add(log)
    db.commit()

    return {
        "access_token": token,
        "token_type": "bearer"
    }