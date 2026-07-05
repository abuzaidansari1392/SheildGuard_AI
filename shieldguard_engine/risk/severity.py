def classify_severity(score: float) -> str:

    if score >= 0.8:
        return "CRITICAL"
    elif score >= 0.6:
        return "HIGH"
    elif score >= 0.4:
        return "MEDIUM"
    elif score > 0:
        return "LOW"
    return "SAFE"