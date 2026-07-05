from fastapi import Header, HTTPException, Depends
from sqlalchemy.orm import Session

from shieldguard_api.database.db import SessionLocal
from shieldguard_api.services.api_key_service import get_api_key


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

    api_key = get_api_key(db, x_api_key)

    if not api_key:
        raise HTTPException(
            status_code=401,
            detail="Invalid or revoked API Key"
        )

    return api_key