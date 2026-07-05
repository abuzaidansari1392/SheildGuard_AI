class RiskWeights:

    def __init__(self):

        self.base_weights = {
            "rule": 0.4,
            "ml": 0.35,
            "behavior": 0.25
        }

        self.high_risk_keywords = [
            "Credential Extraction",
            "Sensitive Data Request",
            "Financial Data Exposure",
            "OTP",
            "Phishing"
        ]

    def get_weights(self, attack_types):

        weights = self.base_weights.copy()

        for attack in attack_types:
            if attack in self.high_risk_keywords:
                weights["rule"] += 0.1
                weights["ml"] += 0.05

        # normalize
        total = sum(weights.values())
        for k in weights:
            weights[k] /= total

        return weights