# File: shieldguard_engine/explainer/explainer.py

class AttackExplainer:

    def explain(self, risk_result: dict, decision_result: dict):

        explanations = []

        risk_score = risk_result.get("risk_score", 0)
        attacks = risk_result.get("attacks", [])
        decision = decision_result.get("decision", "")

        # Risk level explanation
        if risk_score > 0.8:
            explanations.append(
                "Very high risk score detected indicating strong malicious intent."
            )

        elif risk_score > 0.6:
            explanations.append(
                "Elevated risk score detected suggesting suspicious activity."
            )

        elif risk_score > 0.3:
            explanations.append(
                "Moderate risk indicators found in the request."
            )

        else:
            explanations.append(
                "Low risk detected with minimal threat indicators."
            )

        # Attack type explanation
        if "Prompt Injection" in attacks:
            explanations.append(
                "Prompt injection patterns detected attempting to manipulate system behavior."
            )

        if "Credential Extraction" in attacks:
            explanations.append(
                "Possible attempt to extract sensitive credentials or confidential information."
            )

        if "Data Exfiltration" in attacks:
            explanations.append(
                "Indicators of potential data exfiltration attempt detected."
            )

        # Decision explanation
        if decision == "BLOCK":
            explanations.append(
                "The system blocked the request to prevent potential security compromise."
            )

        elif decision == "SANITIZE":
            explanations.append(
                "The system sanitized the content to remove unsafe or sensitive instructions."
            )

        elif decision == "ALLOW":
            explanations.append(
                "The request was allowed as no significant threats were identified."
            )

        return explanations