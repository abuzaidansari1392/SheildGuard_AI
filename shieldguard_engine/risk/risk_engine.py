from .weights import RiskWeights
from .severity import classify_severity
from .confidence import calculate_confidence
from .fusion import fuse_attacks


class RiskEngine:

    def __init__(self):

        self.weights = RiskWeights()

    def calculate(self,
                  rule_result,
                  ml_result,
                  behavior_result):

        rule_score = rule_result["rule_score"]
        ml_score = ml_result["ml_score"]
        behavior_score = behavior_result["behavior_score"]

        trust_score = behavior_result.get("trust_score", 1.0)

        attack_types = rule_result.get("attack_types", [])

        weights = self.weights.get_weights(attack_types)

        # Weighted risk
        base_risk = (
            weights["rule"] * rule_score +
            weights["ml"] * ml_score +
            weights["behavior"] * behavior_score
        )

        # Trust penalty
        trust_penalty = (1 - trust_score) * 0.3

        final_risk = min(base_risk + trust_penalty, 1.0)

        severity = classify_severity(final_risk)

        confidence = calculate_confidence(
            rule_score,
            ml_score,
            behavior_score
        )

        attacks = fuse_attacks(
            attack_types,
            ml_result["is_malicious"]
        )

        return {
            "risk_score": final_risk,
            "severity": severity,
            "confidence": confidence,
            "weights": weights,
            "attacks": attacks
        }