import secrets
from sqlalchemy.orm import Session
from shieldguard_api.database.models import APIKey


def generate_api_key() -> str:
    return "sg_" + secrets.token_hex(24)


def create_api_key(db: Session, owner: str):

    key = generate_api_key()

    db_key = APIKey(
        key=key,
        owner=owner
    )

    db.add(db_key)
    db.commit()
    db.refresh(db_key)

    return db_key


def get_api_key(db: Session, key: str):

    return db.query(APIKey).filter(
        APIKey.key == key,
        APIKey.is_active == True
    ).first()


def revoke_api_key(db: Session, key: str):

    db_key = db.query(APIKey).filter(
        APIKey.key == key
    ).first()

    if db_key:
        db_key.is_active = False
        db.commit()

    return db_key