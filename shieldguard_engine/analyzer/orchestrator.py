# File: shieldguard_engine/analyzer/orchestrator.py

from shieldguard_engine.rules import RuleEngine
from shieldguard_engine.ml.model import MLThreatDetector
from shieldguard_engine.behavior.behavior_analyzer import BehaviorAnalyzer
from shieldguard_engine.risk.risk_engine import RiskEngine
from shieldguard_engine.decision.decision_engine import DecisionEngine
from shieldguard_engine.explainer.explainer import AttackExplainer


from .modes import AnalyzerMode


class ShieldGuard:

    def __init__(self, mode=AnalyzerMode.STATELESS):

        self.mode = mode

        self.rule_engine = RuleEngine()
        self.ml_detector = MLThreatDetector()
        self.behavior_analyzer = BehaviorAnalyzer()
        self.risk_engine = RiskEngine()
        self.decision_engine = DecisionEngine()
        self.explainer = AttackExplainer()

    def analyze(self, message: str, user_id=None):

        # Rule Analysis
        rule_result = self.rule_engine.analyze(message)

        # ML Analysis
        ml_result = self.ml_detector.analyze(message)

        # Behavior Analysis
        if self.mode == AnalyzerMode.STATEFUL and user_id:
            behavior_result = self.behavior_analyzer.analyze(
                user_id,
                message,
                rule_result["rule_score"],
                ml_result["ml_score"]
            )
        else:
            behavior_result = {
                "behavior_score": 0,
                "trust_score": 1
            }

        # Risk Calculation
        risk_result = self.risk_engine.calculate(
            rule_result,
            ml_result,
            behavior_result
        )

        # Decision
        decision_result = self.decision_engine.decide(
            risk_result,
            behavior_result
        )

        explanation = self.explainer.explain(
        risk_result,
        decision_result
        )

        return {
            "decision": decision_result["decision"],
            "risk_score": risk_result["risk_score"],
            "severity": risk_result["severity"],
            "confidence": risk_result["confidence"],
            "attacks": risk_result["attacks"],
            "explanation": explanation,
            "details": {
                "rule_score": rule_result["rule_score"],
                "ml_score": ml_result["ml_score"],
                "behavior_score": behavior_result["behavior_score"]
            }
        }