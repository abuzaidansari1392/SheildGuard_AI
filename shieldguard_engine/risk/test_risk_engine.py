from risk.risk_engine import RiskEngine

engine = RiskEngine()

rule_result = {
    "rule_score": 0.7,
    "attack_types": ["Credential Extraction"]
}

ml_result = {
    "ml_score": 0.8,
    "is_malicious": True
}

behavior_result = {
    "behavior_score": 0.6,
    "trust_score": 0.7
}

result = engine.calculate(
    rule_result,
    ml_result,
    behavior_result
)

print(result)

#E:\Final Year Project>python -m shieldguard_engine.risk.test_risk_engine