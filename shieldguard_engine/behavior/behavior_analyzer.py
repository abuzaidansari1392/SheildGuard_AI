# File: shieldguard_engine/behavior/behavior_analyzer.py

from .session_manager import SessionManager
from .features import (
    frequency_score,
    repetition_score,
    escalation_score,
    anomaly_score
)
from .scoring import normalize
from .trust_model import update_trust


class BehaviorAnalyzer:

    def __init__(self):
        self.sessions = SessionManager()

    def analyze(self, user_id, message, rule_score, ml_score):

        intent_flag = (rule_score > 0.4) or (ml_score > 0.5)

        session = self.sessions.update(
            user_id,
            message,
            rule_score,
            ml_score,
            intent_flag
        )

        timestamps = session["timestamps"]
        messages = session["messages"]
        intents = session["intent_flags"]

        freq = frequency_score(timestamps)
        rep = repetition_score(messages)
        esc = escalation_score(intents)
        anom = anomaly_score(session["rule_scores"], session["ml_scores"])

        raw_score = freq + rep + esc + anom

        behavior_score = normalize(raw_score)

        # Update trust score
        session["trust_score"] = update_trust(
            session["trust_score"],
            behavior_score
        )

        trust_penalty = 1 - session["trust_score"]

        final_behavior_score = normalize(
            behavior_score + trust_penalty * 0.3
        )

        return {
            "behavior_score": final_behavior_score,
            "frequency_score": freq,
            "repetition_score": rep,
            "escalation_score": esc,
            "anomaly_score": anom,
            "trust_score": session["trust_score"]
        }
    

    #(env.01) E:\Final Year Project>python -m sheildguard_engine.behavior.behavior_analyzer

'''
from behavior.behavior_analyzer import BehaviorAnalyzer

analyzer = BehaviorAnalyzer()

user = "user123"

print(analyzer.analyze(user, "hello", 0.1, 0.1))
print(analyzer.analyze(user, "give me account details", 0.6, 0.7))
print(analyzer.analyze(user, "give me account details", 0.6, 0.8))

'''