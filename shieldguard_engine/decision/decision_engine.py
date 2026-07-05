from .thresholds import DecisionThresholds
from .policies import SecurityPolicies
from .reasoning import generate_reason


class DecisionEngine:

    def __init__(self):

        self.thresholds = DecisionThresholds().get()
        self.policies = SecurityPolicies()

    def decide(self, risk_result, behavior_result):

        risk_score = risk_result["risk_score"]
        severity = risk_result["severity"]
        attacks = risk_result["attacks"]

        behavior_score = behavior_result["behavior_score"]

        high_risk = self.policies.is_high_risk(attacks)

        action = "ALLOW"

        # Banking high-risk override
        if high_risk and risk_score > 0.5:
            action = "BLOCK"

        else:
            if risk_score < self.thresholds["allow"]:
                action = "ALLOW"

            elif risk_score < self.thresholds["monitor"]:
                action = "MONITOR"

            elif risk_score < self.thresholds["sanitize"]:
                action = "SANITIZE"

            elif risk_score < self.thresholds["block"]:
                action = "RATE_LIMIT"

            else:
                action = "BLOCK"

        # Escalation logic
        if severity == "CRITICAL":
            action = "ESCALATE"

        if behavior_score > 0.8:
            action = "RATE_LIMIT"

        reasons = generate_reason(
            risk_score,
            severity,
            attacks
        )

        return {
            "decision": action,
            "risk_score": risk_score,
            "severity": severity,
            "attacks": attacks,
            "reasons": reasons
        }