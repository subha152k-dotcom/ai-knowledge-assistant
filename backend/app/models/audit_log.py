from sqlalchemy import Column, Integer, String

from app.db.database import Base


class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True)

    action = Column(String)

    user_id = Column(Integer)

    resource = Column(String)