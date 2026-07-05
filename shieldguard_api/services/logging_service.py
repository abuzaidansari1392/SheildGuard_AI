# File: shieldguard_api/services/logging_service.py
'''
from shieldguard_api.database.db import SessionLocal
from shieldguard_api.database.models import RequestLog


def log_request(api_key, message, result, user_id):

    db = SessionLocal()

    key_value = api_key.key if hasattr(api_key, "key") else api_key

    log = RequestLog(
        api_key=key_value,
        user_id=user_id,
        message=message,
        decision=result["decision"],
        risk_score=result["risk_score"],
        severity=result["severity"]
    )

    db.add(log)
    db.commit()
    db.close()

    
    '''

from shieldguard_api.database.db import SessionLocal
from shieldguard_api.database.models import RequestLog


def log_request(api_key, message, result, user_id="unknown"):

    db = SessionLocal()

    try:

        # APIKey object → string conversion
        key_value = api_key.key if hasattr(api_key, "key") else api_key

        log = RequestLog(
            api_key=key_value,
            user_id=user_id,
            message=message,
            decision=result.get("decision"),
            risk_score=result.get("risk_score"),
            severity=result.get("severity")
        )

        db.add(log)
        db.commit()

    finally:
        db.close()