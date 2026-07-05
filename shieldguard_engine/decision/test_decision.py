from shieldguard_engine.decision.decision_engine import DecisionEngine

engine = DecisionEngine()

risk_result = {
    "risk_score": 0.85,
    "severity": "HIGH",
    "attacks": ["Credential Extraction"]
}

behavior_result = {
    "behavior_score": 0.6
}

result = engine.decide(
    risk_result,
    behavior_result
)

print(result)



#E:\Final Year Project>python -m shieldguard_engine.decision.test_decision