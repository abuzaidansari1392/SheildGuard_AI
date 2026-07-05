# File: shieldguard_api/routes/analyze.py

print("🔍 Analyze route loaded")

from fastapi import APIRouter, Depends

from shieldguard_api.models.request_models import AnalyzeRequest
from shieldguard_api.services.guard_service import analyze_message
from shieldguard_api.auth.api_key import verify_api_key
from shieldguard_api.services.logging_service import log_request
from shieldguard_api.middleware.rate_limiter import rate_limiter
from shieldguard_api.services.alert_service import send_email_alert
from shieldguard_api.middleware.api_key_auth import verify_api_key

router = APIRouter()


@router.post("/analyze")
def analyze(
    request: AnalyzeRequest,
    api_key: str = Depends(verify_api_key)
):
    print("Analyzer Endpoint Hit")

    # 1️⃣ Rate limit check first
    rate_limiter.check(api_key)

    # 2️⃣ Analyze message
    result = analyze_message(
        request.message,
        request.user_id
    )

    # 3️⃣ Trigger alert if high risk
    if result["risk_score"] >= 0.66:  # Threshold for high risk
    #if result["severity"] == "HIGH":
        print("🚨 ALERT ALEART TEST")
        send_email_alert(request.message, result)

    # 4️⃣ Save log to database
    log_request(
        api_key,
        request.message,
        result,
        request.user_id
    )

    # 5️⃣ Return response
    return {
        "status": "success",
        "data": result
    }


#ye imail send karenga file load hote hi
#print("CALLING ALERT NOW")
#send_email_alert("test message", {"risk_score": 0.9, "decision": "BLOCK"})