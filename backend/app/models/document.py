from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy import Text
from app.db.database import Base
from sqlalchemy import Boolean

class Document(Base):
    __tablename__ = "documents"

    id = Column(Integer, primary_key=True, index=True)

    file_name = Column(String, nullable=False)

    file_path = Column(String, nullable=False)

    content = Column(Text)

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    is_deleted = Column(
    Boolean,
    default=False
)