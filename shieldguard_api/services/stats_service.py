# File: shieldguard_api/services/stats_service.py

from sqlalchemy import func
from shieldguard_api.database.db import SessionLocal
from shieldguard_api.database.models import RequestLog


def get_stats():

    db = SessionLocal()

    total = db.query(RequestLog).count()

    blocked = db.query(RequestLog).filter(
        RequestLog.decision == "BLOCK"
    ).count()

    avg_risk = db.query(func.avg(RequestLog.risk_score)).scalar() or 0

    db.close()

    return {
        "total_requests": total,
        "blocked_requests": blocked,
        "average_risk": round(avg_risk, 3)
    }