
#security/shieldguard_client.py
'''
import requests
import os
from dotenv import load_dotenv

load_dotenv()

SHIELDGUARD_API_URL = "http://127.0.0.1:8000/analyze"
API_KEY = os.getenv("SHIELDGUARD_API_KEY")


def analyze_with_shieldguard(message: str, user_id: str):

    try:
        headers = {
            "X-API-Key": API_KEY
        }

        payload = {
            "message": message,
            "user_id": user_id
        }

        response = requests.post(
            SHIELDGUARD_API_URL,
            json=payload,
            headers=headers,
            timeout=5
        )

        return response.json()

    except Exception as e:
        print("ShieldGuard Error:", e)

        return {
            "status": "error",
            "data": {
                "decision": "ALLOW"
            }
        }
        '''

# security/shieldguard_client.py

import requests
import os
from dotenv import load_dotenv

load_dotenv()

SHIELDGUARD_API_URL = "http://127.0.0.1:8000/analyze"
API_KEY = os.getenv("SHIELDGUARD_API_KEY")


def analyze_with_shieldguard(message: str, user_id: str):

    if not API_KEY:
        print("⚠ ShieldGuard API key missing in .env")
        return {
            "status": "error",
            "data": {"decision": "ALLOW"}
        }

    try:
        headers = {
            "X-API-Key": API_KEY
        }

        payload = {
            "message": message,
            "user_id": user_id
        }

        response = requests.post(
            SHIELDGUARD_API_URL,
            json=payload,
            headers=headers,
            timeout=5
        )

        # 🔍 Debug output
        print("ShieldGuard Status Code:", response.status_code)
        print("ShieldGuard Raw Response:", response.text)

        if response.status_code != 200:
            return {
                "status": "error",
                "data": {"decision": "ALLOW"}
            }

        return response.json()

    except requests.exceptions.RequestException as e:
        print("🚨 ShieldGuard Connection Error:", e)

        return {
            "status": "error",
            "data": {"decision": "ALLOW"}
        }

    except ValueError:
        # JSON parse error
        print("🚨 Invalid JSON response from ShieldGuard")

        return {
            "status": "error",
            "data": {"decision": "ALLOW"}
        }