# File: shieldguard_api/routes/admin.py

from fastapi import APIRouter
import secrets

from shieldguard_api.database.db import SessionLocal
from shieldguard_api.database.models import APIKey, RequestLog


router = APIRouter(prefix="/admin", tags=["Admin"])


# Create API Key
@router.post("/create-key")
def create_key(owner: str):

    key_value = "sg_" + secrets.token_hex(16)

    db = SessionLocal()

    key = APIKey(
        key=key_value,
        owner=owner
    )

    db.add(key)
    db.commit()
    db.close()

    return {
        "api_key": key_value
    }


# List API Keys
@router.get("/keys")
def list_keys():

    db = SessionLocal()

    keys = db.query(APIKey).all()

    result = [
        {
            "id": k.id,
            "owner": k.owner,
            "key": k.key,
            "created_at": k.created_at
        }
        for k in keys
    ]

    db.close()

    return result


# Delete Key
@router.delete("/delete-key/{key_id}")
def delete_key(key_id: int):

    db = SessionLocal()

    key = db.query(APIKey).filter(
        APIKey.id == key_id
    ).first()

    if not key:
        return {"error": "Key not found"}

    db.delete(key)
    db.commit()
    db.close()

    return {"status": "deleted"}


# Usage Stats per Key
@router.get("/usage/{api_key}")
def usage(api_key: str):

    db = SessionLocal()

    total = db.query(RequestLog).filter(
        RequestLog.api_key == api_key
    ).count()

    db.close()

    return {
        "api_key": api_key,
        "total_requests": total
    }