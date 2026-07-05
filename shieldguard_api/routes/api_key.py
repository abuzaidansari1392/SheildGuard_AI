from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from shieldguard_api.database.db import SessionLocal
from shieldguard_api.services.api_key_service import (
    create_api_key,
    revoke_api_key
)

router = APIRouter(prefix="/keys", tags=["API Keys"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/create")
def create_key(owner: str, db: Session = Depends(get_db)):

    key = create_api_key(db, owner)

    return {
        "api_key": key.key,
        "owner": key.owner
    }


@router.post("/revoke")
def revoke_key(api_key: str, db: Session = Depends(get_db)):

    revoke_api_key(db, api_key)

    return {
        "status": "revoked"
    }