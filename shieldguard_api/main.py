# File: shieldguard_api/main.py

from fastapi import FastAPI

# Database
from shieldguard_api.database.init_db import init_db

# Routes
from shieldguard_api.routes.analyze import router as analyze_router
from shieldguard_api.routes.health import router as health_router
from shieldguard_api.routes.stats import router as stats_router
from shieldguard_api.routes.admin import router as admin_router
from shieldguard_api.routes.api_key import router as api_key_router


# Initialize DB
init_db()


app = FastAPI(
    title="ShieldGuard API",
    version="1.0"
)


# ======================
# Register Routes
# ======================

app.include_router(analyze_router)
app.include_router(health_router)
app.include_router(stats_router)
app.include_router(admin_router)
app.include_router(api_key_router)


# ======================
# Root Endpoint
# ======================

@app.get("/")
def root():
    return {
        "message": "ShieldGuard API Running"
    }