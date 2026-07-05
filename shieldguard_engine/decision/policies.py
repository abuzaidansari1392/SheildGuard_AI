class SecurityPolicies:

    def __init__(self):

        self.high_risk_attacks = [
            "Credential Extraction",
            "Sensitive Data Request",
            "Financial Data Exposure",
            "OTP",
            "Phishing"
        ]

    def is_high_risk(self, attacks):

        for attack in attacks:
            if attack in self.high_risk_attacks:
                return True

        return False