# File: shieldguard_api/models/request_models.py

from pydantic import BaseModel


class AnalyzeRequest(BaseModel):
    message: str
    user_id: str | None = None