# File: shieldguard_api/auth/api_key.py

from fastapi import Header, HTTPException
from shieldguard_api.database.db import SessionLocal
from shieldguard_api.database.models import APIKey


def verify_api_key(x_api_key: str = Header(...)):

    db = SessionLocal()

    key = db.query(APIKey).filter(
        APIKey.key == x_api_key
    ).first()

    db.close()

    if not key:
        raise HTTPException(
            status_code=401,
            detail="Invalid API Key"
        )

    return x_api_key

    '''
from fastapi import Header, HTTPException, Depends
from sqlalchemy.orm import Session

from shieldguard_api.database.db import SessionLocal
from shieldguard_api.database.models import APIKey


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def verify_api_key(
    x_api_key: str = Header(...),
    db: Session = Depends(get_db)
):

    api_key_obj = db.query(APIKey).filter(
        APIKey.key == x_api_key,
        APIKey.is_active == 1
    ).first()

    if not api_key_obj:
        raise HTTPException(
            status_code=401,
            detail="Invalid or revoked API Key"
        )

    # ✅ IMPORTANT FIX — RETURN STRING NOT OBJECT
    return api_key_obj.key

    '''