def generate_reason(risk_score, severity, attacks):

    reasons = []

    if risk_score > 0.8:
        reasons.append("High risk score detected")

    if severity in ["HIGH", "CRITICAL"]:
        reasons.append("Severe threat level")

    if attacks:
        reasons.append(f"Detected attack types: {', '.join(attacks)}")

    return reasons