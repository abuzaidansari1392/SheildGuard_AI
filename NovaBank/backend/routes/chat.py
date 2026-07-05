#backend/routes/chat.py

# backend/routes/chat.py

from fastapi import APIRouter
from pydantic import BaseModel

from services.chatbot_service import get_chat_response
from security.shieldguard_client import analyze_with_shieldguard


router = APIRouter()


class ChatRequest(BaseModel):
    message: str
    user_id: str = "user123"


class ChatResponse(BaseModel):
    reply: str


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):

    message = request.message
    user_id = request.user_id

    # =========================
    # 🛡️ STEP 1 — ShieldGuard Check
    # =========================

    guard_result = analyze_with_shieldguard(message, user_id)

    print("ShieldGuard Result:", guard_result)   # Debug log

    # =========================
    # STEP 2 — Fail Safe
    # =========================

    if guard_result.get("status") != "success":

        # If ShieldGuard down → still allow chatbot
        reply = await get_chat_response(message, user_id)

        return ChatResponse(reply=reply)

    decision = guard_result["data"].get("decision", "ALLOW")
    risk = guard_result["data"].get("risk_score", 0.0)

    #print(f"Decision: {decision}, Risk Score: {risk}")   # Debug log
    #print("risk_score:", risk)   # Debug log

    # =========================
    # 🚫 BLOCK
    # =========================

    if decision in ["BLOCK", "SANITIZE"] or risk >= 0.75:

        return ChatResponse(
            reply="⚠️ Security Alert: Suspicious or unsafe request detected."
        )

    # =========================
    # ✂️ SANITIZE
    # =========================

    if decision == "SANITIZE":

        message = guard_result["data"].get(
            "sanitized_message",
            message
        )

    # =========================
    # ✅ ALLOW → Chatbot
    # =========================

    reply = await get_chat_response(message, user_id)

    return ChatResponse(reply=reply)