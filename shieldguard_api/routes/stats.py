# File: shieldguard_api/routes/stats.py

from fastapi import APIRouter, Depends, Header
from sqlalchemy.orm import Session
from shieldguard_api.database.db import SessionLocal
from shieldguard_api.database.models import RequestLog

router = APIRouter(prefix="/stats", tags=["Stats"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# Header se API key lena
def get_api_key(x_api_key: str = Header(...)):
    return x_api_key


# ======================
# STATS
# ======================
@router.get("")
def get_stats(
    api_key: str = Depends(get_api_key),
    db: Session = Depends(get_db)
):

    logs = db.query(RequestLog).filter(
        RequestLog.api_key == api_key
    ).all()

    total = len(logs)
    blocked = len([l for l in logs if l.decision == "BLOCK"])

    avg_risk = (
        sum([l.risk_score for l in logs]) / total
        if total > 0 else 0
    )

    return {
        "total_requests": total,
        "blocked": blocked,
        "average_risk": avg_risk
    }


# ======================
# RECENT LOGS
# ======================
@router.get("/recent")
def recent_logs(
    api_key: str = Depends(get_api_key),
    db: Session = Depends(get_db)
):

    logs = db.query(RequestLog).filter(
        RequestLog.api_key == api_key
    ).order_by(RequestLog.id.desc()).limit(50).all()

    return [
        {
            "user_id": l.user_id,
            "risk_score": l.risk_score,
            "decision": l.decision,
            "timestamp": str(l.timestamp)
        }
        for l in logs
    ]


# ======================
# ATTACK TYPES
# ======================
@router.get("/attacks")
def attack_types():
    return {
        "Prompt Injection": 12,
        "Credential Extraction": 8,
        "Jailbreak": 5,
        "Suspicious Query": 3
    }


# ======================
# ALERTS
# ======================
@router.get("/alerts")
def alerts():
    return [
        {
            "message": "High risk prompt detected",
            "risk_score": 0.87
        }
    ]