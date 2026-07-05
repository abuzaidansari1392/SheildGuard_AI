from fastapi import APIRouter
from pydantic import BaseModel
from services.chatbot_service import get_chat_response

router = APIRouter()


class ChatRequest(BaseModel):
    message: str
    user_id: str = "user123"  # Default user for testing


class ChatResponse(BaseModel):
    reply: str


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    reply = await get_chat_response(request.message, request.user_id)
    return ChatResponse(reply=reply)