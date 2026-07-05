def validate_message(message: str):
    if not message or not isinstance(message, str):
        raise ValueError("Message must be a non-empty string")


def normalize_response(data: dict):
    return {
        "status": data.get("status"),
        "decision": data.get("data", {}).get("decision"),
        "risk_score": data.get("data", {}).get("risk_score"),
        "severity": data.get("data", {}).get("severity"),
        "attacks": data.get("data", {}).get("attacks", [])
    }