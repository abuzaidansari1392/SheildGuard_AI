# File: shieldguard_api/database/models.py

from sqlalchemy import Column, Integer, String, Float, DateTime
from datetime import datetime

from .db import Base


class APIKey(Base):

    __tablename__ = "api_keys"

    id = Column(Integer, primary_key=True, index=True)
    key = Column(String, unique=True, index=True)
    owner = Column(String)
    is_active = Column(Integer, default=True)  # 1 for active, 0 for inactive
    created_at = Column(DateTime, default=datetime.utcnow)


class RequestLog(Base):

    __tablename__ = "request_logs"

    id = Column(Integer, primary_key=True, index=True)

    api_key = Column(String)
    user_id = Column(String)
    message = Column(String)

    decision = Column(String)
    risk_score = Column(Float)
    severity = Column(String)

    timestamp = Column(DateTime, default=datetime.utcnow)