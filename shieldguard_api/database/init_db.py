# File: shieldguard_api/database/init_db.py

from .db import engine
from .models import Base


def init_db():
    Base.metadata.create_all(bind=engine)