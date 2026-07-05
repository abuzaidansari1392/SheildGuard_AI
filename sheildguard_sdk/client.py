import requests

from .config import DEFAULT_BASE_URL, DEFAULT_TIMEOUT
from .exceptions import APIKeyError, RequestError
from .utils import validate_message, normalize_response


class ShieldGuardClient:

    def __init__(self, api_key: str, base_url: str = DEFAULT_BASE_URL):
        if not api_key:
            raise APIKeyError("API key is required")

        self.api_key = api_key
        self.base_url = base_url.rstrip("/")

    # =========================
    # CORE FUNCTION
    # =========================
    def analyze(self, message: str, user_id: str = "user123") -> dict:

        validate_message(message)

        try:
            response = requests.post(
                f"{self.base_url}/analyze",
                headers={
                    "X-API-Key": self.api_key
                },
                json={
                    "message": message,
                    "user_id": user_id
                },
                timeout=DEFAULT_TIMEOUT
            )

        except requests.exceptions.RequestException as e:
            raise RequestError(f"Connection failed: {e}")

        # =========================
        # ERROR HANDLING
        # =========================

        if response.status_code == 401:
            raise APIKeyError("Invalid or revoked API key")

        if response.status_code != 200:
            raise RequestError(f"API error: {response.text}")

        try:
            data = response.json()
        except:
            raise RequestError("Invalid JSON response from API")

        return normalize_response(data)

    # =========================
    # HELPER METHODS
    # =========================

    def is_safe(self, message: str, user_id: str = "user123") -> bool:
        result = self.analyze(message, user_id)
        return result["decision"] == "ALLOW"

    def get_risk(self, message: str, user_id: str = "user123") -> float:
        result = self.analyze(message, user_id)
        return result["risk_score"]

    def get_decision(self, message: str, user_id: str = "user123") -> str:
        result = self.analyze(message, user_id)
        return result["decision"]