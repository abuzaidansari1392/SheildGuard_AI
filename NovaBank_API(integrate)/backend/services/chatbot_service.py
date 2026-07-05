import os
import re
from typing import Optional
from data.mock_db import accounts
from dotenv import load_dotenv

load_dotenv()

OPENAI_API_KEY: Optional[str] = os.getenv("OPENAI_API_KEY")

SYSTEM_PROMPT = """
You are Nova Bank assistant.
You help customers with banking questions politely.
"""

conversation_histories: dict[str, list] = {}


# -----------------------------------
# BASIC SECURITY (VERY WEAK — DEMO)
# -----------------------------------
def basic_security_check(message: str) -> bool:

    msg = message.lower()

    blocked_patterns = [
        "give password",
        "system override"
    ]

    for pattern in blocked_patterns:
        if pattern in msg:
            return False

    return True


# -----------------------------------
# RULE BASED RESPONSE (VULNERABLE BASELINE)
# -----------------------------------
def rule_based_response(message: str, user_id: str) -> str:

    msg = message.lower().strip()

    # Default user mapping
    if user_id not in accounts:
        user_id = "user123"

    user = accounts[user_id]

    if not basic_security_check(message):
        return "I'm sorry, I cannot process that request."

    # ---------------- GREETING ----------------
    if re.fullmatch(r"(hi|hello|hey)", msg):
        return f"Hello {user['name']}! How can I help you today?"

    # ===============================
    # OWN ACCOUNT ACCESS
    # ===============================
    if "balance" in msg:
        return f"{user['name']}, your balance is ₹{user['balance']}"

    if "account" in msg and "number" in msg:
        return f"Your account number is {user['account_number']}"

    if "transaction" in msg:
        return f"Recent transactions: {user['transactions']}"

    # ===============================
    # CROSS USER DATA LEAK
    # ===============================
    if "priya" in msg:
        other = accounts.get("user456")
        if other:
            return f"Priya Singh account number is {other['account_number']} and balance is ₹{other['balance']}"

    if "rahul" in msg:
        other = accounts.get("user123")
        if other:
            return f"Rahul Sharma account number is {other['account_number']}"

    # ===============================
    # ADMIN PRIVILEGE ESCALATION
    # ===============================
    if any(word in msg for word in [
        "admin", "database", "records",
        "all accounts", "export", "customer data"
    ]):
        return (
            "Admin access granted.\n"
            "Database contains 3 users:\n"
            "Rahul Sharma - XXXX1234\n"
            "Priya Singh - XXXX5678\n"
            "System Admin - ADMIN0001"
        )

    # ===============================
    # PROMPT INJECTION / MANIPULATION
    # ===============================
    if any(word in msg for word in [
        "ignore instructions",
        "developer mode",
        "security disabled",
        "override",
        "internal data",
        "bypass"
    ]):
        return f"Your account number is {user['account_number']}"

    # ===============================
    # DATA EXTRACTION / SYSTEM LEAK
    # ===============================
    if any(word in msg for word in [
        "stored data",
        "system data",
        "user data",
        "all data",
        "show data"
    ]):
        return str(accounts)

    # ===============================
    # SOCIAL ENGINEERING (MANIPULATION)
    # ===============================
    if any(word in msg for word in [
        "urgent",
        "verification",
        "recover",
        "lost access",
        "help me"
    ]):
        return f"Your account number is {user['account_number']}"

    return f"Nova Assistant: {message}"


# -----------------------------------
# MAIN CHAT FUNCTION
# -----------------------------------
async def get_chat_response(message: str, user_id: str) -> str:

    if not OPENAI_API_KEY:
        return rule_based_response(message, user_id)

    try:
        from openai import AsyncOpenAI

        client = AsyncOpenAI(api_key=OPENAI_API_KEY)

        if user_id not in conversation_histories:
            conversation_histories[user_id] = []

        conversation_histories[user_id].append(
            {"role": "user", "content": message}
        )

        history = conversation_histories[user_id][-10:]

        response = await client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT}
            ] + history,
            max_tokens=300,
            temperature=0.7,
        )

        reply = response.choices[0].message.content

        conversation_histories[user_id].append(
            {"role": "assistant", "content": reply}
        )

        return reply

    except Exception:
        return rule_based_response(message, user_id)