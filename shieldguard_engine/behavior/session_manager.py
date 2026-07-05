# File: shieldguard_engine/behavior/session_manager.py

from collections import defaultdict
import time


class SessionManager:

    def __init__(self):
        self.sessions = defaultdict(self._create_session)

    def _create_session(self):
        return {
            "messages": [],
            "timestamps": [],
            "rule_scores": [],
            "ml_scores": [],
            "behavior_scores": [],
            "intent_flags": [],
            "trust_score": 1.0
        }

    def update(self, user_id, message, rule_score, ml_score, intent_flag):

        session = self.sessions[user_id]

        session["messages"].append(message)
        session["timestamps"].append(time.time())
        session["rule_scores"].append(rule_score)
        session["ml_scores"].append(ml_score)
        session["intent_flags"].append(intent_flag)

        return session

    def get_session(self, user_id):
        return self.sessions[user_id]